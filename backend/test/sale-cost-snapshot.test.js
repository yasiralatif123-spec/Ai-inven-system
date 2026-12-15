const request = require("supertest");
const app = require("../src/app");
const Product = require("../src/models/Product");
const SaleOrder = require("../src/models/SaleOrder");
const { connectTestDB, clearTestDB, disconnectTestDB } = require("./helpers/test-db");
const { seedCustomer } = require("./helpers/customers");

let defaultCustomer = null;

function randomSku(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
}

async function createProduct(overrides = {}) {
  return Product.create({
    title: "Costed Widget",
    sku: randomSku("COST"),
    category: "Test",
    brand: "Test Brand",
    reorderThreshold: 5,
    priceUnit: "Piece",
    uom: "Piece",
    purchasePrice: 10,
    wholesalePrice: 20,
    retailPrice: 30,
    openingStock: 200,
    ...overrides,
  });
}

function salePayload(product, itemOverrides = {}, orderOverrides = {}) {
  return {
    customerId: String(defaultCustomer._id),
    customer: defaultCustomer.name,
    phone: defaultCustomer.phone,
    paymentStatus: "unpaid",
    paymentMethod: "Cash",
    status: "Pending Approval",
    items: [
      {
        name: product.title,
        sku: product.sku,
        productId: String(product._id),
        quantity: 1,
        unitLabel: "Piece",
        unitPrice: 999,
        ...itemOverrides,
      },
    ],
    discount: 0,
    freight: 0,
    ...orderOverrides,
  };
}

