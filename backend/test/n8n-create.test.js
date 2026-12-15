const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Business = require("../src/models/Business");
const Product = require("../src/models/Product");
const Supplier = require("../src/models/Supplier");
const Customer = require("../src/models/Customer");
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

async function seedProduct(businessId, overrides = {}) {
  return Product.create({
    title: "Test Product",
    sku: `SKU-${Math.random().toString(36).slice(2, 10)}`,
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

function supplierPayload(productId, overrides = {}) {
  return {
    name: "Acme Supplies",
    contactPerson: "Jane Doe",
    phone: "03001234567",
    email: "acme@example.com",
    address: "Warehouse 1",
    paymentTerms: "net-30",
    productIds: [String(productId)],
    openingBalance: 0,
    ...overrides,
  };
}

function customerPayload(overrides = {}) {
  return {
    name: "Test Customer",
    businessName: "Test Biz",
    phone: "03001234567",
    email: "customer@example.com",
    city: "Lahore",
    address: "Address 1",
    customerType: "Retailer",
    paymentTerms: "cod",
    ...overrides,
  };
}

describe("n8n Supplier/Customer create", () => {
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
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  test("rejects n8n supplier create without Idempotency-Key", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .send(supplierPayload(product._id));
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Idempotency-Key/i);
  });

  test("creates supplier with valid n8n secret and idempotency key", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id, { openingStock: 0 });
    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "sup-1")
      .send(supplierPayload(product._id));

    expect(res.status).toBe(201);
    expect(res.body.supplier.name).toBe("Acme Supplies");
    expect(res.body.supplier.email).toBe("acme@example.com");
    expect(res.body.supplier.productIds).toHaveLength(1);
    expect(String(res.body.supplier.businessId)).toBe(String(business._id));
    expect(res.body.supplier.createdByUserId).toBeNull();
    expect(res.body.supplier.createdBy).toBe("n8n-service");
  });

  test("same idempotency key + same payload does not create duplicate", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const payload = supplierPayload(product._id);
    const first = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "dup-1")
      .send(payload);
    const second = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "dup-1")
      .send(payload);

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(second.body.supplier._id).toBe(first.body.supplier._id);
    expect(await Supplier.countDocuments({})).toBe(1);
  });

  test("same idempotency key + different payload returns 409", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const first = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "diff-1")
      .send(supplierPayload(product._id));
    const second = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "diff-1")
      .send(supplierPayload(product._id, { name: "Different" }));

    expect(first.status).toBe(201);
    expect(second.status).toBe(409);
  });

  test("supplier create rejects missing email and missing products", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "bad-sup-1")
      .send({ name: "A", contactPerson: "C", phone: "03001234567", address: "Addr", paymentTerms: "net-30" });

    expect(res.status).toBe(400);
  });

  test("supplier create rejects other-business product id", async () => {
    const businessA = await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a" });
    await createBusiness({ name: "Biz B", isActive: false, slug: "biz-b" });
    const otherBusiness = await Business.create({ name: "Biz C", slug: "biz-c", isActive: false });
    const product = await seedProduct(otherBusiness._id);
    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "cross-prod")
      .send(supplierPayload(product._id));
    expect([400, 503]).toContain(res.status);
    expect(await Supplier.countDocuments({ businessId: businessA._id })).toBe(0);
  });

  test("customer create with valid n8n secret and idempotency key", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const res = await request(app)
      .post("/api/customers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "cus-1")
      .send(customerPayload());

    expect(res.status).toBe(201);
    expect(res.body.customer.paymentTerms).toBe("cod");
    expect(String(res.body.customer.businessId)).toBe(String(business._id));
    expect(res.body.customer.createdByUserId).toBeNull();
    expect(res.body.customer.createdBy).toBe("n8n-service");
  });

  test("customer create rejects missing/invalid paymentTerms and customerType", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await business; // noop
    const missingTerms = await request(app)
      .post("/api/customers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "cus-bad-1")
      .send(customerPayload({ paymentTerms: undefined }));
    expect(missingTerms.status).toBe(400);

    const invalidType = await request(app)
      .post("/api/customers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "cus-bad-2")
      .send(customerPayload({ customerType: "BadType" }));
    expect(invalidType.status).toBe(400);
  });

  test("JWT create still works without idempotency key", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-a@example.com", role: "owner" });
    const cookie = await loginAs("owner-a@example.com");
    const product = await seedProduct(business._id);

    const res = await request(app)
      .post("/api/suppliers")
      .set("Cookie", cookie)
      .send(supplierPayload(product._id));

    expect(res.status).toBe(201);
    expect(res.body.supplier.name).toBe("Acme Supplies");
    expect(res.body.supplier.createdByUserId).toBeTruthy();
    expect(res.body.supplier.createdBy).not.toBe("n8n-service");
  });

  test("JWT create with idempotency key is honored", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-b@example.com", role: "owner" });
    const cookie = await loginAs("owner-b@example.com");

    const payload = customerPayload({ email: "jwt@example.com" });
    const first = await request(app)
      .post("/api/customers")
      .set("Cookie", cookie)
      .set("Idempotency-Key", "jwt-dup")
      .send(payload);
    const second = await request(app)
      .post("/api/customers")
      .set("Cookie", cookie)
      .set("Idempotency-Key", "jwt-dup")
      .send(payload);

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(second.body.customer._id).toBe(first.body.customer._id);
    expect(await Customer.countDocuments({})).toBe(1);
  });

  test("request body businessId cannot override resolved business context", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const other = await createBusiness({ name: "Biz B", isActive: false, slug: "biz-b" });
    const res = await request(app)
      .post("/api/customers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "tenant-override")
      .send(customerPayload({ businessId: String(other._id) }));

    expect(res.status).toBe(201);
    expect(String(res.body.customer.businessId)).toBe(String(business._id));
  });

  test("in-progress same key returns 409", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const now = new Date();
    await ApiIdempotencyRecord.create({
      businessId: business._id,
      scope: "customer-create",
      key: "inprog-1",
      requestHash: "hash",
      resourceId: new mongoose.Types.ObjectId(),
      status: "in_progress",
      leaseToken: "lease",
      leaseExpiresAt: new Date(now.getTime() + 60_000),
      startedAt: now,
      expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    });

    const res = await request(app)
      .post("/api/customers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "inprog-1")
      .send(customerPayload());

    expect(res.status).toBe(409);
  });

  test("crash after creation before completion reconciles without duplicate", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const payload = supplierPayload(product._id);
    const resourceId = new mongoose.Types.ObjectId();
    const now = new Date();

    await Supplier.create({
      _id: resourceId,
      supplierCode: "S-900",
      name: payload.name,
      contactPerson: payload.contactPerson,
      phone: "03001234567",
      email: payload.email,
      address: payload.address,
      paymentTerms: payload.paymentTerms,
      openingBalance: 0,
      graceDays: 5,
      productIds: payload.productIds,
      businessId: business._id,
      createdByUserId: null,
    });

    const { hashRequestPayload } = require("../src/utils/api-idempotency");
    const requestHash = hashRequestPayload({
      name: payload.name,
      contactPerson: payload.contactPerson,
      phone: "+92 03001234567",
      email: payload.email,
      hub: "",
      address: payload.address,
      ntn: "",
      paymentTerms: payload.paymentTerms,
      openingBalance: 0,
      graceDays: 5,
      notes: "",
      productIds: [String(product._id)],
    });

    await ApiIdempotencyRecord.create({
      businessId: business._id,
      scope: "supplier-create",
      key: "crash-after-create",
      requestHash,
      resourceId,
      status: "in_progress",
      leaseToken: "old-lease",
      leaseExpiresAt: new Date(now.getTime() - 60_000),
      startedAt: new Date(now.getTime() - 10 * 60 * 1000),
      expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    });

    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "crash-after-create")
      .send(payload);

    expect([200, 201]).toContain(res.status);
    expect(String(res.body.supplier._id)).toBe(String(resourceId));
    expect(await Supplier.countDocuments({ businessId: business._id })).toBe(1);
    const record = await ApiIdempotencyRecord.findOne({ key: "crash-after-create" });
    expect(record.status).toBe("completed");
  });

  test("stale in-progress with no resource recovers using same resourceId", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const payload = supplierPayload(product._id, { name: "Recovery Supplier" });
    const resourceId = new mongoose.Types.ObjectId();
    const now = new Date();
    const { hashRequestPayload } = require("../src/utils/api-idempotency");
    const requestHash = hashRequestPayload({
      name: payload.name,
      contactPerson: payload.contactPerson,
      phone: "+92 03001234567",
      email: payload.email,
      hub: "",
      address: payload.address,
      ntn: "",
      paymentTerms: payload.paymentTerms,
      openingBalance: 0,
      graceDays: 5,
      notes: "",
      productIds: [String(product._id)],
    });

    await ApiIdempotencyRecord.create({
      businessId: business._id,
      scope: "supplier-create",
      key: "stale-recover",
      requestHash,
      resourceId,
      status: "in_progress",
      leaseToken: "old-lease",
      leaseExpiresAt: new Date(now.getTime() - 60_000),
      startedAt: new Date(now.getTime() - 10 * 60 * 1000),
      expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    });

    const res = await request(app)
      .post("/api/suppliers")
      .set("x-n8n-secret", SECRET)
      .set("Idempotency-Key", "stale-recover")
      .send(payload);

    expect(res.status).toBe(201);
    expect(String(res.body.supplier._id)).toBe(String(resourceId));
    expect(await Supplier.countDocuments({ businessId: business._id })).toBe(1);
  });

  test("concurrent identical n8n create requests do not create duplicates", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id);
    const payload = customerPayload({ email: "concurrent@example.com" });

    const [a, b] = await Promise.all([
      request(app).post("/api/customers").set("x-n8n-secret", SECRET).set("Idempotency-Key", "conc-1").send(payload),
      request(app).post("/api/customers").set("x-n8n-secret", SECRET).set("Idempotency-Key", "conc-1").send(payload),
    ]);

    expect([201, 409].includes(a.status)).toBe(true);
    expect([201, 409].includes(b.status)).toBe(true);
    expect(await Customer.countDocuments({})).toBe(1);
  });
});
