const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");

const Product = require("../src/models/Product");
const Customer = require("../src/models/Customer");
const Supplier = require("../src/models/Supplier");
const SaleOrder = require("../src/models/SaleOrder");
const Purchase = require("../src/models/Purchase");

const { createBusiness, createUser } = require("./helpers/auth");
const {
  connectTestDB,
  clearTestDB,
  disconnectTestDB,
} = require("./helpers/test-db");

const { buildInventoryAlerts } = require("../src/utils/inventory-alerts");
const { buildCustomerAlerts } = require("../src/utils/customer-alerts");
const { buildSupplierAlerts } = require("../src/utils/supplier-alerts");
const { buildSaleAlerts } = require("../src/utils/sale-alerts");
const { buildPurchaseAlerts } = require("../src/utils/purchase-alerts");
const { evaluateCustomerCreditLimit } = require("../src/utils/credit-limit-alerts");
const { receivedBaseQuantityOf } = require("../src/utils/purchase-receiving");
const { DAY_MS, utcDayBounds } = require("../src/utils/alert-catalog");
const {
  ALERT_DEFINITIONS,
  CATEGORIES,
  SEVERITIES,
} = require("../src/utils/alert-catalog");

const NOW = new Date("2026-11-29T12:00:00.000Z");
const { todayUtc, warningEndUtc } = utcDayBounds(NOW);

let sequence = 0;
function nextSuffix() {
  sequence += 1;
  return `${Date.now()}-${sequence}`;
}

function makeProduct(overrides = {}) {
  const suffix = nextSuffix();
  return Product.create({
    title: `Product ${suffix}`,
    sku: `SKU-${suffix}`,
    category: "Category",
    brand: "Brand",
    openingStock: 10,
    reorderThreshold: 10,
    ...overrides,
  });
}

function makeCustomer(overrides = {}) {
  const suffix = nextSuffix();
  return Customer.create({
    ledgerCode: `LC-${suffix}`,
    name: `Customer ${suffix}`,
    businessName: `Business ${suffix}`,
    phone: "+92 3001234567",
    city: "Lahore",
    address: "Test address",
    customerType: "Wholesale",
    status: "Active",
    route: "unassigned",
    paymentTerms: "cod",
    gracePeriod: "none",
    openingBalance: 0,
    creditLimit: 0,
    ...overrides,
  });
}

function makeSupplier(overrides = {}) {
  const suffix = nextSuffix();
  return Supplier.create({
    supplierCode: `SC-${suffix}`,
    name: `Supplier ${suffix}`,
    contactPerson: "Contact",
    phone: "+92 3001234567",
    address: "Test address",
    paymentTerms: "net-30",
    openingBalance: 0,
    ...overrides,
  });
}

function makeSale({ financials = {}, ...overrides } = {}) {
  const suffix = nextSuffix();
  return SaleOrder.create({
    orderNumber: `SO-${suffix}`,
    customer: { name: "Walk-in", phone: "" },
    paymentStatus: "unpaid",
    status: "Pending Approval",
    items: [],
    skuCount: 0,
    unitCount: 0,
    amount: 0,
    financials: {
      subtotal: 0,
      discount: 0,
      freight: 0,
      total: 0,
      paid: 0,
      outstanding: 0,
      dueDate: "",
      ...financials,
    },
    ...overrides,
  });
}

function makePurchase({ items, financials = {}, ...overrides } = {}) {
  const suffix = nextSuffix();
  const defaultItems = [
    {
      name: "Item",
      quantity: 10,
      baseQuantity: 10,
      receivedQuantity: 0,
      receivedBaseQuantity: 0,
      unit: "Piece",
      unitPrice: 10,
      lineTotal: 100,
    },
  ];

  return Purchase.create({
    purchaseNumber: `PO-${suffix}`,
    supplier: { name: "Supplier" },
    purchaseDate: NOW,
    expectedDelivery: NOW,
    status: "Ordered",
    items: items || defaultItems,
    financials: {
      subtotal: 100,
      discount: 0,
      freight: 0,
      total: 100,
      ...financials,
    },
    paidAmount: 0,
    ...overrides,
  });
}

function typesFor(alerts, category) {
  return alerts
    .filter((alert) => alert.category === category)
    .map((alert) => alert.type)
    .sort();
}

