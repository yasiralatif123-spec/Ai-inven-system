const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const Product = require("../src/models/Product");
const Supplier = require("../src/models/Supplier");
const Customer = require("../src/models/Customer");
const Purchase = require("../src/models/Purchase");
const SaleOrder = require("../src/models/SaleOrder");
const Brand = require("../src/models/Brand");

const TARGETS = [
  {
    key: "products",
    model: Product,
    oldIndex: { name: "sku_1", key: { sku: 1 } },
    newIndex: { name: "businessId_1_sku_1", key: { businessId: 1, sku: 1 } },
  },
  {
    key: "suppliers",
    model: Supplier,
    oldIndex: { name: "supplierCode_1", key: { supplierCode: 1 } },
    newIndex: { name: "businessId_1_supplierCode_1", key: { businessId: 1, supplierCode: 1 } },
  },
  {
    key: "customers",
    model: Customer,
    oldIndex: { name: "ledgerCode_1", key: { ledgerCode: 1 } },
    newIndex: { name: "businessId_1_ledgerCode_1", key: { businessId: 1, ledgerCode: 1 } },
  },
  {
    key: "purchases",
    model: Purchase,
    oldIndex: { name: "purchaseNumber_1", key: { purchaseNumber: 1 } },
    newIndex: { name: "businessId_1_purchaseNumber_1", key: { businessId: 1, purchaseNumber: 1 } },
  },
  {
    key: "saleorders",
    model: SaleOrder,
    oldIndex: { name: "orderNumber_1", key: { orderNumber: 1 } },
    newIndex: { name: "businessId_1_orderNumber_1", key: { businessId: 1, orderNumber: 1 } },
  },
  {
    // New collection: no legacy global index to drop, only the scoped index to create.
    key: "brands",
    model: Brand,
    oldIndex: null,
    newIndex: { name: "businessId_1_normalizedName_1", key: { businessId: 1, normalizedName: 1 } },
  },
];

// Phase 6B alert reads only. These are additive non-unique indexes: the
// migration never drops, resets, or rewrites historical data.
const ALERT_INDEXES = [
  {
    key: "products",
    model: Product,
    name: "alerts_businessId_1_openingStock_1",
    spec: { businessId: 1, openingStock: 1 },
  },
  {
    key: "products",
    model: Product,
    name: "alerts_businessId_1_reorderThreshold_1",
    spec: { businessId: 1, reorderThreshold: 1 },
  },
  {
    key: "products",
    model: Product,
    name: "alerts_businessId_1_expiryDate_1",
    spec: { businessId: 1, expiryDate: 1 },
  },
  {
    key: "customers",
    model: Customer,
    name: "alerts_businessId_1_creditLimit_1_positive",
    spec: { businessId: 1, creditLimit: 1 },
    options: { partialFilterExpression: { creditLimit: { $gt: 0 } } },
  },
  {
    key: "saleorders",
    model: SaleOrder,
    name: "alerts_businessId_1_status_1",
    spec: { businessId: 1, status: 1 },
  },
  {
    key: "saleorders",
    model: SaleOrder,
    name: "alerts_businessId_1_customer.customerId_1_status_1",
    spec: { businessId: 1, "customer.customerId": 1, status: 1 },
  },
  {
    key: "purchases",
    model: Purchase,
    name: "alerts_businessId_1_status_1",
    spec: { businessId: 1, status: 1 },
  },
  {
    key: "purchases",
    model: Purchase,
    name: "alerts_businessId_1_supplier.id_1_status_1",
    spec: { businessId: 1, "supplier.id": 1, status: 1 },
  },
  {
    key: "purchases",
    model: Purchase,
    name: "alerts_businessId_1_expectedDelivery_1_status_1",
    spec: { businessId: 1, expectedDelivery: 1, status: 1 },
  },
  {
    key: "suppliers",
    model: Supplier,
    name: "alerts_businessId_1_outstanding_1",
    spec: { businessId: 1, outstanding: 1 },
  },
];

function parseArgs(argv) {
  const result = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith("--")) continue;
    const equalsAt = arg.indexOf("=");
    if (equalsAt !== -1) {
      result[arg.slice(2, equalsAt)] = arg.slice(equalsAt + 1);
    } else if (argv[index + 1] && !argv[index + 1].startsWith("--")) {
      result[arg.slice(2)] = argv[index + 1];
      index += 1;
    } else {
      result[arg.slice(2)] = "true";
    }
  }
  return result;
}

function databaseNameFromUri(uri) {
  try {
    const parsed = new URL(uri);
    return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
  } catch {
    return null;
  }
}

async function getIndexes(model) {
  try {
    return await model.collection.indexes();
  } catch (error) {
    if (error?.codeName === "NamespaceNotFound") return [];
    throw error;
  }
}

function sameKey(a, b) {
  const ak = Object.keys(a || {});
  const bk = Object.keys(b || {});
  if (ak.length !== bk.length) return false;
  return ak.every((k) => a[k] === b[k]);
}

function findOldGlobalUniqueIndex(indexes, target) {
  if (!target.oldIndex) return null;
  return (
    indexes.find(
      (idx) =>
        idx?.unique === true &&
        (idx.name === target.oldIndex.name || sameKey(idx.key, target.oldIndex.key))
    ) || null
  );
}

