const request = require("supertest");
const app = require("../src/app");
const ApiIdempotencyRecord = require("../src/models/ApiIdempotencyRecord");
const Product = require("../src/models/Product");
const Purchase = require("../src/models/Purchase");
const StockMovement = require("../src/models/StockMovement");
const Supplier = require("../src/models/Supplier");
const { createBusiness, createUser } = require("./helpers/auth");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");

const SECRET = "test-n8n-purchase-secret";
const EXPECTED_PURCHASE_DATE_ISO = "2026-12-14T00:00:00.000Z";
let sequence = 0;

function uniqueSuffix() {
  sequence += 1;
  return `${Date.now()}-${sequence}`;
}

function cookieHeader(response) {
  const cookies = response.headers["set-cookie"] || [];
  return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
}

async function loginAs(email, password = "Password123!") {
  const res = await request(app).post("/api/auth/login").send({ email, password });
  expect(res.status).toBe(200);
  return cookieHeader(res);
}

async function seedProduct(businessId, overrides = {}) {
  return Product.create({
    title: "Test Product",
    sku: `SKU-${uniqueSuffix()}`,
    category: "General",
    brand: "Brand",
    purchasePrice: 10,
    wholesalePrice: 20,
    retailPrice: 30,
    openingStock: 0,
    reorderThreshold: 1,
    businessId,
    ...overrides,
  });
}

async function seedSupplier(businessId, productId, overrides = {}) {
  return Supplier.create({
    supplierCode: `SUP-${uniqueSuffix()}`,
    name: "Acme Supplies",
    contactPerson: "Jane Doe",
    phone: "03001234567",
    email: "acme@example.com",
    address: "Warehouse 1",
    paymentTerms: "net-30",
    productIds: [String(productId)],
    openingBalance: 0,
    graceDays: 5,
    businessId,
    createdByUserId: null,
    ...overrides,
  });
}

async function seedPurchaseContext() {
  const business = await createBusiness({ name: "Biz A", isActive: true });
  const product = await seedProduct(business._id);
  const supplier = await seedSupplier(business._id, product._id);
  return { business, product, supplier };
}

function purchasePayload({ supplierId, product, status = "Draft", overrides = {} }) {
  return {
    supplierId: String(supplierId),
    purchaseDate: "2026-12-14",
    expectedDelivery: "2026-12-17",
    invoiceNumber: "INV-001",
    status,
    items: [
      {
        productId: String(product._id),
        name: product.title,
        sku: product.sku,
        quantity: 2,
        unit: "Piece",
        unitPrice: 10,
        discount: 0,
      },
    ],
    freight: 5,
    notes: "n8n purchase",
    paymentAmount: 0,
    paymentMethod: "Cash",
    ...overrides,
  };
}

function sendN8n(payload, idempotencyKey) {
  const call = request(app).post("/api/purchases").set("x-n8n-secret", SECRET);
  if (idempotencyKey) call.set("Idempotency-Key", idempotencyKey);
  return call.send(payload);
}

async function supplierFinancialSnapshot(supplierId) {
  const supplier = await Supplier.findById(supplierId).lean();
  return {
    totalPurchases: supplier.totalPurchases,
    outstanding: supplier.outstanding,
    lastPurchaseAt: supplier.lastPurchaseAt
      ? new Date(supplier.lastPurchaseAt).toISOString()
      : "",
  };
}

