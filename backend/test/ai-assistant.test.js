const express = require("express");
const request = require("supertest");
const { chatWithAssistant } = require("../src/controllers/ai-assistant.controller");
const { validate } = require("../src/middlewares/validate.middleware");
const { aiAssistantChatSchema } = require("../src/validators/ai-assistant.validator");
const {
  resolveWebhookUrl,
  buildPayload,
  normalizeAssistantResponse,
  AiAssistantServiceError,
  getTimeoutMs,
} = require("../src/services/ai-assistant.service");

describe("AI assistant webhook integration", () => {
  const originalFetch = global.fetch;
  const originalTestWebhook = process.env.TEST_WEBHOOK;
  const originalProductionWebhook = process.env.PRODUCTION_WEBHOOK;
  const originalTimeout = process.env.AI_ASSISTANT_TIMEOUT_MS;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    process.env.TEST_WEBHOOK = "https://n8n.example.test/webhook/test";
    delete process.env.PRODUCTION_WEBHOOK;
    delete process.env.AI_ASSISTANT_TIMEOUT_MS;
    process.env.NODE_ENV = "test";
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ reply: "Hello from n8n" }),
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
    if (originalTestWebhook === undefined) delete process.env.TEST_WEBHOOK;
    else process.env.TEST_WEBHOOK = originalTestWebhook;
    if (originalProductionWebhook === undefined) delete process.env.PRODUCTION_WEBHOOK;
    else process.env.PRODUCTION_WEBHOOK = originalProductionWebhook;
    if (originalTimeout === undefined) delete process.env.AI_ASSISTANT_TIMEOUT_MS;
    else process.env.AI_ASSISTANT_TIMEOUT_MS = originalTimeout;
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalNodeEnv;
    jest.restoreAllMocks();
  });

  function buildApp(auth = { id: "user-1", businessId: "biz-1" }, user = { id: "user-1", businessId: "biz-1", role: "owner", name: "Owner" }) {
    const app = express();
    app.use(express.json());
    app.post("/api/ai-assistant/chat", (req, _res, next) => {
      req.auth = auth;
      req.user = user;
      next();
    }, validate(aiAssistantChatSchema), chatWithAssistant);
    app.use((err, _req, res, _next) => {
      res.status(err.statusCode || 500).json({ message: err.message || "Internal Server Error" });
    });
    return app;
  }

  test("rejects anonymous request with 401 even when auth context is missing", async () => {
    const app = buildApp(null, null);

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello", history: [] });

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: "Authentication required" });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("forwards chat to TEST_WEBHOOK with server-side context and returns reply", async () => {
    const app = buildApp(
      { id: "user-123", businessId: "biz-456" },
      { id: "user-123", businessId: "biz-456", role: "owner", name: "Owner A", businessName: "Biz A" }
    );

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({
        message: "What were total sales this month?",
        history: [{ role: "user", content: "hi" }, { role: "assistant", content: "hello" }],
      });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ reply: "Hello from n8n", toolsUsed: [] });
    expect(global.fetch).toHaveBeenCalledTimes(1);

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("https://n8n.example.test/webhook/test");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(options.headers.Accept).toBe("application/json");

    const payload = JSON.parse(options.body);
    expect(payload.message).toBe("What were total sales this month?");
    expect(payload.history).toEqual([
      { role: "user", content: "hi" },
      { role: "assistant", content: "hello" },
    ]);
    expect(payload.context).toEqual({
      userId: "user-123",
      businessId: "biz-456",
      source: "stockflow-web",
    });
    expect(payload.metadata.requestId).toEqual(expect.any(String));
    expect(payload.metadata.timestamp).toEqual(expect.any(String));
  });

  test("never uses PRODUCTION_WEBHOOK", async () => {
    process.env.PRODUCTION_WEBHOOK = "https://n8n.example.test/webhook/production";
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(200);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch.mock.calls[0][0]).toBe("https://n8n.example.test/webhook/test");
  });

  test("rejects client-supplied identity fields in request body", async () => {
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({
        message: "hello",
        history: [],
        businessId: "attacker-business",
        userId: "attacker-user",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid request");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("returns 503 when TEST_WEBHOOK is missing", async () => {
    delete process.env.TEST_WEBHOOK;
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "AI assistant is not configured." });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("returns 503 when TEST_WEBHOOK is not HTTPS", async () => {
    process.env.TEST_WEBHOOK = "http://n8n.example.test/webhook/test";
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "AI assistant is not configured." });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("allows HTTP TEST_WEBHOOK for localhost in local development", async () => {
    process.env.NODE_ENV = "development";
    process.env.TEST_WEBHOOK = "http://localhost:5678/webhook/test";
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(200);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:5678/webhook/test",
      expect.objectContaining({ method: "POST" })
    );
  });

  test("rejects invalid request body", async () => {
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "", history: [{ role: "system", content: "bad" }] });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid request");
    expect(Array.isArray(res.body.errors)).toBe(true);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("returns 502 when n8n response is invalid", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ message: "wrong shape" }),
    });
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(502);
    expect(res.body).toEqual({
      message: "AI assistant is temporarily unavailable. Please try again later.",
    });
  });

  test("returns 502 when n8n returns non-2xx", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: async () => JSON.stringify({ error: "upstream failed" }),
    });
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(502);
    expect(res.body).toEqual({
      message: "AI assistant is temporarily unavailable. Please try again later.",
    });
    expect(JSON.stringify(res.body)).not.toContain("upstream failed");
  });

  test("returns 502 on fetch timeout/network error", async () => {
    const timeoutError = new Error("Timed out");
    timeoutError.name = "TimeoutError";
    global.fetch = jest.fn().mockRejectedValue(timeoutError);
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(502);
    expect(res.body).toEqual({
      message: "AI assistant is temporarily unavailable. Please try again later.",
    });
  });

  test("service rejects HTTP localhost webhook in production", () => {
    process.env.NODE_ENV = "production";
    process.env.TEST_WEBHOOK = "http://localhost:5678/webhook/test";
    expect(() => resolveWebhookUrl()).toThrow(AiAssistantServiceError);
  });

  test("service normalizes valid response and ignores unknown fields", () => {
    const result = normalizeAssistantResponse({
      reply: "  hello  ",
      toolsUsed: [{ name: "lookup", ok: true, statusCode: 200 }, { bad: true }],
      extra: "ignored",
    });
    expect(result).toEqual({
      reply: "hello",
      toolsUsed: [{ name: "lookup", ok: true, statusCode: 200 }],
    });
  });

  test("service builds payload using server-side context only", () => {
    const payload = buildPayload({
      message: "hello",
      history: [{ role: "user", content: "hi" }],
      auth: { id: "u1", businessId: "b1" },
      user: { id: "ignored", businessId: "ignored" },
    });
    expect(payload.context).toEqual({ userId: "u1", businessId: "b1", source: "stockflow-web" });
  });

  test.each([
    ["reply", { reply: "From reply" }],
    ["output", { output: "From output" }],
    ["text", { text: "From text" }],
    ["answer", { answer: "From answer" }],
    ["response", { response: "From response" }],
  ])("normalizes supported %s field", (_field, payload) => {
    expect(normalizeAssistantResponse(payload)).toEqual({ reply: payload[_field], toolsUsed: [] });
  });

  test("normalizes array-wrapped response by extracting first valid object", () => {
    const result = normalizeAssistantResponse([null, "ignore", { output: "  Wrapped reply  ", toolsUsed: [{ name: "lookup", ok: true }] }]);
    expect(result).toEqual({
      reply: "Wrapped reply",
      toolsUsed: [{ name: "lookup", ok: true }],
    });
  });

  test("returns 502 when supported field is empty or whitespace", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ output: "   " }),
    });
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(502);
    expect(res.body).toEqual({
      message: "AI assistant is temporarily unavailable. Please try again later.",
    });
  });

  test("does not use message as fallback reply field", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ message: "Not an assistant reply" }),
    });
    const app = buildApp();

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({ message: "hello" });

    expect(res.status).toBe(502);
    expect(res.body).toEqual({
      message: "AI assistant is temporarily unavailable. Please try again later.",
    });
  });

  test.each([
    ["null", null],
    ["string", "plain text"],
    ["number", 123],
    ["empty array", []],
    ["array without valid object", [null, 1, "x"]],
    ["object without supported fields", { message: "wrong shape", foo: "bar" }],
  ])("service rejects invalid n8n response shape: %s", (_name, payload) => {
    expect(() => normalizeAssistantResponse(payload)).toThrow(AiAssistantServiceError);
  });

  test("getTimeoutMs returns default when missing/empty/invalid/zero/negative", () => {
    delete process.env.AI_ASSISTANT_TIMEOUT_MS;
    expect(getTimeoutMs()).toBe(60000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "";
    expect(getTimeoutMs()).toBe(60000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "abc";
    expect(getTimeoutMs()).toBe(60000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "0";
    expect(getTimeoutMs()).toBe(60000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "-1";
    expect(getTimeoutMs()).toBe(60000);
  });

  test("getTimeoutMs returns configured value and caps excessive values", () => {
    process.env.AI_ASSISTANT_TIMEOUT_MS = "90000";
    expect(getTimeoutMs()).toBe(90000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "120000";
    expect(getTimeoutMs()).toBe(120000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "999999";
    expect(getTimeoutMs()).toBe(120000);
    process.env.AI_ASSISTANT_TIMEOUT_MS = "60000.9";
    expect(getTimeoutMs()).toBe(60000);
  });

  test("accepts purchase_form submission and forwards sanitized payload to webhook", async () => {
    const app = buildApp();
    const submission = {
      formId: "purchase-form-1",
      type: "purchase_form",
      values: {
        supplierId: "supplier-1",
        purchaseDate: "2026-12-16",
        expectedDelivery: "2026-12-19",
        invoiceNumber: "INV-100",
        status: "Draft",
        freight: 25,
        notes: "Deliver to main warehouse",
        paymentAmount: 100,
        paymentMethod: "Cash",
        items: [
          {
            productId: "prod-1",
            name: "USB Cable",
            sku: "USB-1",
            quantity: 2,
            unit: "Piece",
            unitPrice: 50,
            discount: 0,
            priceBasis: "catalog",
          },
        ],
      },
    };

    const res = await request(app)
      .post("/api/ai-assistant/chat")
      .send({
        message: "The owner has approved this purchase.",
        history: [],
        submission,
      });

    expect(res.status).toBe(200);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    const [, options] = global.fetch.mock.calls[0];
    const payload = JSON.parse(options.body);
    expect(payload.submission).toEqual(submission);
  });

  test("buildPayload preserves sanitized purchase_form submission", () => {
    const payload = buildPayload({
      message: "approved",
      history: [],
      auth: { id: "u1", businessId: "b1" },
      submission: {
        formId: "purchase-form-2",
        type: "purchase_form",
        values: {
          supplierId: "supplier-2",
          purchaseDate: "2026-12-16",
          expectedDelivery: "2026-12-20",
          invoiceNumber: "",
          status: "Ordered",
          freight: 0,
          notes: "",
          paymentAmount: 0,
          paymentMethod: "Bank Transfer",
          items: [
            {
              productId: "prod-2",
              name: "Monitor",
              sku: "MON-1",
              quantity: 1,
              unit: "Box",
              unitPrice: 1200,
              discount: 50,
              priceBasis: "manual",
            },
          ],
        },
        extra: "drop-me",
      },
    });

    expect(payload.submission).toEqual({
      formId: "purchase-form-2",
      type: "purchase_form",
      values: {
        supplierId: "supplier-2",
        purchaseDate: "2026-12-16",
        expectedDelivery: "2026-12-20",
        invoiceNumber: "",
        status: "Ordered",
        freight: 0,
        notes: "",
        paymentAmount: 0,
        paymentMethod: "Bank Transfer",
        items: [
          {
            productId: "prod-2",
            name: "Monitor",
            sku: "MON-1",
            quantity: 1,
            unit: "Box",
            unitPrice: 1200,
            discount: 50,
            priceBasis: "manual",
          },
        ],
      },
    });
  });

  test("normalizes purchase_form ui response", () => {
    const result = normalizeAssistantResponse({
      reply: "Please review the purchase form.",
      ui: {
        type: "purchase_form",
        formId: "purchase-ui-1",
        mode: "create",
        initialValues: {
          supplierId: "sup-1",
          supplierName: "Acme Supplies",
          items: [{ productId: "p1", name: "Cable", quantity: 2, unit: "Piece" }],
          notes: "Check before confirm",
          junk: "drop-me",
        },
        extra: "ignored",
      },
    });

    expect(result).toEqual({
      reply: "Please review the purchase form.",
      toolsUsed: [],
      ui: {
        type: "purchase_form",
        formId: "purchase-ui-1",
        mode: "create",
        initialValues: {
          supplierId: "sup-1",
          supplierName: "Acme Supplies",
          items: [{ productId: "p1", name: "Cable", quantity: 2, unit: "Piece" }],
          notes: "Check before confirm",
        },
      },
    });
  });
});
