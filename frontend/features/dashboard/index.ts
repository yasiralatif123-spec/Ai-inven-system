export { DashboardView } from "./components/DashboardView";
export { useDashboard } from "./hooks/useDashboard";
export { fetchDashboardSnapshot, fetchSaleOrderSummary } from "./services/dashboard.service";
export type {
  ActivityItem,
  ActivityKind,
  ActivityTone,
  DashboardKpis,
  DashboardSnapshot,
  DashboardSources,
  LowStockRow,
  RecentOrder,
  SaleSummaryBucket,
  SaleSummaryKpis,
  SaleSummaryRange,
  SaleSummaryResponse,
  SaleSummaryTopProduct,
  SaleSummaryTrendPoint,
  SalesBucket,
  SalesPeriod,
  SalesPeriodSummary,
} from "./types";
