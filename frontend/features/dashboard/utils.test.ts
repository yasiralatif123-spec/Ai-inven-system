import { describe, expect, it } from "vitest";
import type { SalesOrder } from "../sales-orders/types";
import { getSalesKpis } from "../sales-orders/utils";
import { makeOrder, makeProduct } from "../../test/fixtures";
import {
  formatNullableMoney,
  formatPercent,
  formatRsTwo,
  getDashboardKpis,
  getOrderTotals,
  getRecentOrders,
  getSalesBuckets,
  summarizeBuckets,
  toSaleSummaryKpis,
  toSummaryTrendBuckets,
  validateCustomRange,
} from "./utils";
import type { SaleSummaryResponse, SaleSummaryTrendPoint } from "./types";

const NOW = new Date(2026, 11, 2, 12, 0, 0);
const TODAY = new Date(2026, 11, 2, 10, 0, 0);
const YESTERDAY = new Date(2026, 11, 1, 10, 0, 0);
const SEVEN_DAYS_AGO = new Date(2026, 10, 25, 10, 0, 0);
const LAST_YEAR = new Date(2025, 11, 15, 10, 0, 0);
const CUSTOM_PERIOD_PRIOR = new Date(2026, 9, 31, 10, 0, 0);

function priced(
  amount: number,
  outstanding: number,
  overrides: Partial<SalesOrder> = {}
): SalesOrder {
  return makeOrder({
    amount,
    financials: {
      subtotal: amount,
      discount: 0,
      freight: 0,
      total: amount,
      paid: amount - outstanding,
      outstanding,
      dueDate: "",
    },
    ...overrides,
  });
}

describe("dashboard financial KPIs", () => {
  it("excludes cancelled sales from today's sales and the comparison trend", () => {
    const orders = [
      priced(1000, 1000, { id: "SO-ACTIVE-TODAY", createdAt: TODAY.toISOString() }),
      priced(5000, 5000, {
        id: "SO-CANCELLED-TODAY",
        status: "Cancelled",
        createdAt: TODAY.toISOString(),
      }),
      priced(500, 500, { id: "SO-ACTIVE-YESTERDAY", createdAt: YESTERDAY.toISOString() }),
      priced(3000, 3000, {
        id: "SO-CANCELLED-YESTERDAY",
        status: "Cancelled",
        createdAt: YESTERDAY.toISOString(),
      }),
    ];

    const kpis = getDashboardKpis([makeProduct()], orders, NOW);

    expect(kpis.todaySales).toBe(1000);
    expect(kpis.salesChangePct).toBe(100);
  });

  it("excludes cancelled sales from every chart period and bucket summary", () => {
    const activeOrders = [
      priced(1000, 0, { id: "SO-ACTIVE-TODAY", createdAt: TODAY.toISOString() }),
      priced(500, 0, { id: "SO-ACTIVE-WEEK-PRIOR", createdAt: SEVEN_DAYS_AGO.toISOString() }),
      priced(300, 0, { id: "SO-ACTIVE-MONTH-PRIOR", createdAt: LAST_YEAR.toISOString() }),
      priced(
        200,
        0,
        { id: "SO-ACTIVE-CUSTOM-PRIOR", createdAt: CUSTOM_PERIOD_PRIOR.toISOString() }
      ),
    ];
    const cancelledOrders = activeOrders.map((order, index) =>
      priced(9000 + index, 0, {
        id: `${order.id}-CANCELLED`,
        status: "Cancelled",
        createdAt: order.createdAt,
      })
    );

    for (const period of ["daily", "weekly", "monthly", "custom"] as const) {
      const baseline = summarizeBuckets(getSalesBuckets(activeOrders, period, NOW));
      const withCancelled = summarizeBuckets(
        getSalesBuckets([...activeOrders, ...cancelledOrders], period, NOW)
      );

      expect(withCancelled).toEqual(baseline);
      expect(baseline.current).toBeGreaterThan(0);
      expect(baseline.prior).toBeGreaterThan(0);
    }
  });
});

describe("getOrderTotals", () => {
  it("keeps the order-volume count but excludes cancelled orders from outstanding totals", () => {
    const orders = [
      priced(1000, 300, {
        id: "SO-ACTIVE-TODAY",
        createdAt: TODAY.toISOString(),
        dateGroup: "today",
      }),
      priced(5000, 5000, {
        id: "SO-CANCELLED-TODAY",
        status: "Cancelled",
        createdAt: TODAY.toISOString(),
        dateGroup: "today",
      }),
      priced(500, 200, {
        id: "SO-ACTIVE-YESTERDAY",
        createdAt: YESTERDAY.toISOString(),
        dateGroup: "yesterday",
      }),
      priced(3000, 700, {
        id: "SO-CANCELLED-YESTERDAY",
        status: "Cancelled",
        createdAt: YESTERDAY.toISOString(),
        dateGroup: "yesterday",
      }),
    ];

    expect(getOrderTotals(orders, NOW)).toEqual({
      today: 2,
      all: 4,
      outstanding: 500,
      outstandingCount: 2,
    });
  });
});

describe("getRecentOrders", () => {
  it("keeps cancelled orders visible and labels them instead of showing a phantom balance", () => {
    const orders = [
      priced(1000, 400, { id: "SO-ACTIVE", createdAt: TODAY.toISOString() }),
      priced(5000, 5000, {
        id: "SO-CANCELLED",
        status: "Cancelled",
        createdAt: new Date(2026, 11, 2, 12, 0, 0).toISOString(),
      }),
    ];

    const recent = getRecentOrders(orders);

    expect(recent.map((order) => order.id)).toEqual(["SO-CANCELLED", "SO-ACTIVE"]);
    expect(recent[0]).toMatchObject({ status: "Cancelled", terms: "Cancelled" });
    expect(recent[1].terms).toBe("Rs. 400 bal.");
  });
});

