export type AlertSeverity = "critical" | "warning" | "info";

export type AlertCategory =
  | "inventory"
  | "customer"
  | "supplier"
  | "sales"
  | "purchase"
  | "other";

export type AlertEntityType =
  | "product"
  | "customer"
  | "supplier"
  | "sale-order"
  | "purchase"
  | "other";

export type AlertMetadata = {
  sourceUpdatedAt?: string | null;
  openingBalance?: number;
  openingBalancePaid?: number;
  remainingOpeningBalance?: number;
  outstanding?: number;
  creditLimit?: number;
  availableCredit?: number;
  exceededAmount?: number;
  purchasePayable?: number;
  totalPayable?: number;
  utilizationPercentage?: number;
  creditExposurePercent?: number;
  unit?: string;
  customerName?: string | null;
  supplierName?: string | null;
  [key: string]: unknown;
};

export type AlertItem = {
  id: string;
  businessId: string | null;
  category: AlertCategory;
  type: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  entityType: AlertEntityType;
  entityId: string;
  entityName: string | null;
  metadata: AlertMetadata;
  generatedAt: string;
};

export type AlertsResponse = {
  alerts: AlertItem[];
  total: number;
  hasMore: boolean;
  generatedAt: string;
};
