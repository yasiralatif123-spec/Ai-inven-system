import type { Product } from "../app/products/types";
import type { SalesOrder } from "../features/sales-orders/types";

const DEFAULT_CREATED_AT = new Date(2026, 11, 2, 10, 0, 0).toISOString();

export function makeOrder(overrides: Partial<SalesOrder> = {}): SalesOrder {
  const total = overrides.financials?.total ?? overrides.amount ?? 1000;
  const outstanding = overrides.financials?.outstanding ?? total;
  const financials = {
    subtotal: total,
    discount: 0,
    freight: 0,
    total,
    paid: total - outstanding,
    outstanding,
    dueDate: "",
    ...overrides.financials,
  };

  return {
    id: "SO-QA-1",
    time: "10:00",
    dateGroup: "today",
    customerId: null,
    customer: "QA Customer",
    location: "Lahore",
    phone: "0300-0000000",
    hub: "Lahore Central Depot",
    skuCount: 1,
    unitCount: 1,
    paymentStatus: outstanding > 0 ? (outstanding < total ? "partial" : "unpaid") : "paid",
    paymentLabel: outstanding > 0 ? "Unpaid" : "Paid",
    paymentMethod: "Cash",
    status: "Pending Approval",
    createdBy: "QA",
    createdAt: DEFAULT_CREATED_AT,
    bay: "Counter",
    items: [],
    ...overrides,
    amount: overrides.amount ?? financials.total,
    financials,
  };
}

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    _id: "product-qa-1",
    title: "QA Product",
    sku: "QA-SKU-1",
    category: "General",
    brand: "QA Brand",
    purchasePrice: 100,
    openingStock: 10,
    catalogStatus: "active",
    createdAt: DEFAULT_CREATED_AT,
    ...overrides,
  };
}