describe("empty and consistency cases", () => {
  it("returns zeroed dashboard output for an empty sales list", () => {
    expect(getDashboardKpis([], [], NOW)).toMatchObject({ todaySales: 0, salesChangePct: 0 });
    expect(getOrderTotals([], NOW)).toEqual({
      today: 0,
      all: 0,
      outstanding: 0,
      outstandingCount: 0,
    });
    expect(getRecentOrders([])).toEqual([]);
    expect(
      getSalesBuckets([], "daily", NOW).every(
        (bucket) => bucket.amount === 0 && bucket.priorAmount === 0
      )
    ).toBe(true);
  });

  it("keeps dashboard and Sales & Orders financial totals consistent", () => {
    const orders = [
      priced(1000, 400, {
        id: "SO-ACTIVE",
        createdAt: TODAY.toISOString(),
        dateGroup: "today",
      }),
      priced(5000, 5000, {
        id: "SO-CANCELLED",
        status: "Cancelled",
        createdAt: TODAY.toISOString(),
        dateGroup: "today",
      }),
    ];

    expect(getSalesKpis(orders).totalSalesToday).toBe(
      getDashboardKpis([], orders, NOW).todaySales
    );
    expect(getSalesKpis(orders).pendingCollection).toBe(
      getOrderTotals(orders, NOW).outstanding
    );
  });
});

describe("sales summary display helpers", () => {
  it("formats money with exactly two decimal places in PKR style", () => {
    expect(formatRsTwo(1150)).toBe("Rs. 1,150.00");
    expect(formatRsTwo(1234567.891)).toBe("Rs. 1,234,567.89");
    expect(formatRsTwo(0)).toBe("Rs. 0.00");
  });

  it("renders unknown money as N/A instead of zero", () => {
    expect(formatNullableMoney(null)).toBe("N/A");
    expect(formatNullableMoney(undefined)).toBe("N/A");
    expect(formatNullableMoney(10)).toBe("Rs. 10.00");
  });

  it("formats the profit coverage percentage", () => {
    expect(formatPercent(66.7)).toBe("66.7%");
    expect(formatPercent(0)).toBe("0.0%");
  });

  it("maps the backend summary response into display KPI fields", () => {
    const summary = {
      range: "custom",
      startDate: "2026-12-01",
      endDate: "2026-12-02",
      timezone: "Asia/Karachi",
      totalSales: 1150,
      netSales: 1100,
      totalCost: null,
      totalProfit: 500,
      totalOrders: 2,
      cancelledOrders: 1,
      outstanding: 1700,
      profitEligibleOrders: 1,
      profitCoveragePct: 50,
      trend: [],
      topProducts: [],
    } as SaleSummaryResponse;

    expect(toSaleSummaryKpis(summary)).toEqual({
      totalSales: 1150,
      netSales: 1100,
      totalCost: null,
      totalProfit: 500,
      totalOrders: 2,
      cancelledOrders: 1,
      outstanding: 1700,
      profitEligibleOrders: 1,
      profitCoveragePct: 50,
    });
  });

  it("builds zero-filled trend buckets from backend trend points", () => {
    const trend: SaleSummaryTrendPoint[] = [
      { date: "2026-12-01", totalSales: 100, netSales: 90, totalOrders: 1, totalCost: 40, totalProfit: 50 },
      { date: "2026-12-02", totalSales: 0, netSales: 0, totalOrders: 0, totalCost: null, totalProfit: null },
    ];

    const buckets = toSummaryTrendBuckets(trend, "2026-12-02");
    expect(buckets).toHaveLength(2);
    expect(buckets[0]).toMatchObject({
      key: "2026-12-01",
      totalSales: 100,
      netSales: 90,
      totalOrders: 1,
      totalCost: 40,
      totalProfit: 50,
      isCurrent: false,
    });
    expect(buckets[1]).toMatchObject({
      key: "2026-12-02",
      totalSales: 0,
      netSales: 0,
      totalOrders: 0,
      totalCost: null,
      totalProfit: null,
      isCurrent: true,
    });
  });
});

describe("validateCustomRange", () => {
  it("requires both start and end dates", () => {
    expect(validateCustomRange("", "2026-12-02")).toEqual({
      valid: false,
      error: "Start and end dates are required.",
    });
    expect(validateCustomRange("2026-12-01", "")).toEqual({
      valid: false,
      error: "Start and end dates are required.",
    });
  });

  it("rejects malformed or non real calendar dates", () => {
    expect(validateCustomRange("2026-12-01", "12/02/2026")).toEqual({
      valid: false,
      error: "Dates must be valid calendar dates in YYYY-MM-DD format.",
    });
    expect(validateCustomRange("2026-02-30", "2026-03-01")).toEqual({
      valid: false,
      error: "Dates must be valid calendar dates in YYYY-MM-DD format.",
    });
  });

  it("rejects end dates earlier than start dates", () => {
    expect(validateCustomRange("2026-12-03", "2026-12-02")).toEqual({
      valid: false,
      error: "End date cannot be earlier than start date.",
    });
  });

  it("rejects ranges wider than 366 calendar days", () => {
    const result = validateCustomRange("2025-01-01", "2026-01-02");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Range cannot exceed 366 calendar days.");
  });

  it("accepts a 366 day range and rejects a 367 day range", () => {
    expect(validateCustomRange("2025-01-01", "2026-01-01").valid).toBe(true);
    expect(validateCustomRange("2025-01-01", "2026-01-02").valid).toBe(false);
  });
});
