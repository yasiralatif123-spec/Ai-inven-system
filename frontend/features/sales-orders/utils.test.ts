import { describe, expect, it } from "vitest";
import { makeOrder } from "../../test/fixtures";
import {
  filterOrders,
  getSalesKpis,
  getStatusCounts,
  ordersToCsv,
} from "./utils";

function todayOrder(overrides: Parameters<typeof makeOrder>[0]) {
  return makeOrder({ dateGroup: "today", createdAt: new Date(2026, 11, 2, 10, 0, 0).toISOString(), ...overrides });
}

describe("getSalesKpis", () => {
  it("includes active sales in today's sales and pending collection", () => {
    const orders = [
      todayOrder({
        id: "SO-ACTIVE",
        amount: 1000,
        financials: {
          subtotal: 1000,
          discount: 0,
          freight: 0,
          total: 1000,
          paid: 600,
          outstanding: 400,
          dueDate: "",
        },
      }),
    ];

    const kpis = getSalesKpis(orders);

    expect(kpis.totalSalesToday).toBe(1000);
    expect(kpis.todayOrders).toBe(1);
    expect(kpis.pendingCollection).toBe(400);
    expect(kpis.cancelled).toBe(0);
  });

  it("excludes cancelled sales from financial totals but keeps the order-volume count and cancelled count", () => {
    const orders = [
      todayOrder({
        id: "SO-ACTIVE",
        amount: 1000,
        financials: {
          subtotal: 1000,
          discount: 0,
          freight: 0,
          total: 1000,
          paid: 600,
          outstanding: 400,
          dueDate: "",
        },
      }),
      todayOrder({
        id: "SO-CANCELLED",
        status: "Cancelled",
        amount: 5000,
        financials: {
          subtotal: 5000,
          discount: 0,
          freight: 0,
          total: 5000,
          paid: 0,
          outstanding: 5000,
          dueDate: "",
        },
      }),
    ];

    const kpis = getSalesKpis(orders);

    expect(kpis.totalSalesToday).toBe(1000);
    expect(kpis.pendingCollection).toBe(400);
    expect(kpis.todayOrders).toBe(2);
    expect(kpis.cancelled).toBe(1);
  });

  it("handles every status except cancelled in financial totals while keeping status counts correct", () => {
    const statuses = [
      "Pending Approval",
      "Processing",
      "Packed",
      "Dispatched",
      "Delivered",
      "Credit Hold",
      "Cancelled",
    ] as const;
    const orders = statuses.map((status, index) => {
      const amount = status === "Cancelled" ? 7000 : (index + 1) * 100;
      const settled = status === "Dispatched" || status === "Delivered";
      const outstanding = status === "Cancelled" ? 7000 : settled ? 0 : amount;

      return todayOrder({
        id: `SO-${index + 1}`,
        status,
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
      });
    });

    const kpis = getSalesKpis(orders);

    expect(kpis.totalSalesToday).toBe(2100);
    expect(kpis.pendingCollection).toBe(1200);
    expect(kpis.todayOrders).toBe(7);
    expect(kpis.awaitingPacking).toBe(2);
    expect(kpis.pendingAction).toBe(4);
    expect(kpis.dispatched).toBe(1);
    expect(kpis.completed).toBe(1);
    expect(kpis.creditHold).toBe(1);
    expect(kpis.cancelled).toBe(1);
  });

  it("returns zeroed KPIs for an empty sales list", () => {
    expect(getSalesKpis([])).toEqual({
      totalSalesToday: 0,
      todayOrders: 0,
      awaitingPacking: 0,
      pendingAction: 0,
      pendingCollection: 0,
      completed: 0,
      dispatched: 0,
      creditHold: 0,
      cancelled: 0,
    });
  });

  it("does not let a cancelled order from yesterday affect today's financial KPIs", () => {
    const orders = [
      todayOrder({
        id: "SO-ACTIVE",
        amount: 1000,
        financials: {
          subtotal: 1000,
          discount: 0,
          freight: 0,
          total: 1000,
          paid: 0,
          outstanding: 1000,
          dueDate: "",
        },
      }),
      todayOrder({
        id: "SO-CANCELLED-YESTERDAY",
        status: "Cancelled",
        dateGroup: "yesterday",
        createdAt: new Date(2026, 11, 1, 10, 0, 0).toISOString(),
        amount: 9000,
        financials: {
          subtotal: 9000,
          discount: 0,
          freight: 0,
          total: 9000,
          paid: 0,
          outstanding: 9000,
          dueDate: "",
        },
      }),
    ];

    const kpis = getSalesKpis(orders);

    expect(kpis.totalSalesToday).toBe(1000);
    expect(kpis.todayOrders).toBe(1);
    expect(kpis.pendingCollection).toBe(1000);
    expect(kpis.cancelled).toBe(1);
  });
});

describe("sales history preservation", () => {
  const orders = [
    todayOrder({ id: "SO-ACTIVE", status: "Processing" }),
    todayOrder({ id: "SO-CANCELLED", status: "Cancelled" }),
  ];

  it("keeps cancelled orders in status counts", () => {
    const counts = getStatusCounts(orders);

    expect(counts["All Orders"]).toBe(2);
    expect(counts.Cancelled).toBe(1);
  });

  it("keeps cancelled orders in the Cancelled filter and CSV export", () => {
    const filtered = filterOrders(orders, {
      query: "",
      status: "Cancelled",
      payment: "all",
      date: "all",
      hub: "all",
    });

    expect(filtered.map((order) => order.id)).toEqual(["SO-CANCELLED"]);
    expect(ordersToCsv(orders)).toContain("SO-CANCELLED");
    expect(ordersToCsv(orders)).toContain("Cancelled");
  });
});
