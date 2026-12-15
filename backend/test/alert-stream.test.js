const fs = require("fs");
const path = require("path");
const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../src/app");
const RefreshSession = require("../src/models/RefreshSession");
const User = require("../src/models/User");
const sessionService = require("../src/services/session.service");
const alertEvents = require("../src/services/alert-events.service");
const { createBusiness, createUser } = require("./helpers/auth");
const {
  connectTestDB,
  clearTestDB,
  disconnectTestDB,
} = require("./helpers/test-db");

const ACCESS_COOKIE = process.env.ACCESS_COOKIE_NAME || "accessToken";
let userSequence = 0;

beforeAll(async () => {
  await connectTestDB();
});

beforeEach(() => {
  process.env.AUTH_ENFORCEMENT = "false";
  process.env.TENANT_ENFORCEMENT = "false";
  process.env.JWT_ACCESS_EXPIRES_IN = "15m";
  alertEvents.resetForTests();
});

afterEach(async () => {
  jest.restoreAllMocks();
  alertEvents.resetForTests();
  await clearTestDB();
});

afterAll(async () => {
  await disconnectTestDB();
});

function makeResponse() {
  const listeners = new Map();
  const res = {
    statusCode: 200,
    headers: {},
    headersSent: false,
    ended: false,
    writes: [],
    jsonPayload: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    set(headers) {
      this.headers = { ...this.headers, ...headers };
      return this;
    },
    flushHeaders() {
      this.headersSent = true;
      return this;
    },
    write(chunk) {
      this.writes.push(String(chunk));
      return true;
    },
    end() {
      this.ended = true;
      emit("close");
      return this;
    },
    json(payload) {
      this.jsonPayload = payload;
      this.ended = true;
      return this;
    },
    once(event, fn) {
      if (!listeners.has(event)) listeners.set(event, []);
      listeners.get(event).push(fn);
      return this;
    },
    removeListener(event, fn) {
      const list = listeners.get(event) || [];
      listeners.set(
        event,
        list.filter((item) => item !== fn)
      );
      return this;
    },
    socket: { setNoDelay: () => true },
  };

  function emit(event) {
    for (const fn of [...(listeners.get(event) || [])]) fn();
  }

  res.emitEvent = emit;
  return res;
}

function makeRequest({ auth = null, cookies = {}, headers = {} } = {}) {
  return {
    auth,
    cookies,
    headers,
    once() {
      return this;
    },
  };
}

function parseFrames(res) {
  return res.writes
    .join("")
    .split("\n\n")
    .filter(Boolean)
    .map((frame) => {
      const parsed = { event: "message", dataLines: [], id: null };
      for (const line of frame.split("\n")) {
        if (!line || line.startsWith(":")) continue;
        const separator = line.indexOf(":");
        const field = separator === -1 ? line : line.slice(0, separator);
        let value = separator === -1 ? "" : line.slice(separator + 1);
        if (value.startsWith(" ")) value = value.slice(1);
        if (field === "event") parsed.event = value;
        else if (field === "id") parsed.id = value;
        else if (field === "data") parsed.dataLines.push(value);
      }
      parsed.data = parsed.dataLines.length
        ? JSON.parse(parsed.dataLines.join("\n"))
        : null;
      return parsed;
    });
}

function frameOf(res, eventName) {
  return parseFrames(res).find((frame) => frame.event === eventName);
}

async function createAuthenticatedUser({ accessExpiry = "15m" } = {}) {
  userSequence += 1;
  const business = await createBusiness();
  const user = await createUser({
    business,
    email: `owner-${Date.now()}-${userSequence}@example.com`,
  });
  process.env.JWT_ACCESS_EXPIRES_IN = accessExpiry;
  const tokens = await sessionService.createSession({ user, req: {} });
  return { business, user, tokens };
}

function authFor({ business, user, tokens }) {
  return {
    sid: tokens.sid,
    id: String(user._id),
    businessId: String(business._id),
    tokenVersion: user.tokenVersion || 0,
  };
}

function requestFor(context) {
  return makeRequest({
    auth: authFor(context),
    cookies: { [ACCESS_COOKIE]: context.tokens.accessToken },
  });
}

async function openStream(context) {
  const res = makeResponse();
  await alertEvents.subscribeAlertsStream({ req: requestFor(context), res });
  expect(res.statusCode).toBe(200);
  return res;
}