function findCompoundUniqueIndex(indexes, target) {
  return indexes.find((idx) => idx?.unique === true && sameKey(idx.key, target.newIndex.key)) || null;
}

async function planForTarget(target) {
  const indexes = await getIndexes(target.model);
  const oldIdx = findOldGlobalUniqueIndex(indexes, target);
  const newIdx = findCompoundUniqueIndex(indexes, target);
  const actions = [];
  if (oldIdx) actions.push({ type: "drop", name: oldIdx.name, key: oldIdx.key });
  if (!newIdx) actions.push({ type: "create", name: target.newIndex.name, key: target.newIndex.key });
  return { key: target.key, indexes, oldIdx, newIdx, actions };
}

async function planAlertIndex(definition) {
  const indexes = await getIndexes(definition.model);
  const existing = indexes.find(
    (idx) => idx?.name === definition.name || sameKey(idx?.key, definition.spec)
  );
  const actions = existing
    ? []
    : [
        {
          type: "create",
          name: definition.name,
          key: definition.spec,
          unique: false,
        },
      ];
  return { key: definition.key, definition, indexes, existing, actions };
}

async function runMigration(options = {}) {
  const dryRun = options.dryRun === true || options["dry-run"] === true;
  const confirm = options.confirm === true || options.confirm === "true";
  const uri = options.uri || process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is required to run migrate:indexes.");
  }

  const dbName = databaseNameFromUri(uri);
  console.log(`Target database: ${dbName || "<unknown>"} (${uri.replace(/\/\/([^@]+)@/, "//<redacted>@")})`);

  if (!dryRun && !confirm) {
    throw new Error(
      "Refusing to run a real index migration without --confirm. Use --dry-run to preview changes."
    );
  }

  const shouldConnect = mongoose.connection.readyState === 0;
  if (shouldConnect) {
    await mongoose.connect(uri);
  }

  try {
    const plans = [];
    for (const target of TARGETS) {
      plans.push({ target, ...(await planForTarget(target)) });
    }
    const alertPlans = [];
    for (const definition of ALERT_INDEXES) {
      alertPlans.push(await planAlertIndex(definition));
    }
    const allPlans = [...plans, ...alertPlans];

    console.log("\nBefore indexes:");
    for (const plan of allPlans) {
      console.log(`  [${plan.key}]`);
      for (const idx of plan.indexes) {
        console.log(`    - ${idx.name}: ${JSON.stringify(idx.key)}${idx.unique ? " unique" : ""}`);
      }
    }

    const flatActions = allPlans.flatMap((p) =>
      p.actions.map((a) => ({ collection: p.key, ...a }))
    );
    if (flatActions.length === 0) {
      console.log("\nNo index changes needed.");
    } else {
      console.log(`\nPlanned actions (${dryRun ? "dry-run" : "real"}):`);
      for (const action of flatActions) {
        console.log(`  - ${action.collection}: ${action.type} ${action.name} ${JSON.stringify(action.key)}`);
      }
    }

    const results = [];
    if (!dryRun) {
      for (const plan of plans) {
        for (const action of plan.actions) {
          if (action.type === "drop") {
            await plan.target.model.collection.dropIndex(action.name);
            results.push({ collection: plan.key, ...action, status: "dropped" });
            console.log(`Dropped ${plan.key}.${action.name}`);
          } else if (action.type === "create") {
            await plan.target.model.collection.createIndex(action.key, { unique: true, name: action.name });
            results.push({ collection: plan.key, ...action, status: "created" });
            console.log(`Created ${plan.key}.${action.name}`);
          }
        }
      }

      for (const plan of alertPlans) {
        for (const action of plan.actions) {
          if (action.type !== "create") continue;
          await plan.definition.model.collection.createIndex(action.key, {
            ...plan.definition.options,
            unique: false,
            name: action.name,
          });
          results.push({ collection: plan.key, ...action, status: "created" });
          console.log(`Created ${plan.key}.${action.name} (non-unique)`);
        }
      }
    }

    const after = [];
    for (const plan of allPlans) {
      const model = plan.target?.model || plan.definition?.model;
      const indexes = dryRun ? plan.indexes : await getIndexes(model);
      after.push({ key: plan.key, indexes });
    }

    console.log(`\n${dryRun ? "After (dry-run, unchanged):" : "After:"}`);
    for (const entry of after) {
      console.log(`  [${entry.key}]`);
      for (const idx of entry.indexes) {
        console.log(`    - ${idx.name}: ${JSON.stringify(idx.key)}${idx.unique ? " unique" : ""}`);
      }
    }

    return { dryRun, dbName, plans, alertPlans, results, after };
  } finally {
    if (shouldConnect) {
      await mongoose.disconnect();
    }
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const dryRun = options["dry-run"] === "true" || options.dryRun === "true";
  const confirm = options.confirm === "true";
  await runMigration({
    dryRun,
    confirm,
    uri: options.uri || process.env.MONGODB_URI,
  });
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`migrate:indexes failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  runMigration,
  parseArgs,
  databaseNameFromUri,
  getIndexes,
  findOldGlobalUniqueIndex,
  findCompoundUniqueIndex,
  sameKey,
  planForTarget,
  planAlertIndex,
  TARGETS,
  ALERT_INDEXES,
};
