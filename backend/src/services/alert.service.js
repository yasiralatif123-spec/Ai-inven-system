const { resolveBusinessId } = require("../utils/tenant");
const { SEVERITY_RANK } = require("../utils/alert-catalog");
const { buildInventoryAlerts } = require("../utils/inventory-alerts");
const { buildCustomerAlerts } = require("../utils/customer-alerts");
const { buildSupplierAlerts } = require("../utils/supplier-alerts");
const { buildSaleAlerts } = require("../utils/sale-alerts");
const { buildPurchaseAlerts } = require("../utils/purchase-alerts");

function dedupeKey(alert) {
  return `${alert.businessId || "none"}|${alert.id}`;
}

function compareAlerts(a, b) {
  const severityDifference =
    SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
  if (severityDifference !== 0) return severityDifference;

  const aTime = a.metadata?.sourceUpdatedAt || "";
  const bTime = b.metadata?.sourceUpdatedAt || "";
  if (aTime !== bTime) return bTime.localeCompare(aTime);

  return a.id.localeCompare(b.id);
}

function matchesFilters(alert, query) {
  if (query.category && alert.category !== query.category) return false;
  if (query.severity && alert.severity !== query.severity) return false;
  if (query.type && alert.type !== query.type) return false;
  if (query.entityType && alert.entityType !== query.entityType) return false;
  if (query.entityId && alert.entityId !== query.entityId) return false;
  return true;
}

/**
 * Phase 6B alerts are computed on every request. Nothing is persisted: no
 * notification collection, no read/unread state, and no source-document writes.
 */
async function listAlerts(query = {}, req = null) {
  const businessId = resolveBusinessId(req);
  const now = new Date();
  const generatedAt = now;

  const groups = await Promise.all([
    buildInventoryAlerts({ businessId, now, generatedAt }),
    buildCustomerAlerts({ businessId, now, generatedAt }),
    buildSupplierAlerts({ businessId, now, generatedAt }),
    buildSaleAlerts({ businessId, now, generatedAt }),
    buildPurchaseAlerts({ businessId, now, generatedAt }),
  ]);

  const seen = new Set();
  const matching = [];
  for (const alert of groups.flat()) {
    const key = dedupeKey(alert);
    if (seen.has(key)) continue;
    seen.add(key);
    if (matchesFilters(alert, query)) matching.push(alert);
  }

  matching.sort(compareAlerts);

  const limit = query.limit || 100;
  const total = matching.length;
  const alerts = matching.slice(0, limit);

  return {
    alerts,
    total,
    hasMore: total > alerts.length,
    generatedAt: generatedAt.toISOString(),
  };
}

module.exports = { listAlerts, compareAlerts, dedupeKey };
