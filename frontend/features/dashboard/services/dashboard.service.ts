import { apiFetch } from "../../../app/lib/api";
import { fetchInventoryProducts, fetchStockMovements } from "../../../app/inventory/services/inventory.service";
import { fetchSaleOrders } from "../../sales-orders/services/sale-order.service";
import { fetchSuppliers } from "../../suppliers/services/supplier.service";
import type { DashboardSnapshot, SaleSummaryResponse, SaleSummaryRange, SalesPeriod } from "../types";
import {
  getActivityItems,
  getDashboardKpis,
  getLowStockRows,
  getOrderTotals,
  getRecentOrders,
  getSalesBuckets,
  summarizeBuckets,
} from "../utils";

const PERIODS: SalesPeriod[] = ["daily", "weekly", "monthly", "custom"];

async function readJson(response: Response) {
  return response.json().catch(() => ({}));
}

function assertOk(response: Response, data: { message?: string }, fallback: string) {
  if (!response.ok) {
    throw new Error(data?.message || fallback);
  }
}

export async function fetchSaleOrderSummary(
  range: SaleSummaryRange,
  startDate?: string,
  endDate?: string
): Promise<SaleSummaryResponse> {
  const params = new URLSearchParams({ range });
  if (range === "custom" && startDate && endDate) {
    params.set("startDate", startDate);
    params.set("endDate", endDate);
  }
  const response = await apiFetch(`/api/sale-orders/summary?${params.toString()}`);
  const data = await readJson(response);
  assertOk(response, data, "Failed to load sales summary");
  return data as SaleSummaryResponse;
}

export async function fetchDashboardSnapshot(now = new Date()): Promise<DashboardSnapshot> {
  const [products, movements, orders, suppliers] = await Promise.all([
    fetchInventoryProducts(),
    fetchStockMovements(),
    fetchSaleOrders(),
    fetchSuppliers(),
  ]);

  const charts = PERIODS.reduce(
    (result, period) => {
      result[period] = getSalesBuckets(orders, period, now);
      return result;
    },
    {} as DashboardSnapshot["charts"]
  );

  const chartSummaries = PERIODS.reduce(
    (result, period) => {
      result[period] = summarizeBuckets(charts[period]);
      return result;
    },
    {} as DashboardSnapshot["chartSummaries"]
  );

  return {
    kpis: getDashboardKpis(products, orders, now),
    charts,
    chartSummaries,
    recentOrders: getRecentOrders(orders),
    orderTotals: getOrderTotals(orders, now),
    lowStock: getLowStockRows(products),
    activity: getActivityItems(products, movements, orders, suppliers, now),
    sources: {
      products: products.length,
      movements: movements.length,
      orders: orders.length,
      suppliers: suppliers.length,
      generatedAt: now.toLocaleTimeString("en-PK", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      dateLabel: now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    },
  };
}