describe("sale historical cost snapshot", () => {
  beforeAll(async () => {
    await connectTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
  });

  beforeEach(async () => {
    defaultCustomer = await seedCustomer();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  test("snapshots product purchasePrice per Piece on sale creation", async () => {
    const product = await createProduct({ purchasePrice: 200, wholesalePrice: 400 });
    const res = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 1, unitLabel: "Piece" }));

    expect(res.status).toBe(201);
    const [item] = res.body.order.items;
    expect(item.costBasis).toBe(200);
    expect(item.costTotal).toBe(200);
    expect(item.costSource).toBe("product_purchase_price");
    expect(item.costCapturedAt).toBeTruthy();
    expect(res.body.order.financials).toMatchObject({
      subtotal: 400,
      discount: 0,
      freight: 0,
      total: 400,
      cost: 200,
      profit: 200,
      profitStatus: "complete",
    });
  });

  test("future product cost changes do not alter historical sale profit", async () => {
    const product = await createProduct({ purchasePrice: 200, wholesalePrice: 400, openingStock: 100 });
    const first = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 1, unitLabel: "Piece" }));
    expect(first.status).toBe(201);

    await Product.updateOne({ _id: product._id }, { $set: { purchasePrice: 300 } });

    const second = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 1, unitLabel: "Piece" }));
    expect(second.status).toBe(201);

    const firstSaved = await SaleOrder.findById(first.body.order._id).lean();
    const secondSaved = await SaleOrder.findById(second.body.order._id).lean();

    expect(firstSaved.items[0].costBasis).toBe(200);
    expect(firstSaved.items[0].costTotal).toBe(200);
    expect(firstSaved.financials.cost).toBe(200);
    expect(firstSaved.financials.profit).toBe(200);
    expect(firstSaved.financials.profitStatus).toBe("complete");

    expect(secondSaved.items[0].costBasis).toBe(300);
    expect(secondSaved.items[0].costTotal).toBe(300);
    expect(secondSaved.financials.cost).toBe(300);
    expect(secondSaved.financials.profit).toBe(100);
    expect(secondSaved.financials.profitStatus).toBe("complete");
  });

  test("preserves cost snapshot on same product+unit edit; quantity change recalculates costTotal", async () => {
    const product = await createProduct({ purchasePrice: 200, wholesalePrice: 400, openingStock: 100 });
    const created = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 1, unitLabel: "Piece" }));
    expect(created.status).toBe(201);

    await Product.updateOne({ _id: product._id }, { $set: { purchasePrice: 999 } });

    const updated = await request(app)
      .put(`/api/sale-orders/${created.body.order._id}`)
      .send(salePayload(product, { quantity: 3, unitLabel: "Piece" }));
    expect(updated.status).toBe(200);

    const item = updated.body.order.items[0];
    expect(item.costBasis).toBe(200);
    expect(item.costTotal).toBe(600);
    expect(item.costSource).toBe("product_purchase_price");
    expect(updated.body.order.financials.cost).toBe(600);
    expect(updated.body.order.financials.profit).toBe(600); // 3*400 - 600
  });

  test("changing product or unit resolves applicable current product cost", async () => {
    const productA = await createProduct({ purchasePrice: 200, wholesalePrice: 400, openingStock: 100 });
    const productB = await createProduct({ purchasePrice: 50, wholesalePrice: 90, openingStock: 100 });

    const created = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(productA, { quantity: 1, unitLabel: "Piece" }));
    expect(created.status).toBe(201);

    const changedProduct = await request(app)
      .put(`/api/sale-orders/${created.body.order._id}`)
      .send(salePayload(productB, { quantity: 1, unitLabel: "Piece" }));
    expect(changedProduct.status).toBe(200);
    expect(changedProduct.body.order.items[0]).toMatchObject({
      costBasis: 50,
      costTotal: 50,
      costSource: "product_purchase_price",
    });

    const changedUnit = await request(app)
      .put(`/api/sale-orders/${created.body.order._id}`)
      .send(salePayload(productB, { quantity: 1, unitLabel: "Box" }));
    expect(changedUnit.status).toBe(200);
    expect(changedUnit.body.order.items[0]).toMatchObject({
      unitLabel: "Box",
      baseQuantity: 12,
      costBasis: 50,
      costTotal: 600,
      costSource: "product_purchase_price",
    });
  });

  test("missing, zero, or invalid product cost remains unknown and incomplete", async () => {
    const missing = await createProduct({ purchasePrice: 0, wholesalePrice: 100, openingStock: 50 });
    const resMissing = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(missing, { quantity: 2, unitLabel: "Piece" }));
    expect(resMissing.status).toBe(201);
    expect(resMissing.body.order.items[0]).toMatchObject({
      costBasis: null,
      costTotal: null,
      costSource: "unknown",
    });
    expect(resMissing.body.order.financials.cost).toBeNull();
    expect(resMissing.body.order.financials.profit).toBeNull();
    expect(resMissing.body.order.financials.profitStatus).toBe("incomplete");

    const invalid = await createProduct({ purchasePrice: 10, wholesalePrice: 100, openingStock: 50 });
    await Product.collection.updateOne(
      { _id: invalid._id },
      { $set: { purchasePrice: "bad" } }
    );
    const resInvalid = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(invalid, { quantity: 1, unitLabel: "Piece" }));
    expect(resInvalid.status).toBe(201);
    expect(resInvalid.body.order.items[0].costSource).toBe("unknown");
    expect(resInvalid.body.order.financials.profitStatus).toBe("incomplete");
  });

  test("discount reduces profit and freight remains excluded", async () => {
    const product = await createProduct({ purchasePrice: 200, wholesalePrice: 400, openingStock: 100 });
    const res = await request(app)
      .post("/api/sale-orders")
      .send(
        salePayload(product, { quantity: 5, unitLabel: "Piece" }, { discount: 100, freight: 50 })
      );

    expect(res.status).toBe(201);
    expect(res.body.order.financials).toMatchObject({
      subtotal: 2000,
      discount: 100,
      freight: 50,
      total: 1950,
      cost: 1000,
      profit: 900,
      profitStatus: "complete",
    });
  });

  test("legacy manual lines without a product remain unknown and incomplete", async () => {
    const legacyManual = await SaleOrder.create({
      orderNumber: "SO-LEGACY-MANUAL-1",
      customer: { customerId: defaultCustomer._id, name: defaultCustomer.name, phone: "", location: "" },
      paymentStatus: "unpaid",
      paymentLabel: "Unpaid",
      paymentMethod: "Cash",
      payments: [],
      status: "Pending Approval",
      createdBy: "System",
      bay: "Counter",
      items: [
        {
          name: "Custom Service",
          sku: "",
          productId: null,
          quantity: 2,
          baseQuantity: 2,
          unitLabel: "Piece",
          priceBasis: "manual",
          basePrice: 100,
          unitPrice: 100,
          available: 0,
          stockDeducted: false,
          lineTotal: 200,
        },
      ],
      skuCount: 1,
      unitCount: 2,
      amount: 200,
      financials: {
        subtotal: 200,
        discount: 0,
        freight: 0,
        total: 200,
        paid: 0,
        outstanding: 200,
        dueDate: "",
      },
    });

    const res = await request(app).get(`/api/sale-orders/${legacyManual._id}`);
    expect(res.status).toBe(200);
    expect(res.body.order.items[0]).toMatchObject({
      priceBasis: "manual",
      costBasis: null,
      costTotal: null,
      costSource: "unknown",
    });
    expect(res.body.order.financials.cost).toBeNull();
    expect(res.body.order.financials.profit).toBeNull();
    expect(res.body.order.financials.profitStatus).toBe("incomplete");
  });

  test("respects UOM conversion for cost snapshots", async () => {
    const product = await createProduct({ purchasePrice: 10, wholesalePrice: 20, openingStock: 500 });
    const carton = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 1, unitLabel: "Carton" }));
    expect(carton.status).toBe(201);
    expect(carton.body.order.items[0]).toMatchObject({
      baseQuantity: 24,
      costBasis: 10,
      costTotal: 240,
      lineTotal: 480,
    });
    expect(carton.body.order.financials.profit).toBe(240);

    const box = await request(app)
      .post("/api/sale-orders")
      .send(salePayload(product, { quantity: 2, unitLabel: "Box" }));
    expect(box.status).toBe(201);
    expect(box.body.order.items[0]).toMatchObject({
      baseQuantity: 24,
      costBasis: 10,
      costTotal: 240,
      lineTotal: 480,
    });
  });

  test("legacy sales without cost fields remain unknown and are not backfilled by reads", async () => {
    const product = await createProduct({ purchasePrice: 10, wholesalePrice: 20, openingStock: 50 });
    const legacy = await SaleOrder.create({
      orderNumber: "SO-LEGACY-1",
      customer: { customerId: defaultCustomer._id, name: defaultCustomer.name, phone: "", location: "" },
      paymentStatus: "unpaid",
      paymentLabel: "Unpaid",
      paymentMethod: "Cash",
      payments: [],
      status: "Pending Approval",
      createdBy: "System",
      bay: "Counter",
      items: [
        {
          name: product.title,
          sku: product.sku,
          productId: product._id,
          quantity: 1,
          baseQuantity: 1,
          unitLabel: "Piece",
          priceBasis: "catalog",
          basePrice: 20,
          unitPrice: 20,
          available: 50,
          stockDeducted: false,
          lineTotal: 20,
        },
      ],
      skuCount: 1,
      unitCount: 1,
      amount: 20,
      financials: {
        subtotal: 20,
        discount: 0,
        freight: 0,
        total: 20,
        paid: 0,
        outstanding: 20,
        dueDate: "",
      },
    });

    const fetched = await request(app).get(`/api/sale-orders/${legacy._id}`);
    expect(fetched.status).toBe(200);
    expect(fetched.body.order.items[0].costBasis).toBeNull();
    expect(fetched.body.order.items[0].costTotal).toBeNull();
    expect(fetched.body.order.items[0].costSource).toBe("unknown");
    // Legacy financials must not be fabricated by reads.
    expect(fetched.body.order.financials.cost).toBeNull();
    expect(fetched.body.order.financials.profit).toBeNull();
    expect(fetched.body.order.financials.profitStatus).toBe("incomplete");
  });
});
