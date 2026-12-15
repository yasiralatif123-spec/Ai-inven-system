const request = require("supertest");
const app = require("../src/app");
const Business = require("../src/models/Business");
const Product = require("../src/models/Product");
const Supplier = require("../src/models/Supplier");
const Customer = require("../src/models/Customer");
const SaleOrder = require("../src/models/SaleOrder");
const Purchase = require("../src/models/Purchase");
const StockMovement = require("../src/models/StockMovement");
const { createBusiness, createUser } = require("./helpers/auth");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");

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
    sku: `SKU-${Math.random().toString(36).slice(2, 8)}`,
    category: "General",
    brand: "Brand",
    purchasePrice: 10,
    wholesalePrice: 20,
    retailPrice: 30,
    openingStock: 5,
    reorderThreshold: 1,
    businessId,
    ...overrides,
  });
}

describe("n8n service auth for /api/products", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;

  beforeAll(async () => {
    await connectTestDB();
  });

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = "test-n8n-secret-value";
    await clearTestDB();
  });

  afterEach(async () => {
    process.env.AUTH_ENFORCEMENT = originalAuth;
    process.env.TENANT_ENFORCEMENT = originalTenant;
    if (originalN8nSecret === undefined) delete process.env.N8N_SECRET_KEY;
    else process.env.N8N_SECRET_KEY = originalN8nSecret;
    await clearTestDB();
  });

  test("allows GET /api/products with valid x-n8n-secret and exactly one active business", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await seedProduct(business._id, { title: "N8N Visible Product" });

    const res = await request(app)
      .get("/api/products")
      .set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.products)).toBe(true);
    expect(res.body.products).toHaveLength(1);
    expect(res.body.products[0].title).toBe("N8N Visible Product");
  });

  test("rejects missing x-n8n-secret with no JWT when auth enforcement is enabled", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await request(app).get("/api/products");

    expect(res.status).toBe(401);
  });

  test("rejects incorrect x-n8n-secret with generic 401 and no secret leakage", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await request(app)
      .get("/api/products")
      .set("x-n8n-secret", "wrong-secret");

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: "Unauthorized" });
    expect(JSON.stringify(res.body)).not.toContain("test-n8n-secret-value");
    expect(JSON.stringify(res.body)).not.toContain("wrong-secret");
  });

  test("rejects when N8N_SECRET_KEY is missing/empty but header is present", async () => {
    await createBusiness({ name: "Biz A", isActive: true });
    process.env.N8N_SECRET_KEY = "";

    const res = await request(app)
      .get("/api/products")
      .set("x-n8n-secret", "some-secret");

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: "Unauthorized" });
  });

  test("fails closed when there is no active business", async () => {
    await createBusiness({ name: "Biz A", isActive: false });

    const res = await request(app)
      .get("/api/products")
      .set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "Service integration is not configured." });
  });

  test("fails closed when there are multiple active businesses", async () => {
    await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a" });
    await createBusiness({ name: "Biz B", isActive: true, slug: "biz-b" });

    const res = await request(app)
      .get("/api/products")
      .set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "Service integration is not configured." });
  });

  test("existing JWT authentication still works for GET /api/products", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-a@example.com", role: "owner" });
    await seedProduct(business._id, { title: "JWT Visible Product" });
    const cookie = await loginAs("owner-a@example.com");

    const res = await request(app)
      .get("/api/products")
      .set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.products).toHaveLength(1);
    expect(res.body.products[0].title).toBe("JWT Visible Product");
  });

  test("does not accept n8n secret on non-opted product endpoints (GET /api/products/:id)", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const product = await seedProduct(business._id, { title: "Hidden by route scope" });

    const res = await request(app)
      .get(`/api/products/${product._id}`)
      .set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(401);
  });

  test("accepts n8n secret on POST /api/products and requires an Idempotency-Key", async () => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await request(app)
      .post("/api/products")
      .set("x-n8n-secret", "test-n8n-secret-value")
      .send({ title: "X", sku: "SKU-X", category: "Cat", brand: "Brand", reorderThreshold: 1 });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Idempotency-Key/i);
  });
});

