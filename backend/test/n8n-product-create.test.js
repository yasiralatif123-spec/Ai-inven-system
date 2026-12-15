const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Product = require("../src/models/Product");
const StockMovement = require("../src/models/StockMovement");
const ApiIdempotencyRecord = require("../src/models/ApiIdempotencyRecord");
const { createBusiness, createUser } = require("./helpers/auth");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");

const SECRET = "test-n8n-secret-value";

function cookieHeader(response) {
  const cookies = response.headers["set-cookie"] || [];
  return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
}

async function loginAs(email, password = "Password123!") {
  const res = await request(app).post("/api/auth/login").send({ email, password });
  expect(res.status).toBe(200);
  return cookieHeader(res);
}

function productPayload(overrides = {}) {
  return {
    title: "AI Product",
    sku: "AI-SKU-1",
    category: "Drinks",
    brand: "Nestle",
    purchasePrice: 100,
    wholesalePrice: 120,
    retailPrice: 150,
    priceUnit: "Piece",
    uom: "Carton",
    openingStock: 12,
    reorderThreshold: 5,
    warehouse: "Karachi",
    rackBay: "A1",
    catalogStatus: "active",
    batchTracking: true,
    expiryDate: "2027-01-01",
    ...overrides,
  };
}

function postProduct({ key, payload, secret, cookie } = {}) {
  let req = request(app).post("/api/products");
  if (cookie) req = req.set("Cookie", cookie);
  else req = req.set("x-n8n-secret", secret || SECRET);
  if (key) req = req.set("Idempotency-Key", key);
  return req.send(payload);
}

