const request = require("supertest");
const app = require("../src/app");
const Customer = require("../src/models/Customer");
const {
  connectTestDB,
  clearTestDB,
  disconnectTestDB,
} = require("./helpers/test-db");

function randomSuffix() {
  return Math.random().toString(36).slice(2, 10);
}

function customerPayload(overrides = {}) {
  return {
    name: "Payment Terms Customer",
    businessName: `Terms Traders ${randomSuffix()}`,
    phone: `+92 300${Math.floor(1000000 + Math.random() * 9000000)}`,
    city: "Lahore",
    address: "Test Address",
    customerType: "Wholesale",
    status: "Active",
    route: "unassigned",
    creditLimit: 0,
    paymentTerms: "15days",
    openingBalance: 0,
    gracePeriod: "none",
    ...overrides,
  };
}

async function createCustomer(overrides = {}) {
  const response = await request(app).post("/api/customers").send(customerPayload(overrides));
  expect(response.status).toBe(201);
  return response.body.customer;
}

describe("customer payment terms", () => {
  beforeAll(async () => {
    await connectTestDB();
    await clearTestDB();
  });

  afterEach(async () => {
    await clearTestDB();
  });

  afterAll(async () => {
    await disconnectTestDB();
  });

  test("create persists an explicit valid paymentTerms value", async () => {
    const customer = await createCustomer({ paymentTerms: "30days" });
    expect(customer.paymentTerms).toBe("30days");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("30days");
  });

  test("update with a valid new paymentTerms persists the new value", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "45days" });

    expect(response.status).toBe(200);
    expect(response.body.customer.paymentTerms).toBe("45days");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("45days");
  });

  test("update without paymentTerms preserves the existing value", async () => {
    const customer = await createCustomer({ paymentTerms: "7days" });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ notes: "Updated note only" });

    expect(response.status).toBe(200);
    expect(response.body.customer.paymentTerms).toBe("7days");
    expect(response.body.customer.notes).toBe("Updated note only");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("7days");
  });

  test("update with empty string paymentTerms is rejected", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Payment terms is required");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("15days");
  });

  test("update with null paymentTerms is rejected", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: null });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Payment terms is required");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("15days");
  });

  test("update with invalid paymentTerms enum is rejected", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "weekly" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid payment terms");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("15days");
  });

  test("updating only paymentTerms leaves other customer fields unchanged", async () => {
    const customer = await createCustomer({
      paymentTerms: "cod",
      name: "Original Name",
      businessName: "Original Business",
      phone: "+92 3001234567",
      city: "Karachi",
      address: "Original Address",
      customerType: "Retailer",
      status: "Inactive",
      route: "lahore-central",
      ntn: "12345-6",
      creditLimit: 5000,
      openingBalance: 250,
      gracePeriod: "5days",
      notes: "Original note",
    });

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "30days" });

    expect(response.status).toBe(200);
    expect(response.body.customer).toMatchObject({
      paymentTerms: "30days",
      name: "Original Name",
      businessName: "Original Business",
      phone: "+92 300 1234567",
      city: "Karachi",
      address: "Original Address",
      customerType: "Retailer",
      status: "Inactive",
      route: "lahore-central",
      ntn: "12345-6",
      creditLimit: 5000,
      openingBalance: 250,
      gracePeriod: "5days",
      notes: "Original note",
    });
  });

  test("legacy missing paymentTerms can be corrected through explicit user selection", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });
    await Customer.collection.updateOne(
      { _id: new (require("mongoose").Types.ObjectId)(customer._id) },
      { $unset: { paymentTerms: "" } }
    );

    const omitted = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ notes: "Trying to save without fixing payment terms" });

    expect(omitted.status).toBe(400);
    expect(omitted.body.message).toBe("Payment terms is required");

    const corrected = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "7days" });

    expect(corrected.status).toBe(200);
    expect(corrected.body.customer.paymentTerms).toBe("7days");

    const saved = await Customer.findById(customer._id).lean();
    expect(saved.paymentTerms).toBe("7days");
  });

  test("create and update accept valid custom payment terms", async () => {
    const customer = await createCustomer({ paymentTerms: "custom_10" });
    expect(customer.paymentTerms).toBe("custom_10");

    const response = await request(app)
      .put(`/api/customers/${customer._id}`)
      .send({ paymentTerms: "custom_45" });

    expect(response.status).toBe(200);
    expect(response.body.customer.paymentTerms).toBe("custom_45");
  });

  test("custom payment terms reject invalid day values", async () => {
    const customer = await createCustomer({ paymentTerms: "15days" });

    for (const paymentTerms of ["custom_0", "custom_-1", "custom_366", "custom_1.5", "custom_abc"]) {
      const response = await request(app)
        .put(`/api/customers/${customer._id}`)
        .send({ paymentTerms });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Invalid payment terms");
    }
  });
});