describe("n8n Purchase create auth and idempotency", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;

  beforeAll(async () => {
    await connectTestDB();
  });

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = SECRET;
    await clearTestDB();
  });

  afterEach(async () => {
    jest.restoreAllMocks();
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  test("rejects missing and incorrect x-n8n-secret", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const missing = await request(app).post("/api/purchases").send(payload);
    expect(missing.status).toBe(401);

    const incorrect = await request(app)
      .post("/api/purchases")
      .set("x-n8n-secret", "not-the-secret")
      .send(payload);
    expect(incorrect.status).toBe(401);

    expect(await Purchase.countDocuments({})).toBe(0);
  });

  test("rejects n8n create without Idempotency-Key", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const res = await sendN8n(payload);

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Idempotency-Key/i);
    expect(await Purchase.countDocuments({})).toBe(0);
  });

  test("creates purchase with valid n8n secret and tracks n8n-created records", async () => {
    const { business, product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({
      supplierId: supplier._id,
      product,
      overrides: { paymentAmount: 5 },
    });

    const res = await sendN8n(payload, "create-1");

    expect(res.status).toBe(201);
    expect(res.body.message).toBe("Purchase created");
    expect(res.body.purchase.status).toBe("Draft");
    expect(res.body.purchase.financials.total).toBe(25);
    expect(res.body.purchase.paidAmount).toBe(5);
    expect(String(res.body.purchase.businessId)).toBe(String(business._id));
    expect(res.body.purchase.createdByUserId).toBeNull();
    expect(res.body.purchase.createdBy).toBe("n8n-service");
    expect(res.body.purchase.payments[0].createdBy).toBe("n8n-service");
    expect(await StockMovement.countDocuments({})).toBe(0);

    const record = await ApiIdempotencyRecord.findOne({ key: "create-1" });
    expect(record.scope).toBe("purchase-create");
    expect(record.status).toBe("completed");
    expect(await supplierFinancialSnapshot(supplier._id)).toEqual({
      totalPurchases: 25,
      outstanding: 20,
      lastPurchaseAt: EXPECTED_PURCHASE_DATE_ISO,
    });
  });

  test("same idempotency key and payload replays without repeating stock or supplier updates", async () => {
    const { business, product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({
      supplierId: supplier._id,
      product,
      status: "Received",
    });
    const stockSpy = jest.spyOn(Product, "findOneAndUpdate");
    const supplierSpy = jest.spyOn(Supplier, "updateOne");

    const first = await sendN8n(payload, "replay-received");

    expect(first.status).toBe(201);
    const stockAfterFirst = await Product.findById(product._id).lean();
    const supplierAfterFirst = await supplierFinancialSnapshot(supplier._id);
    const movementCountAfterFirst = await StockMovement.countDocuments({});
    const stockCallsAfterFirst = stockSpy.mock.calls.length;
    const supplierCallsAfterFirst = supplierSpy.mock.calls.length;
    expect(stockAfterFirst.openingStock).toBe(2);
    expect(movementCountAfterFirst).toBe(1);
    expect(supplierAfterFirst).toEqual({
      totalPurchases: 25,
      outstanding: 25,
      lastPurchaseAt: EXPECTED_PURCHASE_DATE_ISO,
    });
    expect(supplierCallsAfterFirst).toBeGreaterThan(0);

    const second = await sendN8n(payload, "replay-received");

    expect(second.status).toBe(201);
    expect(second.body.purchase._id).toBe(first.body.purchase._id);
    expect(await Purchase.countDocuments({ businessId: business._id })).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(movementCountAfterFirst);
    expect((await Product.findById(product._id).lean()).openingStock).toBe(
      stockAfterFirst.openingStock
    );
    expect(await supplierFinancialSnapshot(supplier._id)).toEqual(supplierAfterFirst);
    expect(stockSpy.mock.calls.length).toBe(stockCallsAfterFirst);
    expect(supplierSpy.mock.calls.length).toBe(supplierCallsAfterFirst);
  });

  test("same idempotency key with a different payload returns a conflict", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const first = await sendN8n(payload, "conflict-1");
    const second = await sendN8n(
      { ...payload, invoiceNumber: "INV-002" },
      "conflict-1"
    );

    expect(first.status).toBe(201);
    expect(second.status).toBe(409);
    expect(second.body.code).toBe("IDEMPOTENCY_CONFLICT");
    expect(await Purchase.countDocuments({})).toBe(1);
  });

  test("same idempotency key with different receipt metadata returns a conflict", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({
      supplierId: supplier._id,
      product,
      status: "Received",
      overrides: {
        receiptReference: "GRN-1",
        receiptNotes: "First receipt",
      },
    });

    const first = await sendN8n(payload, "receipt-metadata-conflict");
    expect(first.status).toBe(201);

    const changedNotes = await sendN8n(
      { ...payload, receiptNotes: "Second receipt" },
      "receipt-metadata-conflict"
    );
    expect(changedNotes.status).toBe(409);
    expect(changedNotes.body.code).toBe("IDEMPOTENCY_CONFLICT");

    const changedReference = await sendN8n(
      { ...payload, receiptReference: "GRN-2" },
      "receipt-metadata-conflict"
    );
    expect(changedReference.status).toBe(409);
    expect(changedReference.body.code).toBe("IDEMPOTENCY_CONFLICT");

    expect(await Purchase.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(1);
  });

  test("an active in-progress idempotency key returns a conflict", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const first = await sendN8n(payload, "in-progress-1");
    expect(first.status).toBe(201);

    await ApiIdempotencyRecord.updateOne(
      { key: "in-progress-1" },
      {
        $set: {
          status: "in_progress",
          leaseToken: "active-lease",
          leaseExpiresAt: new Date(Date.now() + 60_000),
          startedAt: new Date(),
          responseStatus: null,
          responseBody: null,
        },
      }
    );

    const second = await sendN8n(payload, "in-progress-1");

    expect(second.status).toBe(409);
    expect(second.body.code).toBe("IDEMPOTENCY_IN_PROGRESS");
    expect(await Purchase.countDocuments({})).toBe(1);
  });

  test("stale in-progress record with an existing purchase replays without duplicate side effects", async () => {
    const { product, supplier } = await seedPurchaseContext();
    const payload = purchasePayload({
      supplierId: supplier._id,
      product,
      status: "Received",
    });
    const stockSpy = jest.spyOn(Product, "findOneAndUpdate");
    const supplierSpy = jest.spyOn(Supplier, "updateOne");

    const first = await sendN8n(payload, "crash-replay");
    expect(first.status).toBe(201);

    const record = await ApiIdempotencyRecord.findOne({ key: "crash-replay" });
    await ApiIdempotencyRecord.updateOne(
      { _id: record._id },
      {
        $set: {
          status: "in_progress",
          leaseToken: "old-lease",
          leaseExpiresAt: new Date(Date.now() - 60_000),
          startedAt: new Date(Date.now() - 10 * 60_000),
          responseStatus: null,
          responseBody: null,
        },
      }
    );

    const movementCountAfterFirst = await StockMovement.countDocuments({});
    const stockCallsAfterFirst = stockSpy.mock.calls.length;
    const supplierCallsAfterFirst = supplierSpy.mock.calls.length;
    const supplierAfterFirst = await supplierFinancialSnapshot(supplier._id);
    expect(supplierAfterFirst).toEqual({
      totalPurchases: 25,
      outstanding: 25,
      lastPurchaseAt: EXPECTED_PURCHASE_DATE_ISO,
    });
    expect(supplierCallsAfterFirst).toBeGreaterThan(0);

    const retry = await sendN8n(payload, "crash-replay");

    expect(retry.status).toBe(201);
    expect(retry.body.purchase._id).toBe(first.body.purchase._id);
    expect(await Purchase.countDocuments({})).toBe(1);
    expect(await StockMovement.countDocuments({})).toBe(movementCountAfterFirst);
    expect(stockSpy.mock.calls.length).toBe(stockCallsAfterFirst);
    expect(supplierSpy.mock.calls.length).toBe(supplierCallsAfterFirst);
    expect(await supplierFinancialSnapshot(supplier._id)).toEqual(supplierAfterFirst);
    expect((await ApiIdempotencyRecord.findById(record._id)).status).toBe("completed");
  });

  test("normal JWT purchase creation still works without an idempotency key", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-purchase@example.com", role: "owner" });
    const cookie = await loginAs("owner-purchase@example.com");
    const product = await seedProduct(business._id);
    const supplier = await seedSupplier(business._id, product._id);
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const res = await request(app)
      .post("/api/purchases")
      .set("Cookie", cookie)
      .send(payload);

    expect(res.status).toBe(201);
    expect(String(res.body.purchase.businessId)).toBe(String(business._id));
    expect(res.body.purchase.createdByUserId).toBeTruthy();
    expect(res.body.purchase.createdBy).not.toBe("n8n-service");
    expect(await ApiIdempotencyRecord.countDocuments({})).toBe(0);
  });

  test("JWT admin role can create purchases", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "admin-purchase@example.com", role: "admin" });
    const cookie = await loginAs("admin-purchase@example.com");
    const product = await seedProduct(business._id);
    const supplier = await seedSupplier(business._id, product._id);
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const res = await request(app)
      .post("/api/purchases")
      .set("Cookie", cookie)
      .send(payload);

    expect(res.status).toBe(201);
    expect(String(res.body.purchase.businessId)).toBe(String(business._id));
    expect(res.body.purchase.createdByUserId).toBeTruthy();
    expect(res.body.purchase.createdBy).not.toBe("n8n-service");
  });

  test("JWT user role cannot create purchases", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "user-purchase@example.com", role: "user" });
    const cookie = await loginAs("user-purchase@example.com");
    const product = await seedProduct(business._id);
    const supplier = await seedSupplier(business._id, product._id);
    const payload = purchasePayload({ supplierId: supplier._id, product });

    const res = await request(app)
      .post("/api/purchases")
      .set("Cookie", cookie)
      .send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Insufficient permissions");
    expect(await Purchase.countDocuments({})).toBe(0);
    expect(await StockMovement.countDocuments({})).toBe(0);
    expect(await supplierFinancialSnapshot(supplier._id)).toEqual({
      totalPurchases: 0,
      outstanding: 0,
      lastPurchaseAt: "",
    });
  });

  test("tenant isolation uses authenticated context, never request body businessId", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const other = await createBusiness({ name: "Biz B", isActive: false, slug: "biz-b" });
    const product = await seedProduct(business._id);
    const supplier = await seedSupplier(business._id, product._id);
    const otherProduct = await seedProduct(other._id, { sku: `OTHER-${uniqueSuffix()}` });
    const foreignPayload = purchasePayload({
      supplierId: supplier._id,
      product: otherProduct,
    });

    const foreign = await sendN8n(foreignPayload, "foreign-product");
    expect(foreign.status).toBe(400);

    const payload = purchasePayload({
      supplierId: supplier._id,
      product,
      overrides: { businessId: String(other._id) },
    });
    const res = await sendN8n(payload, "tenant-override");

    expect(res.status).toBe(201);
    expect(String(res.body.purchase.businessId)).toBe(String(business._id));
    expect(String(res.body.purchase.businessId)).not.toBe(String(other._id));
  });
});