function hasAlert(alerts, category, type, entityId = null) {
  return alerts.some(
    (alert) =>
      alert.category === category &&
      alert.type === type &&
      (entityId === null || alert.entityId === String(entityId))
  );
}

function cookieHeader(response) {
  const cookies = response.headers["set-cookie"] || [];
  return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
}

describe("Phase 6B alert engine", () => {
  beforeAll(async () => {
    await connectTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  describe("inventory alerts", () => {
    test("stock thresholds use authoritative openingStock with a single alert per product", async () => {
      const out = await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      const negative = await makeProduct({ openingStock: -4, reorderThreshold: 10 });
      const critical = await makeProduct({ openingStock: 1, reorderThreshold: 10 });
      const half = await makeProduct({ openingStock: 5, reorderThreshold: 10 });
      const atThreshold = await makeProduct({ openingStock: 10, reorderThreshold: 10 });
      const above = await makeProduct({ openingStock: 11, reorderThreshold: 10 });
      const noThreshold = await makeProduct({ openingStock: 6, reorderThreshold: 0 });

      const alerts = await buildInventoryAlerts({ now: NOW });
      const stockAlerts = alerts.filter((alert) =>
        ["out-of-stock", "critical-stock", "low-stock"].includes(alert.type)
      );
      const byEntity = new Map(
        stockAlerts.map((alert) => [alert.entityId, alert.type])
      );

      expect(byEntity.get(String(out._id))).toBe("out-of-stock");
      expect(byEntity.get(String(negative._id))).toBe("out-of-stock");
      expect(byEntity.get(String(critical._id))).toBe("critical-stock");
      expect(byEntity.get(String(half._id))).toBe("low-stock");
      expect(byEntity.get(String(atThreshold._id))).toBe("low-stock");
      expect(byEntity.has(String(above._id))).toBe(false);
      expect(byEntity.has(String(noThreshold._id))).toBe(false);
      expect(stockAlerts).toHaveLength(5);
      expect(new Set(stockAlerts.map((alert) => alert.entityId)).size).toBe(5);
    });

    test("inventory alerts expose the saved product title and unit", async () => {
      const product = await makeProduct({
        title: "Product A",
        openingStock: 0,
        reorderThreshold: 10,
        uom: "Box",
      });

      const alerts = await buildInventoryAlerts({ now: NOW });
      const alert = alerts.find(
        (candidate) =>
          candidate.category === "inventory" &&
          candidate.type === "out-of-stock" &&
          candidate.entityId === String(product._id)
      );

      expect(alert).toBeTruthy();
      expect(alert.entityName).toBe("Product A");
      expect(alert.entityName).not.toBe(String(product._id));
      expect(alert.metadata.unit).toBe("Box");
    });

    test("expiry window is 30 days, Expired wins, and stock/expiry are independent", async () => {
      const expired = await makeProduct({
        openingStock: 20,
        reorderThreshold: 0,
        expiryDate: new Date(todayUtc - DAY_MS),
      });
      const startsToday = await makeProduct({
        openingStock: 20,
        reorderThreshold: 0,
        expiryDate: new Date(todayUtc),
      });
      const endsWindow = await makeProduct({
        openingStock: 20,
        reorderThreshold: 0,
        expiryDate: new Date(warningEndUtc),
      });
      const beyond = await makeProduct({
        openingStock: 20,
        reorderThreshold: 0,
        expiryDate: new Date(warningEndUtc + DAY_MS),
      });
      const missing = await makeProduct({
        openingStock: 20,
        reorderThreshold: 0,
      });
      const outOfStockExpired = await makeProduct({
        openingStock: 0,
        reorderThreshold: 10,
        expiryDate: new Date(todayUtc - DAY_MS),
      });

      const alerts = await buildInventoryAlerts({ now: NOW });

      expect(hasAlert(alerts, "inventory", "expired", expired._id)).toBe(true);
      expect(hasAlert(alerts, "inventory", "expiring-soon", startsToday._id)).toBe(true);
      expect(hasAlert(alerts, "inventory", "expiring-soon", endsWindow._id)).toBe(true);
      expect(hasAlert(alerts, "inventory", "expired", beyond._id)).toBe(false);
      expect(hasAlert(alerts, "inventory", "expiring-soon", beyond._id)).toBe(false);
      expect(
        alerts.filter(
          (alert) =>
            ["expired", "expiring-soon"].includes(alert.type) &&
            alert.entityId === String(missing._id)
        )
      ).toHaveLength(0);
      expect(
        alerts.filter(
          (alert) =>
            ["expired", "expiring-soon"].includes(alert.type) &&
            alert.entityId === String(expired._id)
        )
      ).toHaveLength(1);
      expect(hasAlert(alerts, "inventory", "out-of-stock", outOfStockExpired._id)).toBe(true);
      expect(hasAlert(alerts, "inventory", "expired", outOfStockExpired._id)).toBe(true);
      expect(
        alerts.find((alert) => alert.type === "expired").title
      ).toMatch(/product-level expiry/i);
    });
  });

  describe("customer alerts", () => {
    test("credit limits use authoritative outstanding and never block sales", async () => {
      const noLimit = await makeCustomer({
        creditLimit: 0,
        openingBalance: 100,
        paymentTerms: "15days",
        gracePeriod: "7days",
      });
      const below = await makeCustomer({ creditLimit: 1000, openingBalance: 799 });
      const near = await makeCustomer({ creditLimit: 1000, openingBalance: 800 });
      const exact = await makeCustomer({ creditLimit: 1000, openingBalance: 1000 });
      const exceeded = await makeCustomer({ creditLimit: 1000, openingBalance: 1200 });
      const stale = await makeCustomer({
        creditLimit: 1000,
        openingBalance: 0,
        outstanding: 999999,
      });
      const cancelledSaleCustomer = await makeCustomer({ creditLimit: 1000 });
      await makeSale({
        customer: {
          customerId: cancelledSaleCustomer._id,
          name: cancelledSaleCustomer.name,
          phone: cancelledSaleCustomer.phone,
        },
        status: "Cancelled",
        financials: { outstanding: 500, total: 500 },
      });
      const openingPaid = await makeCustomer({
        creditLimit: 1000,
        openingBalance: 500,
        openingBalancePayments: [
          { amount: 500, method: "Cash", idempotencyKey: "obp-1" },
        ],
      });
      const openingReversed = await makeCustomer({
        creditLimit: 1000,
        openingBalance: 500,
        openingBalancePayments: [
          { amount: 500, method: "Cash", idempotencyKey: "obp-2" },
          {
            amount: 500,
            method: "Cash",
            kind: "reversal",
            reversesPaymentId: "obp-2",
            idempotencyKey: "rev-2",
          },
        ],
      });

      const alerts = await buildCustomerAlerts({ now: NOW });

      expect(hasAlert(alerts, "customer", "near-credit-limit", noLimit._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "credit-limit-exceeded", noLimit._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "near-credit-limit", below._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "near-credit-limit", near._id)).toBe(true);
      expect(hasAlert(alerts, "customer", "credit-limit-exceeded", exact._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "near-credit-limit", exact._id)).toBe(true);
      expect(hasAlert(alerts, "customer", "credit-limit-exceeded", exceeded._id)).toBe(true);
      expect(hasAlert(alerts, "customer", "outstanding-balance", stale._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "outstanding-balance", cancelledSaleCustomer._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "remaining-opening-balance", openingPaid._id)).toBe(false);
      expect(hasAlert(alerts, "customer", "remaining-opening-balance", openingReversed._id)).toBe(true);
      expect(hasAlert(alerts, "customer", "outstanding-balance", noLimit._id)).toBe(true);
      expect(typesFor(alerts, "customer")).not.toContain("overdue-payment");
    });

    test("customer alerts expose exact saved names and authoritative credit figures", async () => {
      const near = await makeCustomer({
        name: "12",
        businessName: "Business 12",
        creditLimit: 1000,
        openingBalance: 800,
      });
      const exceeded = await makeCustomer({
        name: "A",
        creditLimit: 1000,
        openingBalance: 1200,
      });

      const alerts = await buildCustomerAlerts({ now: NOW });
      const nearAlert = alerts.find(
        (alert) =>
          alert.category === "customer" &&
          alert.type === "near-credit-limit" &&
          alert.entityId === String(near._id)
      );
      const exceededAlert = alerts.find(
        (alert) =>
          alert.category === "customer" &&
          alert.type === "credit-limit-exceeded" &&
          alert.entityId === String(exceeded._id)
      );

      expect(nearAlert.entityName).toBe("12");
      expect(nearAlert.metadata.utilizationPercentage).toBe(80);
      expect(nearAlert.metadata.creditExposurePercent).toBe(80);
      expect(nearAlert.metadata.availableCredit).toBe(200);
      expect(exceededAlert.entityName).toBe("A");
      expect(exceededAlert.metadata.exceededAmount).toBe(200);
      expect(exceededAlert.metadata.utilizationPercentage).toBe(120);
    });

    test("credit figures round money to 2 decimals and utilization to 1 decimal", async () => {
      const within = await makeCustomer({
        creditLimit: 1000,
        openingBalance: 845.678,
      });
      const over = await makeCustomer({
        creditLimit: 1000,
        openingBalance: 1234.567,
      });

      const alerts = await buildCustomerAlerts({ now: NOW });
      const withinAlert = alerts.find(
        (alert) =>
          alert.category === "customer" &&
          alert.type === "near-credit-limit" &&
          alert.entityId === String(within._id)
      );
      const overAlert = alerts.find(
        (alert) =>
          alert.category === "customer" &&
          alert.type === "credit-limit-exceeded" &&
          alert.entityId === String(over._id)
      );

      expect(withinAlert.metadata.utilizationPercentage).toBe(84.6);
      expect(withinAlert.metadata.creditExposurePercent).toBe(84.6);
      expect(withinAlert.metadata.availableCredit).toBe(154.32);
      expect(withinAlert.metadata.exceededAmount).toBe(0);
      expect(overAlert.metadata.exceededAmount).toBe(234.57);

      const noLimit = evaluateCustomerCreditLimit({
        creditLimit: 0,
        outstanding: 5000,
      });
      expect(noLimit.hasLimit).toBe(false);
      expect(noLimit.availableCredit).toBe(0);
      expect(noLimit.creditExposurePercent).toBe(0);
    });

    test("an over-limit customer can still create a sale", async () => {
      const customer = await makeCustomer({
        creditLimit: 50,
        openingBalance: 100,
      });
      const product = await makeProduct({
        openingStock: 10,
        reorderThreshold: 0,
        wholesalePrice: 100,
      });

      const response = await request(app)
        .post("/api/sale-orders")
        .send({
          customer: {
            customerId: String(customer._id),
            name: customer.name,
            phone: customer.phone,
          },
          paymentStatus: "unpaid",
          status: "Pending Approval",
          items: [
            {
              productId: String(product._id),
              sku: product.sku,
              name: product.title,
              quantity: 1,
              unitPrice: 100,
            },
          ],
        });

      expect(response.status).toBe(201);
      expect(response.body.order._id).toBeTruthy();
    });
  });

  describe("supplier alerts", () => {
    test("supplier financials are ledger-derived and never use stale stored totals", async () => {
      const stale = await makeSupplier({
        openingBalance: 0,
        outstanding: 999999,
        remainingOpeningBalance: 999999,
      });
      const fullyPaidOpening = await makeSupplier({
        openingBalance: 500,
        openingBalancePayments: [
          { amount: 500, method: "Cash", idempotencyKey: "sup-1" },
        ],
      });
      const reversedOpening = await makeSupplier({
        openingBalance: 500,
        openingBalancePayments: [
          { amount: 500, method: "Cash", idempotencyKey: "sup-2" },
          {
            amount: 500,
            method: "Cash",
            kind: "reversal",
            reversesPaymentId: "sup-2",
            idempotencyKey: "sup-rev-2",
          },
        ],
      });
      const onlyPurchase = await makeSupplier({ openingBalance: 0 });
      await makePurchase({
        supplier: { id: String(onlyPurchase._id), name: onlyPurchase.name },
        financials: { total: 200 },
      });
      const cancelledPurchase = await makeSupplier({ openingBalance: 0 });
      await makePurchase({
        supplier: { id: String(cancelledPurchase._id), name: cancelledPurchase.name },
        status: "Cancelled",
        financials: { total: 999999 },
      });
      const paidPurchase = await makeSupplier({ openingBalance: 0 });
      await makePurchase({
        supplier: { id: String(paidPurchase._id), name: paidPurchase.name },
        financials: { total: 200 },
        paidAmount: 200,
      });
      const doubleCountCheck = await makeSupplier({ openingBalance: 100 });
      await makePurchase({
        supplier: { id: String(doubleCountCheck._id), name: doubleCountCheck.name },
        financials: { total: 200 },
      });

      const alerts = await buildSupplierAlerts({ now: NOW });

      expect(hasAlert(alerts, "supplier", "outstanding-payable", stale._id)).toBe(false);
      expect(hasAlert(alerts, "supplier", "remaining-opening-balance", stale._id)).toBe(false);
      expect(hasAlert(alerts, "supplier", "remaining-opening-balance", fullyPaidOpening._id)).toBe(false);
      expect(hasAlert(alerts, "supplier", "outstanding-payable", fullyPaidOpening._id)).toBe(false);
      expect(hasAlert(alerts, "supplier", "remaining-opening-balance", reversedOpening._id)).toBe(true);
      expect(hasAlert(alerts, "supplier", "outstanding-payable", onlyPurchase._id)).toBe(true);
      expect(hasAlert(alerts, "supplier", "outstanding-payable", cancelledPurchase._id)).toBe(false);
      expect(hasAlert(alerts, "supplier", "outstanding-payable", paidPurchase._id)).toBe(false);
      expect(typesFor(alerts, "supplier")).not.toContain("overdue-payable");

      const doubleCountAlert = alerts.find(
        (alert) =>
          alert.category === "supplier" &&
          alert.type === "outstanding-payable" &&
          alert.entityId === String(doubleCountCheck._id)
      );
      expect(doubleCountAlert.metadata.remainingOpeningBalance).toBe(100);
      expect(doubleCountAlert.metadata.purchasePayable).toBe(200);
      expect(doubleCountAlert.metadata.outstanding).toBe(300);
    });

    test("supplier alerts expose exact saved names and derived totalPayable", async () => {
      const namedA = await makeSupplier({ name: "A", openingBalance: 100 });
      await makePurchase({
        supplier: { id: String(namedA._id), name: namedA.name },
        financials: { total: 200 },
      });
      const named12 = await makeSupplier({ name: "12", openingBalance: 50 });

      const alerts = await buildSupplierAlerts({ now: NOW });
      const payableAlert = alerts.find(
        (alert) =>
          alert.category === "supplier" &&
          alert.type === "outstanding-payable" &&
          alert.entityId === String(namedA._id)
      );
      const openingAlert = alerts.find(
        (alert) =>
          alert.category === "supplier" &&
          alert.type === "remaining-opening-balance" &&
          alert.entityId === String(named12._id)
      );

      expect(payableAlert.entityName).toBe("A");
      expect(payableAlert.metadata.totalPayable).toBe(300);
      expect(openingAlert.entityName).toBe("12");
      expect(openingAlert.metadata.totalPayable).toBe(50);
    });
  });

  describe("sales alerts", () => {
    test("uses stored statuses only and does not derive Credit Hold from credit status", async () => {
      const customer = await makeCustomer({
        creditLimit: 100,
        openingBalance: 500,
      });
      const pending = await makeSale({ status: "Pending Approval" });
      const processing = await makeSale({ status: "Processing" });
      const hold = await makeSale({ status: "Credit Hold" });
      const delivered = await makeSale({ status: "Delivered" });
      const cancelled = await makeSale({ status: "Cancelled" });
      const overLimitOrder = await makeSale({
        status: "Pending Approval",
        customer: {
          customerId: customer._id,
          name: customer.name,
          phone: customer.phone,
        },
        financials: { outstanding: 500, total: 500 },
      });

      const alerts = await buildSaleAlerts({ now: NOW });

      expect(hasAlert(alerts, "sales", "pending-approval", pending.orderNumber)).toBe(true);
      expect(hasAlert(alerts, "sales", "processing", processing.orderNumber)).toBe(true);
      expect(hasAlert(alerts, "sales", "credit-hold", hold.orderNumber)).toBe(true);
      expect(hasAlert(alerts, "sales", "credit-hold", overLimitOrder.orderNumber)).toBe(false);
      expect(hasAlert(alerts, "sales", "pending-approval", delivered.orderNumber)).toBe(false);
      expect(hasAlert(alerts, "sales", "pending-approval", cancelled.orderNumber)).toBe(false);
      expect(typesFor(alerts, "sales")).not.toContain("overdue-payment");
    });

    test("sale alerts expose the saved order number and customer snapshot", async () => {
      const order = await makeSale({
        status: "Processing",
        customer: { name: "Walk-in", phone: "" },
      });

      const alerts = await buildSaleAlerts({ now: NOW });
      const alert = alerts.find(
        (candidate) =>
          candidate.category === "sales" &&
          candidate.type === "processing" &&
          candidate.entityId === order.orderNumber
      );

      expect(alert.entityName).toBe(order.orderNumber);
      expect(alert.entityName).not.toBe(String(order._id));
      expect(alert.metadata.customerName).toBe("Walk-in");
    });
  });

  describe("purchase alerts", () => {
    test("uses receiving counters, expectedDelivery for delay only, and excludes completed orders", async () => {
      const pending = await makePurchase();
      const partial = await makePurchase({
        status: "Partially Received",
        items: [
          {
            name: "Item",
            quantity: 10,
            baseQuantity: 10,
            receivedQuantity: 5,
            receivedBaseQuantity: 5,
            unit: "Piece",
            unitPrice: 10,
            lineTotal: 100,
          },
        ],
      });
      const staleOrdered = await makePurchase({
        status: "Ordered",
        items: [
          {
            name: "Item",
            quantity: 10,
            baseQuantity: 10,
            receivedQuantity: 5,
            receivedBaseQuantity: 5,
            unit: "Piece",
            unitPrice: 10,
            lineTotal: 100,
          },
        ],
      });
      const fullyReceived = await makePurchase({
        status: "Partially Received",
        items: [
          {
            name: "Item",
            quantity: 10,
            baseQuantity: 10,
            receivedQuantity: 10,
            receivedBaseQuantity: 10,
            unit: "Piece",
            unitPrice: 10,
            lineTotal: 100,
          },
        ],
      });
      const cancelled = await makePurchase({
        status: "Cancelled",
        expectedDelivery: new Date(todayUtc - DAY_MS),
      });
      const delayed = await makePurchase({
        expectedDelivery: new Date(todayUtc - DAY_MS),
        paymentTerms: "net-15",
      });
      const dueToday = await makePurchase({ expectedDelivery: new Date(todayUtc) });
      const delayedPartial = await makePurchase({
        status: "Partially Received",
        expectedDelivery: new Date(todayUtc - DAY_MS),
        items: [
          {
            name: "Item",
            quantity: 10,
            baseQuantity: 10,
            receivedQuantity: 5,
            receivedBaseQuantity: 5,
            unit: "Piece",
            unitPrice: 10,
            lineTotal: 100,
          },
        ],
      });

      const alerts = await buildPurchaseAlerts({ now: NOW });

      expect(hasAlert(alerts, "purchase", "pending-receiving", pending.purchaseNumber)).toBe(true);
      expect(hasAlert(alerts, "purchase", "partially-received", partial.purchaseNumber)).toBe(true);
      expect(hasAlert(alerts, "purchase", "partially-received", staleOrdered.purchaseNumber)).toBe(true);
      expect(hasAlert(alerts, "purchase", "pending-receiving", staleOrdered.purchaseNumber)).toBe(false);
      expect(
        alerts.filter(
          (alert) => alert.category === "purchase" && alert.entityId === fullyReceived.purchaseNumber
        )
      ).toHaveLength(0);
      expect(
        alerts.filter(
          (alert) => alert.category === "purchase" && alert.entityId === cancelled.purchaseNumber
        )
      ).toHaveLength(0);
      expect(hasAlert(alerts, "purchase", "delayed-order", delayed.purchaseNumber)).toBe(true);
      expect(hasAlert(alerts, "purchase", "delayed-order", dueToday.purchaseNumber)).toBe(false);
      expect(hasAlert(alerts, "purchase", "partially-received", delayedPartial.purchaseNumber)).toBe(true);
      expect(hasAlert(alerts, "purchase", "delayed-order", delayedPartial.purchaseNumber)).toBe(true);
      expect(typesFor(alerts, "purchase")).not.toContain("overdue-payable");
    });

    test("legacy receivedQuantity falls back when no stored base quantity exists", () => {
      expect(
        receivedBaseQuantityOf({
          receivedQuantity: 2,
          unit: "Box",
        })
      ).toBe(24);
      expect(receivedBaseQuantityOf({ receivedQuantity: 0 })).toBe(0);
    });

    test("purchase alerts expose the saved purchase number and supplier snapshot", async () => {
      const purchase = await makePurchase({ supplier: { name: "Supplier A" } });

      const alerts = await buildPurchaseAlerts({ now: NOW });
      const alert = alerts.find(
        (candidate) =>
          candidate.category === "purchase" &&
          candidate.type === "pending-receiving" &&
          candidate.entityId === purchase.purchaseNumber
      );

      expect(alert.entityName).toBe(purchase.purchaseNumber);
      expect(alert.entityName).not.toBe(String(purchase._id));
      expect(alert.metadata.supplierName).toBe("Supplier A");
    });
  });

  describe("GET /api/alerts", () => {
    test("returns the read-only DTO with stable IDs and no notification fields", async () => {
      const product = await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      const before = await Product.findById(product._id).lean();

      const first = await request(app).get("/api/alerts").expect(200);
      const second = await request(app).get("/api/alerts").expect(200);
      const after = await Product.findById(product._id).lean();

      expect(first.body).toHaveProperty("alerts");
      expect(first.body).toHaveProperty("total");
      expect(first.body).toHaveProperty("hasMore");
      expect(first.body).toHaveProperty("generatedAt");
      expect(first.body.alerts.length).toBeGreaterThan(0);
      expect(first.body.alerts.map((alert) => alert.id)).toEqual(
        second.body.alerts.map((alert) => alert.id)
      );
      expect(new Set(first.body.alerts.map((alert) => alert.id)).size).toBe(
        first.body.alerts.length
      );

      const sample = first.body.alerts[0];
      expect(Object.keys(sample)).toEqual(
        expect.arrayContaining([
          "id",
          "businessId",
          "category",
          "type",
          "severity",
          "title",
          "message",
          "entityType",
          "entityId",
          "entityName",
          "metadata",
          "generatedAt",
        ])
      );
      expect(sample).not.toHaveProperty("isRead");
      expect(sample).not.toHaveProperty("readAt");
      expect(sample).not.toHaveProperty("entity");
      expect(sample.severity).toBe("critical");
      expect(after.updatedAt.getTime()).toBe(before.updatedAt.getTime());
    });

    test("DTO entityName uses the saved product label, not the raw id", async () => {
      const product = await makeProduct({
        title: "Saved Product",
        openingStock: 0,
        reorderThreshold: 10,
      });

      const response = await request(app)
        .get(`/api/alerts?entityType=product&entityId=${String(product._id)}`)
        .expect(200);

      expect(response.body.alerts).toHaveLength(1);
      expect(response.body.alerts[0].entityName).toBe("Saved Product");
      expect(response.body.alerts[0].entityName).not.toBe(String(product._id));
    });

    test("filters, validates limits, and reports hasMore", async () => {
      await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      await makeSupplier({ openingBalance: 100 });

      const category = await request(app)
        .get("/api/alerts?category=inventory")
        .expect(200);
      expect(category.body.alerts.every((alert) => alert.category === "inventory")).toBe(true);

      const type = await request(app)
        .get("/api/alerts?type=out-of-stock")
        .expect(200);
      expect(type.body.alerts.every((alert) => alert.type === "out-of-stock")).toBe(true);

      const severity = await request(app)
        .get("/api/alerts?severity=critical")
        .expect(200);
      expect(severity.body.alerts.every((alert) => alert.severity === "critical")).toBe(true);

      const page = await request(app).get("/api/alerts?limit=2").expect(200);
      expect(page.body.alerts).toHaveLength(2);
      expect(page.body.total).toBeGreaterThan(2);
      expect(page.body.hasMore).toBe(true);

      await request(app).get("/api/alerts?limit=0").expect(400);
      await request(app).get("/api/alerts?limit=201").expect(400);
      await request(app).get("/api/alerts?severity=urgent").expect(400);
    });

    test("filters by entityType and entityId", async () => {
      const product = await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      await makeSupplier({ openingBalance: 100 });

      const response = await request(app)
        .get(`/api/alerts?entityType=product&entityId=${String(product._id)}`)
        .expect(200);

      expect(response.body.alerts).toHaveLength(1);
      expect(response.body.alerts[0].entityId).toBe(String(product._id));
      expect(response.body.alerts[0].entityType).toBe("product");
    });

    test("does not create an alerts collection or persisted notification records", async () => {
      await makeProduct({ openingStock: 0, reorderThreshold: 10 });
      await request(app).get("/api/alerts").expect(200);

      const collections = await mongoose.connection.db
        .listCollections({ name: "alerts" })
        .toArray();
      expect(collections).toHaveLength(0);
    });

    test("catalog has exactly the intended categories, severities, and definitions", () => {
      expect(CATEGORIES).toEqual([
        "inventory",
        "customer",
        "supplier",
        "sales",
        "purchase",
      ]);
      expect(SEVERITIES).toEqual(["critical", "warning", "info"]);
      expect(Object.keys(ALERT_DEFINITIONS)).toHaveLength(17);
      expect(Object.keys(ALERT_DEFINITIONS).some((key) => key.includes("overdue"))).toBe(false);
    });
  });

  describe("auth and tenant isolation", () => {
    const previousAuth = process.env.AUTH_ENFORCEMENT;
    const previousTenant = process.env.TENANT_ENFORCEMENT;

    beforeAll(() => {
      process.env.AUTH_ENFORCEMENT = "true";
      process.env.TENANT_ENFORCEMENT = "true";
    });

    afterAll(() => {
      process.env.AUTH_ENFORCEMENT = previousAuth;
      process.env.TENANT_ENFORCEMENT = previousTenant;
    });

    test("requires authentication when enforcement is enabled", async () => {
      await request(app).get("/api/alerts").expect(401);
    });

    test("rejects an authenticated request without a valid business context", async () => {
      jest.doMock("../src/middlewares/auth.middleware", () => ({
        authenticate: (req, res, next) => {
          req.auth = { businessId: "null" };
          return next();
        },
        requireRole: () => (req, res, next) => next(),
      }));

      let freshEnforcement;
      jest.isolateModules(() => {
        freshEnforcement = require("../src/middlewares/enforcement.middleware");
      });
      jest.dontMock("../src/middlewares/auth.middleware");

      let statusCode = null;
      const res = {
        status(code) {
          statusCode = code;
          return this;
        },
        json() {
          return this;
        },
      };
      const next = jest.fn();

      freshEnforcement.enforceTenantAuth({}, res, next);

      expect(statusCode).toBe(403);
      expect(next).not.toHaveBeenCalled();
    });

    test("never returns another tenant's records", async () => {
      const businessA = await createBusiness({ name: "Alerts A" });
      const businessB = await createBusiness({ name: "Alerts B" });
      const userAEmail = `alerts-a-${nextSuffix()}@example.com`;
      const userBEmail = `alerts-b-${nextSuffix()}@example.com`;
      await createUser({ business: businessA, email: userAEmail });
      await createUser({ business: businessB, email: userBEmail });

      const loginA = await request(app)
        .post("/api/auth/login")
        .send({ email: userAEmail, password: "Password123!" });
      expect(loginA.status).toBe(200);
      const cookieA = cookieHeader(loginA);
      const productA = await makeProduct({
        businessId: businessA._id,
        openingStock: 0,
        reorderThreshold: 10,
      });
      const productB = await makeProduct({
        businessId: businessB._id,
        openingStock: 0,
        reorderThreshold: 10,
      });
      const supplierB = await makeSupplier({
        businessId: businessB._id,
        openingBalance: 100,
      });

      const response = await request(app)
        .get("/api/alerts")
        .set("Cookie", cookieA)
        .expect(200);

      const entityIds = response.body.alerts.map((alert) => alert.entityId);
      expect(entityIds).toContain(String(productA._id));
      expect(entityIds).not.toContain(String(productB._id));
      expect(entityIds).not.toContain(String(supplierB._id));
      expect(response.body.alerts.every((alert) => alert.businessId === String(businessA._id))).toBe(true);
    });
  });
});