describe("n8n service auth for Phase 1 GET endpoints", () => {
  const originalAuth = process.env.AUTH_ENFORCEMENT;
  const originalTenant = process.env.TENANT_ENFORCEMENT;
  const originalN8nSecret = process.env.N8N_SECRET_KEY;

  beforeAll(async () => {
    if (require("mongoose").connection.readyState === 0) {
      await connectTestDB();
    }
  });

  beforeEach(async () => {
    process.env.AUTH_ENFORCEMENT = "true";
    process.env.TENANT_ENFORCEMENT = "true";
    process.env.N8N_SECRET_KEY = "test-n8n-secret-value";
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

  async function seedSupplier(businessId, overrides = {}) {
    return Supplier.create({
      supplierCode: `SUP-${Math.random().toString(36).slice(2, 8)}`,
      name: "Supplier A",
      contactPerson: "Contact",
      phone: "03001234567",
      address: "Address",
      paymentTerms: "net-30",
      businessId,
      ...overrides,
    });
  }

  async function seedCustomer(businessId, overrides = {}) {
    return Customer.create({
      ledgerCode: `CUS-${Math.random().toString(36).slice(2, 8)}`,
      name: "Customer A",
      businessName: "Business A",
      phone: "03001234567",
      city: "Lahore",
      address: "Address",
      customerType: "Retailer",
      status: "Active",
      paymentTerms: "cod",
      businessId,
      ...overrides,
    });
  }

  async function seedSaleOrder(businessId, overrides = {}) {
    const orderNumber = overrides.orderNumber || `SO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    return SaleOrder.create({
      orderNumber,
      customer: { name: "Walk-in" },
      status: "Pending Approval",
      paymentStatus: "unpaid",
      items: [
        {
          name: "Item",
          sku: "SKU-1",
          quantity: 1,
          unitPrice: 100,
          lineTotal: 100,
        },
      ],
      financials: { subtotal: 100, total: 100, paid: 0, outstanding: 100 },
      businessId,
      ...overrides,
      orderNumber,
      customer: { name: (overrides.customer && overrides.customer.name) || "Walk-in", ...(overrides.customer || {}) },
      financials: { subtotal: 100, total: 100, paid: 0, outstanding: 100, ...(overrides.financials || {}) },
    });
  }

  async function seedPurchase(businessId, overrides = {}) {
    const purchaseNumber = overrides.purchaseNumber || `PO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const now = new Date();
    const later = new Date(now.getTime() + 86400000);
    return Purchase.create({
      purchaseNumber,
      supplier: { name: "Supplier A", ...(typeof overrides.supplier === "object" ? overrides.supplier : {}) },
      purchaseDate: now,
      expectedDelivery: later,
      status: "Draft",
      items: [
        {
          name: "Item",
          sku: "SKU-1",
          quantity: 1,
          unitPrice: 50,
          lineTotal: 50,
        },
      ],
      financials: { subtotal: 50, total: 50 },
      businessId,
      ...overrides,
      purchaseNumber,
      supplier: typeof overrides.supplier === "object" ? { name: "Supplier A", ...overrides.supplier } : { name: overrides.supplier || "Supplier A" },
      financials: { subtotal: 50, total: 50, ...(overrides.financials || {}) },
    });
  }

  async function seedMovement(businessId, productId, overrides = {}) {
    return StockMovement.create({
      product: productId,
      sku: "SKU-1",
      productTitle: "Product 1",
      type: "adjustment",
      direction: "in",
      quantity: 1,
      previousStock: 0,
      newStock: 1,
      businessId,
      ...overrides,
    });
  }

  const cases = [
    {
      name: "suppliers",
      path: "/api/suppliers",
      bodyKey: "suppliers",
      seed: async (businessId) => seedSupplier(businessId, { name: "N8N Supplier" }),
      expectedField: "name",
      expectedValue: "N8N Supplier",
      write: { method: "post", path: "/api/suppliers", body: { name: "X", contactPerson: "C", phone: "1", address: "A", paymentTerms: "net-30" }, expectStatus: 400 },
    },
    {
      name: "customers",
      path: "/api/customers",
      bodyKey: "customers",
      seed: async (businessId) => seedCustomer(businessId, { name: "N8N Customer" }),
      expectedField: "name",
      expectedValue: "N8N Customer",
      write: { method: "post", path: "/api/customers", body: { name: "X", businessName: "B", phone: "1", city: "Lahore", address: "A", customerType: "Retailer" }, expectStatus: 400 },
    },
    {
      name: "sale orders",
      path: "/api/sale-orders",
      bodyKey: "orders",
      seed: async (businessId) => seedSaleOrder(businessId, { customer: { name: "N8N Sale" } }),
      expectedField: "customer.name",
      expectedValue: "N8N Sale",
      write: { method: "post", path: "/api/sale-orders", body: { customerName: "X", paymentType: "cash", items: [] } },
    },
    {
      name: "purchases",
      path: "/api/purchases",
      bodyKey: "purchases",
      seed: async (businessId) => seedPurchase(businessId, { supplier: { name: "N8N Purchase Supplier" } }),
      expectedField: "supplier.name",
      expectedValue: "N8N Purchase Supplier",
      write: {
        method: "post",
        path: "/api/purchases",
        body: { supplier: "X", items: [] },
        expectStatus: 400,
      },
    },
    {
      name: "inventory movements",
      path: "/api/inventory/movements",
      bodyKey: "movements",
      seed: async (businessId) => {
        const product = await seedProduct(businessId, { title: "Move Product" });
        await seedMovement(businessId, product._id, { productTitle: "N8N Movement" });
      },
      expectedField: "productTitle",
      expectedValue: "N8N Movement",
      write: { method: "delete", path: "/api/inventory/movements/000000000000000000000000", body: undefined },
    },
  ];

  const getByPath = (obj, path) => path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

  test.each(cases)("allows GET $path with valid n8n secret", async ({ path, bodyKey, seed, expectedField, expectedValue }) => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await seed(business._id);

    const res = await request(app).get(path).set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body[bodyKey])).toBe(true);
    expect(res.body[bodyKey]).toHaveLength(1);
    expect(getByPath(res.body[bodyKey][0], expectedField)).toBe(expectedValue);
  });

  test.each(cases)("rejects GET $path with invalid n8n secret", async ({ path }) => {
    await createBusiness({ name: "Biz A", isActive: true });

    const res = await request(app).get(path).set("x-n8n-secret", "wrong-secret");

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: "Unauthorized" });
  });

  test.each(cases)("existing JWT still works for GET $path", async ({ path, bodyKey, seed }) => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-a@example.com", role: "owner" });
    await seed(business._id);
    const cookie = await loginAs("owner-a@example.com");

    const res = await request(app).get(path).set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body[bodyKey])).toBe(true);
    expect(res.body[bodyKey].length).toBeGreaterThanOrEqual(1);
  });

  test.each(cases)("handles write endpoint with only n8n secret for $name", async ({ write }) => {
    await createBusiness({ name: "Biz A", isActive: true });
    let req = request(app)[write.method](write.path).set("x-n8n-secret", "test-n8n-secret-value");
    if (write.body !== undefined) req = req.send(write.body);
    const res = await req;
    expect(res.status).toBe(write.expectStatus || 401);
  });

  test("enforces tenant isolation on n8n GET /api/suppliers (single active business)", async () => {
    const businessA = await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a" });
    await createBusiness({ name: "Biz B", isActive: false, slug: "biz-b" });
    await seedSupplier(businessA._id, { name: "Visible" });

    const res = await request(app).get("/api/suppliers").set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(200);
    expect(res.body.suppliers).toHaveLength(1);
    expect(res.body.suppliers[0].name).toBe("Visible");
  });

  test("fails closed on n8n GET /api/customers when multiple businesses active", async () => {
    await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a2" });
    await createBusiness({ name: "Biz B", isActive: true, slug: "biz-b2" });

    const res = await request(app).get("/api/customers").set("x-n8n-secret", "test-n8n-secret-value");

    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "Service integration is not configured." });
  });
});