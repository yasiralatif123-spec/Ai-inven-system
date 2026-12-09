const express = require("express");
const request = require("supertest");
const { chatWithAssistant } = require("../src/controllers/ai-assistant.controller");
const { validate } = require("../src/middlewares/validate.middleware");
const { aiAssistantChatSchema } = require("../src/validators/ai-assistant.validator");
const { normalizeAssistantResponse, buildPayload } = require("../src/services/ai-assistant.service");

describe("AI assistant supplier/customer form UI/submission", () => {
  const originalFetch = global.fetch;
  const originalTestWebhook = process.env.TEST_WEBHOOK;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    process.env.TEST_WEBHOOK = "https://n8n.example.test/webhook/test";
    process.env.NODE_ENV = "test";
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ reply: "ok", toolsUsed: [] }),
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
    if (originalTestWebhook === undefined) delete process.env.TEST_WEBHOOK;
    else process.env.TEST_WEBHOOK = originalTestWebhook;
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalNodeEnv;
    jest.restoreAllMocks();
  });

  function buildApp(auth = { id: "user-1", businessId: "biz-1" }) {
    const app = express();
    app.use(express.json());
    app.post("/api/ai-assistant/chat", (req, _res, next) => {
      req.auth = auth;
      req.user = auth;
      next();
    }, validate(aiAssistantChatSchema), chatWithAssistant);
    app.use((err, _req, res, _next) => {
      res.status(err.statusCode || 500).json({ message: err.message || "Internal Server Error", errors: err.errors });
    });
    return app;
  }

  function validSupplierSubmission() {
    return {
      formId: "sup-form-1",
      type: "supplier_form",
      values: {
        name: "Ali Traders",
        contactPerson: "Ali",
        phone: "03001234567",
        email: "ali@example.com",
        address: "Warehouse 1",
        productIds: ["65f000000000000000000001"],
        paymentTerms: "net-15",
        openingBalance: 0,
        hub: "karachi",
        ntn: "123",
        graceDays: 5,
        notes: "note",
      },
    };
  }

  function validCustomerSubmission() {
    return {
      formId: "cus-form-1",
      type: "customer_form",
      values: {
        name: "Ahmed Khan",
        businessName: "Khan Store",
        phone: "03001234567",
        address: "Main Road",
        city: "Karachi",
        customerType: "Retailer",
        paymentTerms: "cod",
        email: "a@b.com",
        openingBalance: 0,
        creditLimit: 5000,
      },
    };
  }

  test("passes through sanitized supplier_form ui", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        reply: "Supplier preview",
        toolsUsed: [],
        ui: {
          type: "supplier_form",
          formId: "sup-form-1",
          productOptions: [{ id: "65f000000000000000000001", name: "Dalda Oil", sku: "OIL-1" }],
          initialValues: { name: "Ali Traders", productNames: ["Dalda Oil"], openingBalance: 0, ignored: "x" },
        },
      }),
    });
    const app = buildApp();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "create supplier", history: [] });
    expect(res.status).toBe(200);
    expect(res.body.ui.type).toBe("supplier_form");
    expect(res.body.ui.productOptions[0]).toEqual({ id: "65f000000000000000000001", name: "Dalda Oil", sku: "OIL-1" });
    expect(res.body.ui.initialValues.ignored).toBeUndefined();
    expect(res.body.ui.initialValues.productNames).toEqual(["Dalda Oil"]);
  });

  test("passes through sanitized customer_form ui", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        reply: "Customer preview",
        toolsUsed: [],
        ui: {
          type: "customer_form",
          formId: "cus-form-1",
          initialValues: { name: "Ahmed", city: "Tando Allahyar", customerType: "Retailer", paymentTerms: "30days", ignored: "x" },
        },
      }),
    });
    const app = buildApp();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "create customer", history: [] });
    expect(res.status).toBe(200);
    expect(res.body.ui.type).toBe("customer_form");
    expect(res.body.ui.initialValues.city).toBe("Tando Allahyar");
    expect(res.body.ui.initialValues.ignored).toBeUndefined();
  });

  test("forwards supplier submission and preserves verified productIds", async () => {
    const app = buildApp();
    const submission = validSupplierSubmission();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit supplier", history: [], submission });
    expect(res.status).toBe(200);
    const payload = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(payload.submission.type).toBe("supplier_form");
    expect(payload.submission.values.productIds).toEqual(["65f000000000000000000001"]);
    expect(payload.submission.values.openingBalance).toBe(0);
    expect(payload.submission.values.businessId).toBeUndefined();
  });

  test("forwards customer submission with explicit selections and numeric openingBalance", async () => {
    const app = buildApp();
    const submission = validCustomerSubmission();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit customer", history: [], submission });
    expect(res.status).toBe(200);
    const payload = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(payload.submission.type).toBe("customer_form");
    expect(payload.submission.values.customerType).toBe("Retailer");
    expect(payload.submission.values.paymentTerms).toBe("cod");
    expect(payload.submission.values.openingBalance).toBe(0);
  });

  test("rejects supplier submission with empty productIds or invalid terms", async () => {
    const app = buildApp();
    for (const bad of [
      { ...validSupplierSubmission(), values: { ...validSupplierSubmission().values, productIds: [] } },
      { ...validSupplierSubmission(), values: { ...validSupplierSubmission().values, paymentTerms: "monthly" } },
      { ...validSupplierSubmission(), values: { ...validSupplierSubmission().values, productIds: ["not-an-id"] } },
    ]) {
      const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit supplier", history: [], submission: bad });
      expect(res.status).toBe(400);
    }
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("rejects customer submission missing type/paymentTerms or with invalid enums/identity fields", async () => {
    const app = buildApp();
    const missingType = validCustomerSubmission();
    delete missingType.values.customerType;
    const missingTerms = validCustomerSubmission();
    delete missingTerms.values.paymentTerms;
    const badCity = { ...validCustomerSubmission(), values: { ...validCustomerSubmission().values, city: "Islamabad" } };
    const identity = { ...validCustomerSubmission(), values: { ...validCustomerSubmission().values, businessId: "other" } };
    for (const submission of [missingType, missingTerms, badCity, identity]) {
      const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit customer", history: [], submission });
      expect(res.status).toBe(400);
    }
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("buildPayload and normalizer keep legacy product behavior intact", () => {
    const payload = buildPayload({
      message: "hi",
      history: [],
      submission: validSupplierSubmission(),
      auth: { id: "u1", businessId: "b1" },
      user: { id: "ignored" },
    });
    expect(payload.context).toEqual({ userId: "u1", businessId: "b1", source: "stockflow-web" });
    expect(payload.submission.values.productIds).toEqual(["65f000000000000000000001"]);

    const normalized = normalizeAssistantResponse({ reply: "hello", toolsUsed: [], ui: { type: "customer_form", formId: "f1", initialValues: { customerType: "Other", paymentTerms: "45days" } } });
    expect(normalized.ui).toEqual({ type: "customer_form", formId: "f1", initialValues: { customerType: "Other", paymentTerms: "45days" } });
  });

  test("product_form reorderThreshold accepts integer strings and rejects invalid strings", async () => {
    const app = buildApp();
    const base = {
      title: "Cooking Oil 5L",
      sku: "OIL-5L",
      barcode: "1234567890123",
      category: "Cooking Oil & Ghee",
      brand: "Dalda",
      brandId: "65f000000000000000000001",
      priceUnit: "Piece",
      purchasePrice: "100",
      wholesalePrice: "120",
      retailPrice: "150",
      uom: "Carton",
      warehouse: "Karachi",
      rackBay: "A-1",
      expiryDate: "2027-06-30",
      openingStock: 0,
      catalogStatus: "active",
    };

    const ok = await request(app).post("/api/ai-assistant/chat").send({
      message: "submit",
      history: [],
      submission: { formId: "form-1", type: "product_form", values: { ...base, reorderThreshold: "10" } },
    });
    expect(ok.status).toBe(200);
    expect(global.fetch).toHaveBeenCalledTimes(1);

    for (const bad of ["abc", "1.5", "-1", ""]) {
      global.fetch.mockClear();
      const res = await request(app).post("/api/ai-assistant/chat").send({
        message: "submit",
        history: [],
        submission: { formId: "form-1", type: "product_form", values: { ...base, reorderThreshold: bad } },
      });
      expect(res.status).toBe(400);
      expect(global.fetch).not.toHaveBeenCalled();
    }
  });
});
