const CATEGORIES = ["inventory", "customer", "supplier", "sales", "purchase"];
const SEVERITIES = ["critical", "warning", "info"];
const ENTITY_TYPES = ["product", "customer", "supplier", "sale-order", "purchase"];

const SEVERITY_RANK = {
  critical: 0,
  warning: 1,
  info: 2,
};

const DAY_MS = 24 * 60 * 60 * 1000;
const EXPIRY_WARNING_DAYS = 30;

/**
 * Calendar boundaries are computed in UTC because date-only inputs are stored
 * as UTC midnight by the existing product/purchase forms.
 */
function utcDayBounds(now = new Date(), warningDays = EXPIRY_WARNING_DAYS) {
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return {
    todayUtc,
    warningEndUtc: todayUtc + warningDays * DAY_MS,
  };
}

function toUtcMs(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  const time = date.getTime();
  return Number.isFinite(time) ? time : null;
}

// Phase 6B deliberately has no overdue-alert definitions. The current system
// has no authoritative payment due date, so paymentTerms/gracePeriod/graceDays
// and expectedDelivery must never be turned into fake due dates here.
const ALERT_DEFINITIONS = {
  "inventory:out-of-stock": {
    category: "inventory",
    type: "out-of-stock",
    severity: "critical",
    title: "Out of stock",
  },
  "inventory:critical-stock": {
    category: "inventory",
    type: "critical-stock",
    severity: "critical",
    title: "Critical stock",
  },
  "inventory:low-stock": {
    category: "inventory",
    type: "low-stock",
    severity: "warning",
    title: "Low stock",
  },
  "inventory:expiring-soon": {
    category: "inventory",
    type: "expiring-soon",
    severity: "warning",
    title: "Expiring soon — product-level expiry alert",
  },
  "inventory:expired": {
    category: "inventory",
    type: "expired",
    severity: "critical",
    title: "Expired — product-level expiry alert",
  },
  "customer:near-credit-limit": {
    category: "customer",
    type: "near-credit-limit",
    severity: "warning",
    title: "Near credit limit",
  },
  "customer:credit-limit-exceeded": {
    category: "customer",
    type: "credit-limit-exceeded",
    severity: "critical",
    title: "Credit limit exceeded",
  },
  "customer:outstanding-balance": {
    category: "customer",
    type: "outstanding-balance",
    severity: "info",
    title: "Outstanding balance",
  },
  "customer:remaining-opening-balance": {
    category: "customer",
    type: "remaining-opening-balance",
    severity: "info",
    title: "Remaining opening balance",
  },
  "supplier:outstanding-payable": {
    category: "supplier",
    type: "outstanding-payable",
    severity: "warning",
    title: "Outstanding payable",
  },
  "supplier:remaining-opening-balance": {
    category: "supplier",
    type: "remaining-opening-balance",
    severity: "info",
    title: "Remaining opening balance",
  },
  "sales:pending-approval": {
    category: "sales",
    type: "pending-approval",
    severity: "info",
    title: "Pending approval",
  },
  "sales:processing": {
    category: "sales",
    type: "processing",
    severity: "info",
    title: "Processing",
  },
  "sales:credit-hold": {
    category: "sales",
    type: "credit-hold",
    severity: "warning",
    title: "Credit hold",
  },
  "purchase:pending-receiving": {
    category: "purchase",
    type: "pending-receiving",
    severity: "info",
    title: "Pending receiving",
  },
  "purchase:partially-received": {
    category: "purchase",
    type: "partially-received",
    severity: "warning",
    title: "Partially received",
  },
  "purchase:delayed-order": {
    category: "purchase",
    type: "delayed-order",
    severity: "warning",
    title: "Delayed order",
  },
};

const ALERT_TYPES = [...new Set(Object.values(ALERT_DEFINITIONS).map((item) => item.type))];

function definitionKey(category, type) {
  return `${category}:${type}`;
}

function getDefinition(category, type) {
  return ALERT_DEFINITIONS[definitionKey(category, type)] || null;
}

module.exports = {
  ALERT_DEFINITIONS,
  ALERT_TYPES,
  CATEGORIES,
  DAY_MS,
  ENTITY_TYPES,
  EXPIRY_WARNING_DAYS,
  SEVERITIES,
  SEVERITY_RANK,
  definitionKey,
  getDefinition,
  toUtcMs,
  utcDayBounds,
};