async function waitFor(predicate, timeoutMs = 2000) {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeoutMs) throw new Error("Timed out waiting for condition");
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}

describe("alerts SSE event contract", () => {
  test("hello and alerts-changed carry only opaque metadata", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const res = await openStream(context);

    const hello = frameOf(res, "hello");
    expect(hello.data.instanceId).toBe(alertEvents.INSTANCE_ID);
    expect(hello.data.version).toBe(0);
    expect(hello.id).toMatch(/^[0-9a-f]+:0$/);
    expect(JSON.stringify(hello.data)).not.toContain(String(context.business._id));

    const mutationRequest = makeRequest({ auth: authFor(context) });
    alertEvents.publishAlertsChanged(mutationRequest, "stock-adjusted");

    const changed = frameOf(res, "alerts-changed");
    expect(Object.keys(changed.data).sort()).toEqual(["reason", "timestamp", "version"]);
    expect(changed.data).toMatchObject({ version: 1, reason: "stock-adjusted" });
    expect(changed.id).toMatch(/^[0-9a-f]+:1$/);
    expect(JSON.stringify(changed)).not.toContain(String(context.business._id));
    expect(JSON.stringify(changed)).not.toContain(context.tokens.sid);
    expect(JSON.stringify(changed)).not.toContain("low-stock");
  });

  test("one request publishes at most one invalidation", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const req = makeRequest({ auth: authFor(context) });

    expect(alertEvents.publishAlertsChanged(req, "product-created")).toBe(true);
    expect(alertEvents.publishAlertsChanged(req, "product-updated")).toBe(false);

    const snapshot = alertEvents.getRegistrySnapshot();
    expect(snapshot.versions[`tenant:${context.business._id}`]).toBe(1);
  });

  test("tenant streams do not receive another tenant's events", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const tenantA = await createAuthenticatedUser();
    const tenantB = await createAuthenticatedUser();
    const streamA = await openStream(tenantA);
    const writeCountBefore = streamA.writes.length;

    alertEvents.publishAlertsChanged(
      makeRequest({ auth: authFor(tenantB) }),
      "purchase-created"
    );

    expect(streamA.writes.length).toBe(writeCountBefore);
    expect(frameOf(streamA, "alerts-changed")).toBeUndefined();
  });

  test("unauthenticated stream is rejected when auth is enforced", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    await request(app).get("/api/alerts/stream").expect(401);
  });
});

describe("stream lifecycle and cleanup", () => {
  test("res.close cleanup is idempotent and removes all registry entries", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const res = await openStream(context);

    expect(alertEvents.getRegistrySnapshot().sidStreams[context.tokens.sid]).toBe(1);
    res.emitEvent("close");
    res.emitEvent("close");

    const snapshot = alertEvents.getRegistrySnapshot();
    expect(snapshot.sidStreams[context.tokens.sid]).toBeUndefined();
    expect(snapshot.userStreams[String(context.user._id)]).toBeUndefined();
    expect(snapshot.activeTimers).toBe(0);
  });

  test("access-token expiry closes the stream and blocks later events", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser({ accessExpiry: "1500ms" });
    const res = await openStream(context);

    await waitFor(() => res.ended, 5000);
    const writesAtClose = res.writes.length;

    alertEvents.publishAlertsChanged(
      makeRequest({ auth: authFor(context) }),
      "sale-created"
    );
    expect(res.writes.length).toBe(writesAtClose);
    expect(alertEvents.getRegistrySnapshot().sidStreams[context.tokens.sid]).toBeUndefined();
  });

  test("UTC day tick invalidates active tenants without sending alert content", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const res = await openStream(context);

    expect(alertEvents.runAlertDayTickOnce(new Date())).toBe(false);
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    expect(alertEvents.runAlertDayTickOnce(tomorrow)).toBe(true);

    const changed = frameOf(res, "alerts-changed");
    expect(changed.data.reason).toBe("time-tick");
    expect(JSON.stringify(changed)).not.toContain("inventory:");
  });
});

