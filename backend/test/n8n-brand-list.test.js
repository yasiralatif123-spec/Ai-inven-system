const request = require("supertest");
const app = require("../src/app");
const Brand = require("../src/models/Brand");
const Business = require("../src/models/Business");
const { createBusiness, createUser } = require("./helpers/auth");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");

const SECRET = "test-n8n-secret-value";

function cookieHeader(response) {
  const cookies = response.headers["set-cookie"] || [];
  return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
}

async function loginAs(email, password = "Password123!") {
  const response = await request(app).post("/api/auth/login").send({ email, password });
  expect(response.status).toBe(200);
  return cookieHeader(response);
}

async function seedBrand(businessId, overrides = {}) {
  return Brand.create({
    name: "Seed Brand",
    normalizedName: "seed brand",
    description: "",
    isActive: true,
    businessId,
    ...overrides,
  });
}

describe("n8n brand listing (read-only)", () => {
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

  test("valid x-n8n-secret returns only the resolved active business's brands with real IDs and names", async () => {
    const businessA = await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a" });
    const brand = await seedBrand(businessA._id, { name: "Acme Oil", normalizedName: "acme oil" });

    const res = await request(app)
      .get("/api/brands")
      .set("x-n8n-secret", SECRET);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.brands)).toBe(true);
    expect(res.body.brands).toHaveLength(1);
    expect(res.body.brands[0]._id).toBe(String(brand._id));
    expect(res.body.brands[0].name).toBe("Acme Oil");
    expect(String(res.body.brands[0].businessId)).toBe(String(businessA._id));
  });

  test("active=true excludes inactive brands", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await seedBrand(business._id, { name: "Active Brand", normalizedName: "active brand", isActive: true });
    await seedBrand(business._id, { name: "Inactive Brand", normalizedName: "inactive brand", isActive: false });

    const res = await request(app)
      .get("/api/brands?active=true")
      .set("x-n8n-secret", SECRET);

    expect(res.status).toBe(200);
    expect(res.body.brands).toHaveLength(1);
    expect(res.body.brands[0].name).toBe("Active Brand");
    expect(res.body.brands[0].isActive).toBe(true);
  });

  test("missing or invalid secret returns 401", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await seedBrand(business._id, { name: "X", normalizedName: "x" });

    const missing = await request(app).get("/api/brands");
    expect(missing.status).toBe(401);

    const invalid = await request(app).get("/api/brands").set("x-n8n-secret", "wrong-secret");
    expect(invalid.status).toBe(401);
    expect(invalid.body).toEqual({ message: "Unauthorized" });
    expect(JSON.stringify(invalid.body)).not.toContain(SECRET);
  });

  test("zero or multiple active businesses returns 503", async () => {
    await createBusiness({ name: "Inactive", isActive: false, slug: "inactive" });
    const zero = await request(app).get("/api/brands").set("x-n8n-secret", SECRET);
    expect(zero.status).toBe(503);
    expect(zero.body).toEqual({ message: "Service integration is not configured." });

    await clearTestDB();
    await createBusiness({ name: "Biz A", isActive: true, slug: "biz-a" });
    await createBusiness({ name: "Biz B", isActive: true, slug: "biz-b" });
    const many = await request(app).get("/api/brands").set("x-n8n-secret", SECRET);
    expect(many.status).toBe(503);
    expect(many.body).toEqual({ message: "Service integration is not configured." });
  });

  test("normal JWT brand listing continues to work", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    await createUser({ business, email: "owner-a@example.com", role: "owner" });
    await seedBrand(business._id, { name: "JWT Brand", normalizedName: "jwt brand" });
    const cookie = await loginAs("owner-a@example.com");

    const res = await request(app).get("/api/brands").set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body.brands).toHaveLength(1);
    expect(res.body.brands[0].name).toBe("JWT Brand");
  });

  test("n8n secret cannot authorize brand write or individual-brand routes", async () => {
    const business = await createBusiness({ name: "Biz A", isActive: true });
    const brand = await seedBrand(business._id, { name: "Protected", normalizedName: "protected" });

    const post = await request(app)
      .post("/api/brands")
      .set("x-n8n-secret", SECRET)
      .send({ name: "Should Not Create" });
    expect(post.status).toBe(401);

    const put = await request(app)
      .put(`/api/brands/${brand._id}`)
      .set("x-n8n-secret", SECRET)
      .send({ name: "Should Not Update" });
    expect(put.status).toBe(401);

    const patch = await request(app)
      .patch(`/api/brands/${brand._id}/status`)
      .set("x-n8n-secret", SECRET)
      .send({ isActive: false });
    expect(patch.status).toBe(401);

    const getById = await request(app)
      .get(`/api/brands/${brand._id}`)
      .set("x-n8n-secret", SECRET);
    expect(getById.status).toBe(401);

    // Confirm nothing was created/changed.
    const brands = await Brand.find({ businessId: business._id }).lean();
    expect(brands).toHaveLength(1);
    expect(brands[0].name).toBe("Protected");
    expect(brands[0].isActive).toBe(true);
  });

  test("cross-business isolation is preserved and request businessId cannot override resolved business", async () => {
    const activeBusiness = await createBusiness({ name: "Active Biz", isActive: true, slug: "active-biz" });
    const otherBusiness = await createBusiness({ name: "Other Biz", isActive: false, slug: "other-biz" });
    await seedBrand(activeBusiness._id, { name: "Active Brand", normalizedName: "active brand" });
    await seedBrand(otherBusiness._id, { name: "Other Brand", normalizedName: "other brand" });

    const res = await request(app)
      .get(`/api/brands?active=true&businessId=${String(otherBusiness._id)}`)
      .set("x-n8n-secret", SECRET);

    expect(res.status).toBe(200);
    expect(res.body.brands).toHaveLength(1);
    expect(res.body.brands[0].name).toBe("Active Brand");
    expect(String(res.body.brands[0].businessId)).toBe(String(activeBusiness._id));
  });
});
