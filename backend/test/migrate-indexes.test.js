const mongoose = require("mongoose");
const {
  planAlertIndex,
  planForTarget,
  runMigration,
} = require("../scripts/migrate-indexes");

let connectSpy;
let disconnectSpy;
let originalReadyState;

beforeAll(() => {
  originalReadyState = mongoose.connection.readyState;
  connectSpy = jest.spyOn(mongoose, "connect").mockImplementation(async () => {
    mongoose.connection.readyState = 1;
    return mongoose;
  });
  disconnectSpy = jest.spyOn(mongoose, "disconnect").mockImplementation(async () => {
    mongoose.connection.readyState = 0;
  });
  mongoose.connection.readyState = 1;
});

afterAll(() => {
  mongoose.connection.readyState = originalReadyState;
  connectSpy.mockRestore();
  disconnectSpy.mockRestore();
});

function fakeModel(indexes = []) {
  const calls = { createIndex: [], dropIndex: [] };
  return {
    calls,
    collection: {
      async indexes() {
        return indexes;
      },
      async createIndex(key, options) {
        calls.createIndex.push({ key, options });
      },
      async dropIndex(name) {
        calls.dropIndex.push({ name });
      },
    },
  };
}

describe("migrate-indexes alert index drift detection", () => {
  test("plans create when alert index is missing", async () => {
    const model = fakeModel([]);
    const plan = await planAlertIndex(
      { key: "apiidempotencyrecords", model, name: "expiresAt_1", spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0 } },
      []
    );
    expect(plan.conflicts).toHaveLength(0);
    expect(plan.actions).toEqual([
      { type: "create", name: "expiresAt_1", key: { expiresAt: 1 }, unique: false },
    ]);
  });

  test("reports conflict when unique option drifts", async () => {
    const model = fakeModel([]);
    const plan = await planAlertIndex(
      { key: "apiidempotencyrecords", model, name: "businessId_1_scope_1_key_1", spec: { businessId: 1, scope: 1, key: 1 }, unique: true },
      [{ name: "businessId_1_scope_1_key_1", key: { businessId: 1, scope: 1, key: 1 }, unique: false }]
    );
    expect(plan.actions).toHaveLength(0);
    expect(plan.conflicts).toHaveLength(1);
    expect(plan.conflicts[0].expected.options.unique).toBe(true);
    expect(plan.conflicts[0].existing.options.unique).toBe(false);
  });

  test("reports conflict when TTL expireAfterSeconds drifts", async () => {
    const model = fakeModel([]);
    const plan = await planAlertIndex(
      { key: "apiidempotencyrecords", model, name: "expiresAt_1", spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0 } },
      [{ name: "expiresAt_1", key: { expiresAt: 1 }, expireAfterSeconds: 3600 }]
    );
    expect(plan.actions).toHaveLength(0);
    expect(plan.conflicts).toHaveLength(1);
    expect(plan.conflicts[0].expected.options.expireAfterSeconds).toBe(0);
    expect(plan.conflicts[0].existing.options.expireAfterSeconds).toBe(3600);
  });

  test("reports conflict when key order drifts", async () => {
    const model = fakeModel([]);
    const plan = await planAlertIndex(
      { key: "apiidempotencyrecords", model, name: "businessId_1_scope_1_resourceId_1", spec: { businessId: 1, scope: 1, resourceId: 1 } },
      [{ name: "businessId_1_scope_1_resourceId_1", key: { businessId: 1, resourceId: 1, scope: 1 } }]
    );
    expect(plan.actions).toHaveLength(0);
    expect(plan.conflicts).toHaveLength(1);
  });

  test("matching index produces no action/conflict", async () => {
    const model = fakeModel([]);
    const plan = await planAlertIndex(
      { key: "apiidempotencyrecords", model, name: "businessId_1_scope_1_key_1", spec: { businessId: 1, scope: 1, key: 1 }, unique: true },
      [{ name: "businessId_1_scope_1_key_1", key: { businessId: 1, scope: 1, key: 1 }, unique: true }]
    );
    expect(plan.actions).toHaveLength(0);
    expect(plan.conflicts).toHaveLength(0);
  });
});