describe("centralized session revocation", () => {
  test("revokeSessionBySid closes streams and keeps its return value", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const res = await openStream(context);

    expect(await sessionService.revokeSessionBySid(context.tokens.sid)).toBe(true);
    expect(res.ended).toBe(true);
    expect(await sessionService.revokeSessionBySid(context.tokens.sid)).toBe(false);
  });

  test("revokeSessionByRefreshToken closes the stream for its sid", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const res = await openStream(context);

    await sessionService.revokeSessionByRefreshToken(context.tokens.refreshToken);

    expect(res.ended).toBe(true);
    expect(await sessionService.revokeSessionByRefreshToken("invalid.token")).toBe(false);
  });

  test("revokeAllSessionsForUser closes every active stream and allows a new session", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const business = await createBusiness();
    const user = await createUser({ business });
    const first = await sessionService.createSession({ user, req: {} });
    const second = await sessionService.createSession({ user, req: {} });
    const context = { business, user, tokens: first };
    const secondContext = { business, user, tokens: second };

    const firstStream = await openStream(context);
    const secondStream = await openStream(secondContext);

    expect(await sessionService.revokeAllSessionsForUser(user._id)).toBe(2);
    expect(firstStream.ended).toBe(true);
    expect(secondStream.ended).toBe(true);

    const nextTokens = await sessionService.createSession({ user, req: {} });
    const nextStream = await openStream({ business, user, tokens: nextTokens });
    expect(frameOf(nextStream, "hello")).toBeDefined();
  });

  test("revocation committed before registration rejects the stream", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    await sessionService.revokeSessionBySid(context.tokens.sid);

    const res = makeResponse();
    await alertEvents.subscribeAlertsStream({ req: requestFor(context), res });

    expect(res.statusCode).toBe(401);
    expect(res.writes).toHaveLength(0);
  });

  test("registration holding the user lock completes before revocation closes it", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const liveUser = await User.findById(context.user._id);
    let releaseRecheck;

    jest.spyOn(User, "findById").mockImplementationOnce(() => ({
      lean: () =>
        new Promise((resolve) => {
          releaseRecheck = () => resolve(liveUser.toObject());
        }),
    }));

    const res = makeResponse();
    const subscribePromise = alertEvents.subscribeAlertsStream({
      req: requestFor(context),
      res,
    });
    await waitFor(() => Boolean(releaseRecheck));

    const revokePromise = sessionService.revokeAllSessionsForUser(context.user._id);
    releaseRecheck();

    await subscribePromise;
    await revokePromise;

    expect(res.statusCode).toBe(200);
    expect(res.ended).toBe(true);
    expect(alertEvents.getRegistrySnapshot().userStreams[String(context.user._id)]).toBeUndefined();
  });

  test("multiple simultaneous registrations do not corrupt the registry", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const streams = [makeResponse(), makeResponse(), makeResponse()];

    await Promise.all(
      streams.map((res) =>
        alertEvents.subscribeAlertsStream({ req: requestFor(context), res })
      )
    );

    expect(alertEvents.getRegistrySnapshot().sidStreams[context.tokens.sid]).toBe(3);
    expect(alertEvents.getRegistrySnapshot().userStreams[String(context.user._id)]).toBe(3);

    await sessionService.revokeAllSessionsForUser(context.user._id);
    expect(streams.every((res) => res.ended)).toBe(true);
    expect(alertEvents.getRegistrySnapshot().sidStreams[context.tokens.sid]).toBeUndefined();
  });

  test("errors during DB recheck release the lock and leave no registry entry", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    jest.spyOn(User, "findById").mockImplementationOnce(() => ({
      lean: () => Promise.reject(new Error("db unavailable")),
    }));

    const res = makeResponse();
    await expect(
      alertEvents.subscribeAlertsStream({ req: requestFor(context), res })
    ).rejects.toThrow("db unavailable");

    const snapshot = alertEvents.getRegistrySnapshot();
    expect(snapshot.locks).toBe(0);
    expect(snapshot.userStreams[String(context.user._id)]).toBeUndefined();
    expect(snapshot.activeTimers).toBe(0);
  });

  test("heartbeat fallback closes streams with one lookup per sid", async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    const context = await createAuthenticatedUser();
    const streams = [await openStream(context), await openStream(context)];

    await RefreshSession.updateOne(
      { sid: context.tokens.sid },
      { $set: { revokedAt: new Date() } }
    );

    const findSpy = jest.spyOn(RefreshSession, "findOne");
    await alertEvents.revalidateStreams();

    expect(findSpy.mock.calls.filter(([filter]) => filter.sid === context.tokens.sid)).toHaveLength(1);
    expect(streams.every((res) => res.ended)).toBe(true);
  });
});

