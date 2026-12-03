const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const SaleOrder = require("../src/models/SaleOrder");
const Business = require("../src/models/Business");
const RefreshSession = require("../src/models/RefreshSession");
const { createBusiness, createUser } = require("./helpers/auth");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");

const N8N_SECRET = "test-summary-n8n-secret";
// Covers local 2026-12-01 through 2026-12-03 in Asia/Karachi.
const RANGE = "?range=custom&startDate=2026-12-01&endDate=2026-12-03";

let sequence = 0;
function orderNumber() {
  sequence += 1;
  return `SUM-${Date.now()}-${sequence}`;
}

function cookieHeader(response) {
  const cookies = response.headers["set-cookie"] || [];
  return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
}

async function loginAs(email, password = "Password123!") {
  const response = await request(app).post("/api/auth/login").send({ email, password });
  expect(response.status).toBe(200);
  return cookieHeader(response);
}

function localYmd(date, timeZone) {
  const fields = {};
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") fields[part.type] = part.value;
  }
  return `${fields.year}-${fields.month}-${fields.day}`;
}

function lineItem(overrides = {}) {
  return {
    name: "Widget",
    sku: "WID-1",
    productId: new mongoose.Types.ObjectId(),
    quantity: 2,
    baseQuantity: 2,
    unitLabel: "Piece",
    priceBasis: "catalog",
    basePrice: 500,
    unitPrice: 500,
    available: 0,
    stockDeducted: false,
    lineTotal: 1000,
    ...overrides,
  };
}

function financials(overrides = {}) {
  return {
    subtotal: 1000,
    discount: 100,
    freight: 50,
    total: 950,
    cost: 400,
    profit: 500,
    profitStatus: "complete",
    paid: 250,
    outstanding: 700,
    dueDate: "",
    ...overrides,
  };
}

function order(businessId, overrides = {}) {
  return {
    orderNumber: orderNumber(),
    customer: { name: "Test Customer", phone: "", location: "" },
    paymentStatus: "unpaid",
    paymentMethod: "Cash",
    payments: [],
    status: "Delivered",
    createdBy: "System",
    bay: "Counter",
    items: [lineItem()],
    skuCount: 1,
    unitCount: 2,
    amount: 950,
    businessId,
    createdAt: new Date("2026-12-02T10:00:00.000Z"),
    financials: financials(),
    ...overrides,
  };
}

async function connect() {
  if (mongoose.connection.readyState === 0) await connectTestDB();
}

async function disconnect() {
  if (mongoose.connection.readyState !== 0) await disconnectTestDB();
}