describe("migrate-indexes runMigration safety", () => {
  test("confirm run blocks before any mutation when alert conflict exists", async () => {
    const Product = fakeModel([{ name: "_id_", key: { _id: 1 } }]);
    const definition = {
      key: "apiidempotencyrecords",
      model: fakeModel([{ name: "expiresAt_1", key: { expiresAt: 1 }, expireAfterSeconds: 3600 }]),
      name: "expiresAt_1",
      spec: { expiresAt: 1 },
      options: { expireAfterSeconds: 0 },
    };

    const script = require("../scripts/migrate-indexes");
    const originalTargets = [...script.TARGETS];
    const originalAlerts = [...script.ALERT_INDEXES];
    script.TARGETS.splice(0, script.TARGETS.length, { key: "products", model: Product, oldIndex: null, newIndex: { name: "x_1", key: { x: 1 } } });
    script.ALERT_INDEXES.splice(0, script.ALERT_INDEXES.length, definition);

    try {
      await expect(
        script.runMigration({ dryRun: false, confirm: true, uri: "mongodb://127.0.0.1:27017/test_db" })
      ).rejects.toThrow(/Blocking index conflicts/);
      expect(Product.calls.createIndex).toHaveLength(0);
      expect(Product.calls.dropIndex).toHaveLength(0);
      expect(definition.model.calls.createIndex).toHaveLength(0);
      expect(definition.model.calls.dropIndex).toHaveLength(0);
    } finally {
      script.TARGETS.splice(0, script.TARGETS.length, ...originalTargets);
      script.ALERT_INDEXES.splice(0, script.ALERT_INDEXES.length, ...originalAlerts);
    }
  });

  test("dry-run is read-only and reports conflicts", async () => {
    const definition = {
      key: "apiidempotencyrecords",
      model: fakeModel([{ name: "expiresAt_1", key: { expiresAt: 1 }, expireAfterSeconds: 3600 }]),
      name: "expiresAt_1",
      spec: { expiresAt: 1 },
      options: { expireAfterSeconds: 0 },
    };
    const script = require("../scripts/migrate-indexes");
    const originalTargets = [...script.TARGETS];
    const originalAlerts = [...script.ALERT_INDEXES];
    script.TARGETS.splice(0, script.TARGETS.length);
    script.ALERT_INDEXES.splice(0, script.ALERT_INDEXES.length, definition);

    try {
      await expect(
        script.runMigration({ dryRun: true, confirm: false, uri: "mongodb://127.0.0.1:27017/test_db" })
      ).rejects.toThrow(/Blocking index conflicts/);
      expect(definition.model.calls.createIndex).toHaveLength(0);
      expect(definition.model.calls.dropIndex).toHaveLength(0);
    } finally {
      script.TARGETS.splice(0, script.TARGETS.length, ...originalTargets);
      script.ALERT_INDEXES.splice(0, script.ALERT_INDEXES.length, ...originalAlerts);
    }
  });
});

describe("migrate-indexes TARGET regression", () => {
  test("planForTarget still plans old unique drop and new compound create", async () => {
    const model = fakeModel([
      { name: "sku_1", key: { sku: 1 }, unique: true },
    ]);
    const plan = await planForTarget({
      key: "products",
      model,
      oldIndex: { name: "sku_1", key: { sku: 1 } },
      newIndex: { name: "businessId_1_sku_1", key: { businessId: 1, sku: 1 } },
    });
    expect(plan.actions).toEqual([
      { type: "drop", name: "sku_1", key: { sku: 1 } },
      { type: "create", name: "businessId_1_sku_1", key: { businessId: 1, sku: 1 } },
    ]);
  });
});
