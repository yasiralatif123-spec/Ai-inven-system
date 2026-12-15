import type { AlertCategory, AlertEntityType, AlertSeverity } from "./types";

export const SEVERITY_LABELS: Record<AlertSeverity, string> = {
  critical: "Critical",
  warning: "Warning",
  info: "Info",
};

export const SEVERITY_TONES: Record<AlertSeverity, string> = {
  critical: "border-error-border bg-error-container/60 text-error",
  warning: "border-warning-border bg-warning-container text-warning",
  info: "border-primary/20 bg-primary-container/60 text-primary",
};

export const CATEGORY_LABELS: Record<AlertCategory, string> = {
  inventory: "Inventory",
  customer: "Customer",
  supplier: "Supplier",
  sales: "Sales",
  purchase: "Purchase",
  other: "Other",
};

export const CATEGORY_ICONS: Record<AlertCategory, string> = {
  inventory: "inventory_2",
  customer: "person",
  supplier: "local_shipping",
  sales: "receipt_long",
  purchase: "shopping_cart",
  other: "notifications",
};

export const ENTITY_LABELS: Record<AlertEntityType, string> = {
  product: "Product",
  customer: "Customer",
  supplier: "Supplier",
  "sale-order": "Sale order",
  purchase: "Purchase",
  other: "Record",
};

export const METRIC_LABELS: Record<string, string> = {
  currentStock: "Stock",
  reorderThreshold: "Reorder",
  expiryDate: "Expiry",
  unit: "Unit",
  outstanding: "Outstanding",
  creditLimit: "Limit",
  availableCredit: "Available",
  exceededAmount: "Over limit",
  utilizationPercentage: "Utilization",
  creditExposurePercent: "Exposure",
  creditStatus: "Credit",
  openingBalance: "Opening balance",
  remainingOpeningBalance: "Remaining opening",
  openingBalancePaid: "Opening paid",
  purchasePayable: "Payables",
  totalPayable: "Total payable",
  status: "Status",
  paymentStatus: "Payment",
  itemCount: "Items",
  expectedDelivery: "Expected",
  customerName: "Customer",
  supplierName: "Supplier",
};

export const CURRENCY_METRIC_KEYS = new Set([
  "openingBalance",
  "openingBalancePaid",
  "remainingOpeningBalance",
  "outstanding",
  "creditLimit",
  "availableCredit",
  "exceededAmount",
  "purchasePayable",
  "totalPayable",
]);

export const PERCENT_METRIC_KEYS = new Set([
  "creditExposurePercent",
  "utilizationPercentage",
]);

export const DATE_METRIC_KEYS = new Set(["expiryDate", "expectedDelivery"]);

export const ACTION_LABELS: Record<AlertEntityType, string | null> = {
  product: "View product",
  customer: "View customer",
  supplier: "View supplier",
  "sale-order": "View sale order",
  purchase: "View purchase",
  other: null,
};