describe("mutation invalidation wiring", () => {
  const CONTROLLER_DIR = path.join(__dirname, "..", "src", "controllers");

  const SIGNALS = [
    ["product.controller.js", "product-created", "Product created", 1],
    ["product.controller.js", "product-updated", "Product updated", 1],
    ["product.controller.js", "product-deleted", "Product deleted", 1],
    ["inventory.controller.js", "stock-adjusted", "Stock adjusted successfully", 1],
    ["inventory.controller.js", "stock-movement-deleted", "Stock adjustment reversed", 1],
    ["customer.controller.js", "customer-created", "Customer created", 1],
    ["customer.controller.js", "customer-updated", "Customer updated", 1],
    ["customer.controller.js", "customer-opening-payment", "Opening balance payment recorded", 1],
    [
      "customer.controller.js",
      "customer-opening-payment-reversed",
      "Opening balance payment reversed",
      1,
    ],
    ["customer.controller.js", "customer-deleted", "Customer deleted", 1],
    ["supplier.controller.js", "supplier-created", "Supplier created", 1],
    ["supplier.controller.js", "supplier-updated", "Supplier updated", 1],
    ["supplier.controller.js", "supplier-opening-payment", "Opening balance payment recorded", 1],
    [
      "supplier.controller.js",
      "supplier-opening-payment-reversed",
      "Opening balance payment reversed",
      1,
    ],
    ["supplier.controller.js", "supplier-deleted", "Supplier deleted", 1],
    ["sale-order.controller.js", "sale-created", "Sale order created", 1],
    ["sale-order.controller.js", "sale-updated", "Sale order updated", 1],
    ["sale-order.controller.js", "sale-cancelled", "Sale order cancelled", 1],
    ["sale-order.controller.js", "sale-status-updated", "Sale order status updated", 1],
    ["sale-order.controller.js", "sale-payment-recorded", "Payment recorded", 1],
    ["sale-order.controller.js", "sale-deleted", "Sale order deleted", 1],
    ["purchase.controller.js", "purchase-created", "Purchase created", 1],
    ["purchase.controller.js", "purchase-updated", "Purchase updated", 1],
    ["purchase.controller.js", "purchase-status-updated", "Purchase status updated", 2],
    ["purchase.controller.js", "purchase-received", "Goods received successfully", 1],
    ["purchase.controller.js", "purchase-payment-recorded", "Payment recorded", 1],
    ["purchase.controller.js", "purchase-deleted", "Purchase deleted", 1],
  ];

  function controllerLines(file) {
    return fs
      .readFileSync(path.join(CONTROLLER_DIR, file), "utf8")
      .split(/\r?\n/);
  }

  test("every relevant success path publishes exactly once before its response", () => {
    for (const [file, reason, message, expectedCount] of SIGNALS) {
      const lines = controllerLines(file);
      const publishLines = lines
        .map((line, index) => ({ line, index }))
        .filter(({ line }) => line.includes(`publishAlertsChanged(req, "${reason}")`));

      expect(publishLines).toHaveLength(expectedCount);

      for (const { index } of publishLines) {
        // A publish must immediately precede the successful response, never a
        // catch/rollback branch or code inside runWithSession.
        const nextLine = lines[index + 1];
        if (nextLine.includes("return res.status(")) {
          const responseBlock = lines.slice(index + 1, index + 6).join("\n");
          expect(responseBlock).toContain(`message: "${message}"`);
          continue;
        }

        // Idempotent creates publish once inside createResource and the shared
        // helper sends the response from buildSuccessResponse. Verify the
        // resource is returned and the success message still exists.
        expect([
          "product-created",
          "customer-created",
          "supplier-created",
          "purchase-created",
        ]).toContain(reason);
        expect(nextLine).toContain("return ");
        expect(lines.join("\n")).toContain(`message: "${message}"`);
      }
    }
  });

  test("no mutation publishes more than the expected 28 signals", () => {
    const files = [...new Set(SIGNALS.map(([file]) => file))];
    const total = files.reduce((count, file) => {
      return (
        count +
        controllerLines(file).filter((line) => line.includes("publishAlertsChanged(req,")).length
      );
    }, 0);

    expect(total).toBe(SIGNALS.reduce((count, [, , , expected]) => count + expected, 0));
  });
});