describe("n8n Product create", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;

  beforeAll(async () => {
    await connectTestDB();
    await clearTestDB();

    // Ensure test DB does not retain the legacy global sku unique index.
    try {
      const indexes = await Product.collection.indexes();
      const hasOldSku = indexes.some(
        (idx) =>
          idx.name === "sku_1" &&
          idx.unique &&
          idx.key?.sku === 1 &&
          Object.keys(idx.key).length === 1
      );
      if (hasOldSku) await Product.collection.dropIndex("sku_1");
    } catch (error) {
      if (error?.codeName !== "NamespaceNotFound") throw error;
    }

    await Promise.all([Product.syncIndexes(), ApiIdempotencyRecord.syncIndexes()]);
  });

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = SECRET;
    await clearTestDB();
  });

  afterEach(async () => {
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  test("rejects n8n product create without Idempotency-Key", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await postProduct({ payload: productPayload() });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Idempotency-Key/i);
    expect(await Product.countDocuments({})).toBe(0);
  });

  test("creates a JSON product with n8n secret and no image", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });

    const res = await postProduct({ key: "prod-1", payload: productPayload() });

    expect(res.status).toBe(201);
    expect(res.body.product.title).toBe("AI Product");
    expect(res.body.product.sku).toBe("AI-SKU-1");
    expect(res.body.product.category).toBe("Drinks");
    expect(res.body.product.openingStock).toBe(12);
    expect(res.body.product.imageUrl).toBe("");
    expect(res.body.product.imagePublicId).toBe("");
    expect(String(res.body.product.businessId)).toBe(String(business._id));
    expect(res.body.product.createdByUserId).toBeNull();
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({ product: res.body.product._id })).toBe(1);
  });

  test("opening stock of zero creates no stock movement", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await postProduct({
      key: "zero-stock",
      payload: productPayload({ openingStock: 0 }),
    });

    expect(res.status).toBe(201);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(0);
  });

  test("same key + same payload replays without duplicate product or movement", async () => {
    await createBusiness({ name: "Biz A", isActive: true });
    const payload = productPayload();

    const first = await postProduct({ key: "dup-1", payload });
    const second = await postProduct({ key: "dup-1", payload });

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(second.body.product._id).toBe(first.body.product._id);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({ product: first.body.product._id })).toBe(1);
  });

  test("same key + different payload returns 409", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const first = await postProduct({ key: "diff-1", payload: productPayload() });
    const second = await postProduct({
      key: "diff-1",
      payload: productPayload({ title: "Different Product" }),
    });

    expect(first.status).toBe(201);
    expect(second.status).toBe(409);
    expect(await Product.countDocuments({})).toBe(1);
  });

  test("returns 409 while an identical create is in progress", async () => {
    await createBusiness({ name: "Biz A", isActive: true });
    const payload = productPayload();

    const first = await postProduct({ key: "inprog-1", payload });
    expect(first.status).toBe(201);

    await ApiIdempotencyRecord.updateOne(
      { scope: "product-create", key: "inprog-1" },
      {
        $set: {
          status: "in_progress",
          leaseToken: "active-lease",
          leaseExpiresAt: new Date(Date.now() + 60_000),
          startedAt: new Date(),
          responseStatus: null,
          responseBody: null,
          completedAt: null,
        },
      }
    );

    const res = await postProduct({ key: "inprog-1", payload });

    expect(res.status).toBe(409);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(1);
  });

  test("reconciles a crash after creation without duplicating product or movement", async () => {
    await createBusiness({ name: "Biz A", isActive: true });
    const payload = productPayload();

    const first = await postProduct({ key: "crash-1", payload });
    expect(first.status).toBe(201);

    // Simulate a crash after the product/movement were written but before the
    // idempotency record was marked completed.
    await ApiIdempotencyRecord.updateOne(
      { scope: "product-create", key: "crash-1" },
      {
        $set: {
          status: "in_progress",
          leaseToken: "old-lease",
          leaseExpiresAt: new Date(Date.now() - 60_000),
          startedAt: new Date(Date.now() - 10 * 60 * 1000),
          responseStatus: null,
          responseBody: null,
          completedAt: null,
        },
      }
    );

    const res = await postProduct({ key: "crash-1", payload });

    expect([200, 201]).toContain(res.status);
    expect(res.body.product._id).toBe(first.body.product._id);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({ product: first.body.product._id })).toBe(1);

    const record = await ApiIdempotencyRecord.findOne({
      scope: "product-create",
      key: "crash-1",
    });
    expect(record.status).toBe("completed");
  });

  test("stale in-progress with no resource recovers using the same resourceId", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const payload = productPayload({ title: "Recovered Product", sku: "REC-1" });

    // Learn the canonical request hash from a real completed request.
    const warm = await postProduct({ key: "warm-1", payload });
    expect(warm.status).toBe(201);
    const warmRecord = await ApiIdempotencyRecord.findOne({
      scope: "product-create",
      key: "warm-1",
    }).lean();
    const requestHash = warmRecord.requestHash;

    await Product.deleteMany({});
    await StockMovement.deleteMany({});
    await ApiIdempotencyRecord.deleteMany({});

    const resourceId = new mongoose.Types.ObjectId();
    await ApiIdempotencyRecord.create({
      businessId: business._id,
      scope: "product-create",
      key: "stale-1",
      requestHash,
      resourceId,
      status: "in_progress",
      leaseToken: "old-lease",
      leaseExpiresAt: new Date(Date.now() - 60_000),
      startedAt: new Date(Date.now() - 10 * 60 * 1000),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    const res = await postProduct({ key: "stale-1", payload });

    expect(res.status).toBe(201);
    expect(res.body.product._id).toBe(String(resourceId));
    expect(await Product.countDocuments({ businessId: business._id })).toBe(1);
    expect(await StockMovement.countDocuments({ product: resourceId })).toBe(1);
  });

  test("concurrent identical n8n creates do not duplicate product or movement", async () => {
    await createBusiness({ name: "Biz A", isActive: true });
    const payload = productPayload({ sku: "CONC-1" });

    const [a, b] = await Promise.all([
      postProduct({ key: "conc-1", payload }),
      postProduct({ key: "conc-1", payload }),
    ]);

    expect([201, 409]).toContain(a.status);
    expect([201, 409]).toContain(b.status);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(1);
  });

  test("request body businessId/createdByUserId cannot override n8n context", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const other = await createBusiness({ name: "Biz B", isActive: false, slug: "biz-b" });

    const res = await postProduct({
      key: "tenant-1",
      payload: productPayload({
        businessId: String(other._id),
        createdByUserId: String(other._id),
      }),
    });

    expect(res.status).toBe(201);
    expect(String(res.body.product.businessId)).toBe(String(business._id));
    expect(res.body.product.createdByUserId).toBeNull();
  });

  test("rejects a duplicate SKU within the same business", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const first = await postProduct({
      key: "sku-1",
      payload: productPayload({ sku: "SAME-SKU" }),
    });
    expect(first.status).toBe(201);

    const second = await postProduct({
      key: "sku-2",
      payload: productPayload({ sku: "SAME-SKU" }),
    });

    expect(second.status).toBe(409);
    expect(await Product.countDocuments({})).toBe(1);
  });

  test.each([
    ["missing title", { title: "" }],
    ["missing sku", { sku: "" }],
    ["missing category", { category: "" }],
    ["missing reorder threshold", { reorderThreshold: undefined }],
    ["invalid price unit", { priceUnit: "Bottle" }],
    ["invalid uom", { uom: "Bottle" }],
    ["fractional opening stock", { openingStock: "1.5" }],
    ["negative reorder threshold", { reorderThreshold: -1 }],
    ["invalid brand id", { brandId: "not-an-object-id" }],
  ])("rejects invalid product payload: %s", async (_label, overrides) => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await postProduct({
      key: `invalid-${Math.random().toString(36).slice(2, 10)}`,
      payload: productPayload(overrides),
    });

    expect(res.status).toBe(400);
    expect(await Product.countDocuments({})).toBe(0);
  });

  test("existing JWT create still works without an idempotency key or image", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner@example.com", role: "owner" });
    const cookie = await loginAs("owner@example.com");

    const res = await postProduct({
      cookie,
      payload: productPayload({ sku: "JWT-1", openingStock: 3 }),
    });

    expect(res.status).toBe(201);
    expect(res.body.product.createdByUserId).toBeTruthy();
    expect(res.body.product.imageUrl).toBe("");
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({ product: res.body.product._id })).toBe(1);
  });

  test("JWT create honors an Idempotency-Key when provided", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner2@example.com", role: "owner" });
    const cookie = await loginAs("owner2@example.com");
    const payload = productPayload({ sku: "JWT-DUP" });

    const first = await postProduct({ cookie, key: "jwt-dup", payload });
    const second = await postProduct({ cookie, key: "jwt-dup", payload });

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(second.body.product._id).toBe(first.body.product._id);
    expect(await Product.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(1);
  });
});