describe("GET /api/sale-orders/summary - aggregation", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;
  let business;

  beforeAll(connect);

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = N8N_SECRET;
    await clearTestDB();
    business = await createBusiness({ name: "Summary Biz", timezone: "Asia/Karachi" });
  });

  afterEach(async () => {
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  afterAll(disconnect);

  function getSummary(query = "") {
    return request(app)
      .get(`/api/sale-orders/summary${query}`)
      .set("x-n8n-secret", N8N_SECRET);
  }

  test("defaults to today in the business timezone and returns the full contract", async () => {
    const now = new Date();
    await SaleOrder.create([
      order(business._id, { createdAt: now }),
      order(business._id, { createdAt: new Date(now.getTime() - 8 * 86400000) }),
    ]);

    const res = await getSummary();
    expect(res.status).toBe(200);
    const today = localYmd(now, "Asia/Karachi");
    expect(res.body).toMatchObject({
      range: "today",
      startDate: today,
      endDate: today,
      timezone: "Asia/Karachi",
      totalOrders: 1,
      totalSales: 950,
      netSales: 900,
      totalCost: 400,
      totalProfit: 500,
      // Outstanding is all-time, so it includes the out-of-range order too.
      outstanding: 1400,
      profitEligibleOrders: 1,
      profitCoveragePct: 100,
      cancelledOrders: 0,
    });
    expect(res.headers["cache-control"]).toBe("no-store");
  });

  test("yesterday, last7 and thisMonth resolve business-local ranges", async () => {
    const now = new Date();
    await SaleOrder.create([
      order(business._id, { createdAt: now }),
      order(business._id, { createdAt: new Date(now.getTime() - 86400000) }),
      order(business._id, { createdAt: new Date(now.getTime() - 8 * 86400000) }),
    ]);

    const yesterday = await getSummary("?range=yesterday");
    expect(yesterday.body.startDate).toBe(yesterday.body.endDate);
    expect(yesterday.body.totalOrders).toBe(1);

    const last7 = await getSummary("?range=last7");
    expect(last7.body.totalOrders).toBe(2);
    expect(last7.body.trend).toHaveLength(7);

    const thisMonth = await getSummary("?range=thisMonth");
    expect(thisMonth.body.startDate.endsWith("-01")).toBe(true);
    expect(thisMonth.body.endDate).toBe(localYmd(now, "Asia/Karachi"));
  });

  test("custom range includes both PKT endpoints and excludes adjacent days", async () => {
    await SaleOrder.create([
      order(business._id, { createdAt: new Date("2026-11-30T18:59:59.999Z") }),
      order(business._id, { createdAt: new Date("2026-11-30T19:00:00.000Z") }),
      order(business._id, { createdAt: new Date("2026-12-02T18:59:59.999Z") }),
      order(business._id, { createdAt: new Date("2026-12-02T19:00:00.000Z") }),
    ]);

    const res = await getSummary(
      "?range=custom&startDate=2026-12-01&endDate=2026-12-02"
    );
    expect(res.body.totalOrders).toBe(2);
    expect(res.body.trend.map((item) => item.date)).toEqual([
      "2026-12-01",
      "2026-12-02",
    ]);
  });

  test("includes all non-cancelled statuses and reports cancelled separately", async () => {
    const activeStatuses = [
      "Pending Approval",
      "Processing",
      "Packed",
      "Dispatched",
      "Delivered",
      "Credit Hold",
    ];
    const cheap = financials({
      subtotal: 100,
      discount: 0,
      freight: 0,
      total: 100,
      cost: 50,
      profit: 50,
      outstanding: 100,
    });
    await SaleOrder.create([
      ...activeStatuses.map((status) =>
        order(business._id, { status, financials: { ...cheap } })
      ),
      order(business._id, {
        status: "Cancelled",
        financials: financials({
          subtotal: 9999,
          discount: 0,
          freight: 0,
          total: 9999,
          cost: 1,
          profit: 9998,
          outstanding: 9999,
        }),
      }),
    ]);

    const res = await getSummary(RANGE);
    expect(res.body).toMatchObject({
      totalOrders: 6,
      cancelledOrders: 1,
      totalSales: 600,
      netSales: 600,
      totalCost: 300,
      totalProfit: 300,
      outstanding: 600,
      profitEligibleOrders: 6,
    });
  });

  test("freight is included in total sales but excluded from net sales and profit", async () => {
    await SaleOrder.create(order(business._id));
    const res = await getSummary(RANGE);
    expect(res.body).toMatchObject({
      totalSales: 950,
      netSales: 900,
      totalCost: 400,
      totalProfit: 500,
    });
  });

  test("unknown-cost orders count in sales but contribute no cost or profit", async () => {
    await SaleOrder.create([
      order(business._id),
      order(business._id, {
        items: [
          lineItem({
            productId: null,
            priceBasis: "manual",
            name: "Custom Service",
            sku: "UNK",
            quantity: 1,
            baseQuantity: 1,
            lineTotal: 200,
            unitPrice: 200,
            basePrice: 200,
          }),
        ],
        financials: financials({
          subtotal: 200,
          discount: 0,
          freight: 0,
          total: 200,
          cost: null,
          profit: null,
          profitStatus: "incomplete",
          outstanding: 200,
        }),
      }),
    ]);

    const res = await getSummary(RANGE);
    expect(res.body).toMatchObject({
      totalSales: 1150,
      netSales: 1100,
      totalCost: 400,
      totalProfit: 500,
      totalOrders: 2,
      profitEligibleOrders: 1,
      profitCoveragePct: 50,
    });
  });

  test("returns null cost and profit when no order is profit eligible", async () => {
    await SaleOrder.create([
      order(business._id, {
        financials: financials({ cost: null, profit: null, profitStatus: "incomplete" }),
      }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.totalCost).toBeNull();
    expect(res.body.totalProfit).toBeNull();
    expect(res.body.profitEligibleOrders).toBe(0);
    expect(res.body.profitCoveragePct).toBe(0);
    expect(res.body.trend[1].totalCost).toBeNull();
    expect(res.body.trend[1].totalProfit).toBeNull();
  });

  test("malformed complete records are not converted into zero cost", async () => {
    await SaleOrder.create([
      order(business._id, {
        financials: financials({ profitStatus: "complete", cost: null, profit: null }),
      }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.totalCost).toBeNull();
    expect(res.body.totalProfit).toBeNull();
    expect(res.body.profitEligibleOrders).toBe(0);
  });

  test("outstanding is all-time and excludes cancelled orders", async () => {
    await SaleOrder.create([
      order(business._id, {
        createdAt: new Date("2026-12-02T10:00:00.000Z"),
        financials: financials({ outstanding: 100 }),
      }),
      order(business._id, {
        createdAt: new Date("2026-06-01T10:00:00.000Z"),
        financials: financials({ outstanding: 200 }),
      }),
      order(business._id, {
        status: "Cancelled",
        financials: financials({ outstanding: 9999 }),
      }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.totalOrders).toBe(1);
    expect(res.body.outstanding).toBe(300);
  });

  test("empty range returns zeros, null profit and a zero-filled trend", async () => {
    const res = await getSummary(RANGE);
    expect(res.body).toMatchObject({
      totalSales: 0,
      netSales: 0,
      totalOrders: 0,
      cancelledOrders: 0,
      outstanding: 0,
      profitEligibleOrders: 0,
      profitCoveragePct: 0,
    });
    expect(res.body.totalCost).toBeNull();
    expect(res.body.totalProfit).toBeNull();
    expect(res.body.trend).toEqual(
      ["2026-12-01", "2026-12-02", "2026-12-03"].map((date) => ({
        date,
        totalSales: 0,
        netSales: 0,
        totalOrders: 0,
        totalCost: null,
        totalProfit: null,
      }))
    );
    expect(res.body.topProducts).toEqual([]);
  });

  test("zero-fills calendar days without orders", async () => {
    const small = financials({
      subtotal: 100,
      discount: 0,
      freight: 0,
      total: 100,
      cost: 50,
      profit: 50,
    });
    const larger = financials({
      subtotal: 300,
      discount: 0,
      freight: 0,
      total: 300,
      cost: 150,
      profit: 150,
    });
    await SaleOrder.create([
      order(business._id, { createdAt: new Date("2026-12-01T10:00:00.000Z"), financials: small }),
      order(business._id, { createdAt: new Date("2026-12-03T10:00:00.000Z"), financials: larger }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.trend).toEqual([
      { date: "2026-12-01", totalSales: 100, netSales: 100, totalOrders: 1, totalCost: 50, totalProfit: 50 },
      { date: "2026-12-02", totalSales: 0, netSales: 0, totalOrders: 0, totalCost: null, totalProfit: null },
      { date: "2026-12-03", totalSales: 300, netSales: 300, totalOrders: 1, totalCost: 150, totalProfit: 150 },
    ]);
  });

  test("counts more than 200 orders while the list endpoint stays capped", async () => {
    const sharedProductId = new mongoose.Types.ObjectId();
    const orders = Array.from({ length: 205 }, (_, index) =>
      order(business._id, {
        orderNumber: `BULK-${index}`,
        items: [
          lineItem({
            productId: sharedProductId,
            quantity: 1,
            baseQuantity: 1,
            lineTotal: 10,
            unitPrice: 10,
            basePrice: 10,
          }),
        ],
        financials: financials({
          subtotal: 10,
          discount: 0,
          freight: 0,
          total: 10,
          cost: 5,
          profit: 5,
          outstanding: 10,
        }),
      })
    );
    await SaleOrder.create(orders);

    const summary = await getSummary(RANGE);
    expect(summary.body.totalOrders).toBe(205);
    expect(summary.body.totalSales).toBe(2050);
    expect(summary.body.topProducts).toHaveLength(1);

    const list = await request(app)
      .get("/api/sale-orders")
      .set("x-n8n-secret", N8N_SECRET);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body.orders)).toBe(true);
    expect(list.body.orders).toHaveLength(200);
  });

  test("ranks top products by salesValue descending, capped at five", async () => {
    const items = [600, 500, 400, 300, 200, 100].map((value) =>
      lineItem({
        name: `Product ${value}`,
        sku: `SKU-${value}`,
        quantity: 1,
        baseQuantity: 1,
        lineTotal: value,
        unitPrice: value,
        basePrice: value,
      })
    );
    await SaleOrder.create([
      order(business._id, {
        items,
        financials: financials({ subtotal: 2100, discount: 0, freight: 0, total: 2100 }),
      }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.topProducts).toHaveLength(5);
    expect(res.body.topProducts.map((item) => item.salesValue)).toEqual([
      600,
      500,
      400,
      300,
      200,
    ]);
    expect(res.body.topProducts.every((item) => item.productId)).toBe(true);
  });

  test("normalizes Carton and Box quantities to base Pieces", async () => {
    const items = [
      lineItem({ name: "Carton Item", sku: "C", quantity: 1, baseQuantity: 24, unitLabel: "Carton", lineTotal: 480, unitPrice: 480, basePrice: 20 }),
      lineItem({ name: "Box Item", sku: "B", quantity: 2, baseQuantity: 24, unitLabel: "Box", lineTotal: 480, unitPrice: 240, basePrice: 20 }),
      lineItem({ name: "Piece Item", sku: "P", quantity: 10, baseQuantity: 10, unitLabel: "Piece", lineTotal: 200, unitPrice: 20, basePrice: 20 }),
    ];
    await SaleOrder.create([
      order(business._id, {
        items,
        financials: financials({ subtotal: 1160, discount: 0, freight: 0, total: 1160 }),
      }),
    ]);
    const res = await getSummary(RANGE);
    const byName = Object.fromEntries(res.body.topProducts.map((item) => [item.name, item]));
    expect(byName["Carton Item"].quantity).toBe(24);
    expect(byName["Box Item"].quantity).toBe(24);
    expect(byName["Piece Item"].quantity).toBe(10);
  });

  test("does not merge unrelated manual lines with duplicate SKU and name", async () => {
    const manual = (value) =>
      lineItem({
        productId: null,
        priceBasis: "manual",
        name: "Custom Service",
        sku: "MANUAL-1",
        quantity: 1,
        baseQuantity: 1,
        lineTotal: value,
        unitPrice: value,
        basePrice: value,
      });
    await SaleOrder.create([
      order(business._id, {
        items: [manual(250), manual(50)],
        financials: financials({ subtotal: 300, discount: 0, freight: 0, total: 300 }),
      }),
      order(business._id, {
        items: [manual(100)],
        financials: financials({ subtotal: 100, discount: 0, freight: 0, total: 100 }),
      }),
    ]);
    const res = await getSummary(RANGE);
    expect(res.body.topProducts).toHaveLength(3);
    expect(res.body.topProducts.map((item) => item.salesValue)).toEqual([250, 100, 50]);
    expect(res.body.topProducts.every((item) => item.productId === null)).toBe(true);
  });

  test("keeps raw legacy items with a missing productId separate", async () => {
    // Bypass the Mongoose schema so productId is genuinely absent, not null.
    const insertLegacy = async (orderNumber, createdAt, lineTotal) =>
      SaleOrder.collection.insertOne({
        orderNumber,
        customer: { name: "Legacy Customer" },
        status: "Delivered",
        businessId: business._id,
        createdAt: new Date(createdAt),
        items: [
          {
            name: "Custom Service",
            sku: "MANUAL-1",
            quantity: 1,
            baseQuantity: 1,
            lineTotal,
            unitPrice: lineTotal,
          },
        ],
        financials: financials({
          subtotal: lineTotal,
          discount: 0,
          freight: 0,
          total: lineTotal,
        }),
      });

    await insertLegacy("RAW-1", "2026-12-02T10:00:00.000Z", 250);
    await insertLegacy("RAW-2", "2026-12-02T11:00:00.000Z", 100);

    const res = await getSummary(RANGE);
    expect(res.body.topProducts).toHaveLength(2);
    expect(res.body.topProducts.map((item) => item.salesValue)).toEqual([250, 100]);
    expect(res.body.topProducts.every((item) => item.productId === null)).toBe(true);
  });

  test.each([
    ["?range=last30", /range must be one of/],
    ["?range=today&startDate=2026-12-01", /only allowed when range=custom/],
    ["?range=today&endDate=2026-12-02", /only allowed when range=custom/],
    ["?range=custom", /required/],
    ["?range=custom&startDate=2026-12-01", /required/],
    ["?range=custom&startDate=12-01-2026&endDate=2026-12-02", /YYYY-MM-DD/],
    ["?range=custom&startDate=2026-02-30&endDate=2026-03-01", /real calendar date/],
    ["?range=custom&startDate=2026-12-03&endDate=2026-12-02", /endDate must be on or after/],
    ["?range=custom&startDate=2025-01-01&endDate=2026-01-02", /366/],
  ])("returns 400 for invalid input %s", async (query, message) => {
    const res = await getSummary(query);
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(message);
    expect(res.body).not.toHaveProperty("stack");
    expect(res.headers["cache-control"]).toBe("no-store");
  });

  test("accepts a 366-day custom range", async () => {
    const res = await getSummary(
      "?range=custom&startDate=2025-01-01&endDate=2026-01-01"
    );
    expect(res.status).toBe(200);
    expect(res.body.trend).toHaveLength(366);
  });

  test("ignores businessId supplied in the query string", async () => {
    const other = await createBusiness({
      name: "Inactive Other",
      timezone: "Asia/Karachi",
      isActive: false,
    });
    await SaleOrder.create([
      order(business._id),
      order(other._id, { orderNumber: "OTHER-1" }),
    ]);
    const res = await getSummary(`${RANGE}&businessId=${String(other._id)}`);
    expect(res.body.totalOrders).toBe(1);
    expect(res.body.outstanding).toBe(700);
  });

  test("ignores timezone supplied in the query string", async () => {
    await SaleOrder.create([
      order(business._id, { createdAt: new Date("2026-12-02T20:00:00.000Z") }),
    ]);
    const res = await getSummary(
      "?range=custom&startDate=2026-12-03&endDate=2026-12-03&timezone=America/New_York"
    );
    expect(res.body.timezone).toBe("Asia/Karachi");
    expect(res.body.totalOrders).toBe(1);
  });

  test("falls back to Asia/Karachi for an invalid business timezone", async () => {
    await Business.updateOne(
      { _id: business._id },
      { $set: { timezone: "Not/AZone" } }
    );
    await SaleOrder.create([
      order(business._id, { createdAt: new Date("2026-12-02T20:00:00.000Z") }),
    ]);
    const res = await getSummary(
      "?range=custom&startDate=2026-12-03&endDate=2026-12-03"
    );
    expect(res.body.timezone).toBe("Asia/Karachi");
    expect(res.body.totalOrders).toBe(1);
  });
});

describe("GET /api/sale-orders/summary - authentication and tenancy", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;
  let businessA;
  let businessB;
  let cookieA;
  let cookieB;

  beforeAll(connect);

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = N8N_SECRET;
    await clearTestDB();
    businessA = await createBusiness({ name: "Tenant A", timezone: "Asia/Karachi" });
    businessB = await createBusiness({ name: "Tenant B", timezone: "Asia/Karachi" });
    await createUser({ business: businessA, email: "summary-a@example.com" });
    await createUser({ business: businessB, email: "summary-b@example.com" });
    cookieA = await loginAs("summary-a@example.com");
    cookieB = await loginAs("summary-b@example.com");
    await SaleOrder.create([
      order(businessA._id, { orderNumber: "A-1" }),
      order(businessB._id, {
        orderNumber: "B-1",
        financials: financials({ total: 777, subtotal: 777, outstanding: 777 }),
      }),
    ]);
  });

  afterEach(async () => {
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  afterAll(disconnect);

  test("rejects a request with no credentials", async () => {
    const res = await request(app).get(`/api/sale-orders/summary${RANGE}`);
    expect(res.status).toBe(401);
  });

  test("rejects an invalid token", async () => {
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("Authorization", "Bearer not-a-real-token");
    expect(res.status).toBe(401);
  });

  test("a JWT tenant sees only its own orders", async () => {
    const resA = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("Cookie", cookieA);
    expect(resA.status).toBe(200);
    expect(resA.body.totalOrders).toBe(1);
    expect(resA.body.totalSales).toBe(950);
    expect(resA.body.outstanding).toBe(700);

    const resB = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("Cookie", cookieB);
    expect(resB.status).toBe(200);
    expect(resB.body.totalOrders).toBe(1);
    expect(resB.body.totalSales).toBe(777);
    expect(resB.body.outstanding).toBe(777);
  });

  test("a JWT without a business context fails closed with 403", async () => {
    await RefreshSession.updateMany({}, { $set: { businessId: null } });
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("Cookie", cookieA);
    expect(res.status).toBe(403);
  });

  test("rejects an invalid n8n secret", async () => {
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("x-n8n-secret", "wrong-secret");
    expect(res.status).toBe(401);
  });

  test("n8n access fails closed when multiple businesses are active", async () => {
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("x-n8n-secret", N8N_SECRET);
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "Service integration is not configured." });
  });

  test("n8n access with exactly one active business sees only that tenant", async () => {
    await Business.updateOne({ _id: businessB._id }, { $set: { isActive: false } });
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("x-n8n-secret", N8N_SECRET);
    expect(res.status).toBe(200);
    expect(res.body.totalOrders).toBe(1);
    expect(res.body.totalSales).toBe(950);
  });

  test("still scopes by auth business when TENANT_ENFORCEMENT is false", async () => {
    process.env.TENANT_ENFORCEMENT = "false";
    const res = await request(app)
      .get(`/api/sale-orders/summary${RANGE}`)
      .set("Cookie", cookieA);
    expect(res.status).toBe(200);
    expect(res.body.totalOrders).toBe(1);
    expect(res.body.outstanding).toBe(700);
  });

  test("requires authentication even when AUTH_ENFORCEMENT is false", async () => {
    process.env.AUTH_ENFORCEMENT = "false";
    const res = await request(app).get(`/api/sale-orders/summary${RANGE}`);
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: "Authentication required" });
  });
});
