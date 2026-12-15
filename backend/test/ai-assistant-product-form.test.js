const express = require("express");
const request = require("supertest");
const { chatWithAssistant } = require("../src/controllers/ai-assistant.controller");
const { validate } = require("../src/middlewares/validate.middleware");
const { aiAssistantChatSchema } = require("../src/validators/ai-assistant.validator");
const { normalizeAssistantResponse, buildPayload } = require("../src/services/ai-assistant.service");

describe("AI assistant product-form UI/submission", () => {
  const originalFetch = global.fetch;
  const originalTestWebhook = process.env.TEST_WEBHOOK;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    process.env.TEST_WEBHOOK = "https://n8n.example.test/webhook/test";
    process.env.NODE_ENV = "test";
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        reply: "Please confirm the product details.",
        toolsUsed: [],
        ui: {
          type: "product_form",
          formId: "form-1",
          brandOptions: [{ id: "65f000000000000000000001", name: "Dalda" }],
          initialValues: {
            title: "Oil",
            priceUnit: "Piece",
            uom: "Carton",
            openingStock: "0",
            catalogStatus: "active",
            ignored: "drop-me",
          },
        },
      }),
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

  function validSubmission() {
    return {
      formId: "form-1",
      type: "product_form",
      values: {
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
        reorderThreshold: "10",
        warehouse: "Karachi",
        rackBay: "A-1",
        expiryDate: "2027-06-30",
        description: "desc",
        openingStock: 0,
        catalogStatus: "active",
      },
    };
  }

  test("passes through sanitized product_form ui and preserves reply/toolsUsed", async () => {
    const app = buildApp();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "create product", history: [] });
    expect(res.status).toBe(200);
    expect(res.body.reply).toBe("Please confirm the product details.");
    expect(res.body.toolsUsed).toEqual([]);
    expect(res.body.ui).toEqual({
      type: "product_form",
      formId: "form-1",
      brandOptions: [{ id: "65f000000000000000000001", name: "Dalda" }],
      initialValues: {
        title: "Oil",
        priceUnit: "Piece",
        uom: "Carton",
        openingStock: "0",
        catalogStatus: "active",
      },
    });
    expect(res.body.ui.initialValues.ignored).toBeUndefined();
  });

  test("forwards submission to webhook payload (no canonical keys, original prices)", async () => {
    const app = buildApp();
    const submission = validSubmission();
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit", history: [], submission });
    expect(res.status).toBe(200);
    const payload = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(payload.submission.formId).toBe("form-1");
    expect(payload.submission.values.priceUnit).toBe("Piece");
    expect(payload.submission.values.purchasePrice).toBe("100");
    expect(payload.submission.values.openingStock).toBe(0);
    expect(payload.submission.values.catalogStatus).toBe("active");
    expect(payload.submission.values.canonicalPurchasePrice).toBeUndefined();
    expect(payload.submission.values.canonicalPrices).toBeUndefined();
  });

  test("rejects submission containing canonical price fields", async () => {
    const app = buildApp();
    const submission = validSubmission();
    submission.values.canonicalPurchasePrice = 10;
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit", history: [], submission });
    expect(res.status).toBe(400);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("rejects submission when openingStock is missing, string, or negative", async () => {
    const app = buildApp();
    for (const bad of [undefined, "", "0", -1, 1.2]) {
      const submission = validSubmission();
      if (bad === undefined) delete submission.values.openingStock;
      else submission.values.openingStock = bad;
      const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit", history: [], submission });
      expect(res.status).toBe(400);
    }
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("rejects submission with identity/system fields", async () => {
    const app = buildApp();
    const submission = validSubmission();
    submission.values.businessId = "other";
    const res = await request(app).post("/api/ai-assistant/chat").send({ message: "submit", history: [], submission });
    expect(res.status).toBe(400);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("legacy response without ui remains valid", () => {
    const result = normalizeAssistantResponse({ reply: "hello", toolsUsed: [] });
    expect(result).toEqual({ reply: "hello", toolsUsed: [] });
    expect(result.ui).toBeUndefined();
  });

  test("buildPayload includes sanitized submission and server context only", () => {
    const payload = buildPayload({
      message: "hi",
      history: [],
      submission: validSubmission(),
      auth: { id: "u1", businessId: "b1" },
      user: { id: "ignored" },
    });
    expect(payload.context).toEqual({ userId: "u1", businessId: "b1", source: "stockflow-web" });
    expect(payload.submission.values.brandId).toBe("65f000000000000000000001");
    expect(payload.submission.values.businessId).toBeUndefined();
  });
});
