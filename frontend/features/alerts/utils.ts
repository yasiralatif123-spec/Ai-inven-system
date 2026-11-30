import {
  ACTION_LABELS,
  CURRENCY_METRIC_KEYS,
  DATE_METRIC_KEYS,
  METRIC_LABELS,
  PERCENT_METRIC_KEYS,
} from "./constants";
import type {
  AlertCategory,
  AlertEntityType,
  AlertItem,
  AlertMetadata,
  AlertSeverity,
} from "./types";

const CATEGORY_VALUES: AlertCategory[] = [
  "inventory",
  "customer",
  "supplier",
  "sales",
  "purchase",
  "other",
];

const ENTITY_VALUES: AlertEntityType[] = [
  "product",
  "customer",
  "supplier",
  "sale-order",
  "purchase",
  "other",
];

const SEVERITY_VALUES: AlertSeverity[] = ["critical", "warning", "info"];

const STOCK_PURCHASE_ALERT_TYPES = new Set([
  "low-stock",
  "critical-stock",
  "out-of-stock",
]);

export type AlertMetric = {
  label: string;
  value: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringOr(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function normalizeCategory(value: unknown): AlertCategory {
  return typeof value === "string" && CATEGORY_VALUES.includes(value as AlertCategory)
    ? (value as AlertCategory)
    : "other";
}

function normalizeEntityType(value: unknown): AlertEntityType {
  return typeof value === "string" && ENTITY_VALUES.includes(value as AlertEntityType)
    ? (value as AlertEntityType)
    : "other";
}

function normalizeSeverity(value: unknown): AlertSeverity {
  return typeof value === "string" && SEVERITY_VALUES.includes(value as AlertSeverity)
    ? (value as AlertSeverity)
    : "info";
}

export function toAlert(value: unknown): AlertItem | null {
  if (!isRecord(value)) return null;

  const id = stringOr(value.id);
  if (!id) return null;

  const metadata: AlertMetadata = isRecord(value.metadata)
    ? { ...(value.metadata as AlertMetadata) }
    : {};

  return {
    id,
    businessId: typeof value.businessId === "string" ? value.businessId : null,
    category: normalizeCategory(value.category),
    type: stringOr(value.type),
    severity: normalizeSeverity(value.severity),
    title: stringOr(value.title, "Alert"),
    message: stringOr(value.message),
    entityType: normalizeEntityType(value.entityType),
    entityId: stringOr(value.entityId),
    entityName: typeof value.entityName === "string" && value.entityName.length > 0
      ? value.entityName
      : null,
    metadata,
    generatedAt: stringOr(value.generatedAt),
  };
}

export function formatAlertCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatMetricNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

function formatCurrency(value: number): string {
  return `Rs. ${value.toLocaleString("en-PK", { maximumFractionDigits: 2 })}`;
}

function formatPercentage(value: number): string {
  return `${value.toLocaleString("en-US", { maximumFractionDigits: 1 })}%`;
}

/** Deterministic UTC formatting avoids server/client timezone drift during hydration. */
export function formatAlertTime(value: string | null | undefined): string {
  if (!value) return "time unavailable";

  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return "time unavailable";

  const iso = parsed.toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;
}

export function getSourceUpdatedAt(alert: AlertItem): string | null {
  const value = alert.metadata.sourceUpdatedAt;
  return typeof value === "string" ? value : null;
}

function humanizeMetricKey(key: string): string {
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function formatMetricValue(key: string, value: unknown): string {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "—";
    if (CURRENCY_METRIC_KEYS.has(key)) return formatCurrency(value);
    if (PERCENT_METRIC_KEYS.has(key)) return formatPercentage(value);
    return formatMetricNumber(value);
  }

  if (typeof value === "string" && value.trim()) {
    if (!DATE_METRIC_KEYS.has(key)) return value;
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) ? parsed.toISOString().slice(0, 10) : value;
  }

  return "—";
}

function isDisplayableMetric(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return typeof value === "number" && Number.isFinite(value);
}

const MONGO_ID_PATTERN = /^[a-f\d]{24}$/i;

function isMongoObjectId(value: string): boolean {
  return MONGO_ID_PATTERN.test(value);
}

function metadataCount(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "string" && !value.trim()) return null;
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 0) return null;
  return Math.trunc(numeric);
}

export function getAlertEntityLabel(alert: AlertItem): string | null {
  if (alert.entityName) return alert.entityName;
  if (
    (alert.entityType === "sale-order" || alert.entityType === "purchase") &&
    alert.entityId &&
    !isMongoObjectId(alert.entityId)
  ) {
    return alert.entityId;
  }
  return null;
}

export function getAlertReference(alert: AlertItem): string | null {
  if (!alert.entityId || isMongoObjectId(alert.entityId)) return null;
  if (alert.entityId === alert.entityName) return null;
  return alert.entityId;
}

export function getAlertHref(alert: AlertItem): string | null {
  const id = alert.entityId;
  if (!id) return null;

  switch (alert.entityType) {
    case "product":
      return `/products?product=${encodeURIComponent(id)}`;
    case "customer":
      return `/customers/${encodeURIComponent(id)}`;
    case "supplier":
      return `/suppliers/${encodeURIComponent(id)}`;
    case "sale-order":
      return `/sales-orders?order=${encodeURIComponent(id)}`;
    case "purchase":
      return `/purchases?purchase=${encodeURIComponent(id)}`;
    default:
      return null;
  }
}

export function getAlertPurchaseHref(alert: AlertItem): string | null {
  if (
    alert.entityType !== "product" ||
    !alert.entityId ||
    !STOCK_PURCHASE_ALERT_TYPES.has(alert.type)
  ) {
    return null;
  }

  const params = new URLSearchParams({
    product: alert.entityId,
    lowStock: "1",
  });

  const stock = metadataCount(alert.metadata.currentStock);
  if (stock !== null) params.set("stock", String(stock));

  const threshold = metadataCount(alert.metadata.reorderThreshold);
  if (threshold !== null && threshold > 0 && threshold >= (stock ?? 0)) {
    params.set("quantity", String(Math.max(1, threshold - (stock ?? 0))));
  }

  return `/purchases/create?${params.toString()}`;
}

export function getAlertActionLabel(alert: AlertItem): string | null {
  return ACTION_LABELS[alert.entityType];
}

const CATEGORY_METRIC_PRIORITY: Record<AlertCategory, string[]> = {
  inventory: ["currentStock", "reorderThreshold", "unit", "expiryDate"],
  customer: [
    "outstanding",
    "creditLimit",
    "utilizationPercentage",
    "creditExposurePercent",
    "availableCredit",
    "exceededAmount",
    "remainingOpeningBalance",
    "openingBalancePaid",
  ],
  supplier: [
    "totalPayable",
    "outstanding",
    "purchasePayable",
    "remainingOpeningBalance",
    "openingBalancePaid",
  ],
  sales: ["status", "paymentStatus", "outstanding", "customerName"],
  purchase: ["status", "itemCount", "expectedDelivery", "supplierName"],
  other: [],
};

const TYPE_METRIC_PRIORITY: Record<string, string[]> = {
  "customer:near-credit-limit": [
    "utilizationPercentage",
    "creditLimit",
    "outstanding",
    "availableCredit",
  ],
  "customer:credit-limit-exceeded": [
    "exceededAmount",
    "outstanding",
    "creditLimit",
    "utilizationPercentage",
  ],
  "customer:outstanding-balance": [
    "outstanding",
    "remainingOpeningBalance",
    "creditLimit",
    "utilizationPercentage",
  ],
  "customer:remaining-opening-balance": [
    "remainingOpeningBalance",
    "outstanding",
    "openingBalancePaid",
  ],
};

function metricPriority(alert: AlertItem): string[] {
  return (
    TYPE_METRIC_PRIORITY[`${alert.category}:${alert.type}`] ??
    CATEGORY_METRIC_PRIORITY[alert.category] ??
    []
  );
}

export function getAlertMetrics(alert: AlertItem): AlertMetric[] {
  const available = new Map(
    Object.entries(alert.metadata).filter(
      ([key, value]) => key !== "sourceUpdatedAt" && isDisplayableMetric(value)
    )
  );
  const ordered: Array<[string, unknown]> = [];

  for (const key of metricPriority(alert)) {
    if (!available.has(key)) continue;
    ordered.push([key, available.get(key)]);
    available.delete(key);
  }
  for (const entry of available.entries()) {
    ordered.push(entry);
  }

  return ordered.slice(0, 4).map(([key, value]) => ({
    label: METRIC_LABELS[key] ?? humanizeMetricKey(key),
    value: formatMetricValue(key, value),
  }));
}
