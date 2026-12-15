import type { PaymentStatus, SalesOrder } from "../sales-orders/types";
import type { Customer, PaymentTerms } from "./types";

export type CustomerActivity = {
  id: string;
  title: string;
  detail: string;
  date: string;
  tone: "primary" | "neutral" | "warning";
};

const PAYMENT_TERM_LABELS: Record<string, string> = {
  cod: "Cash on Delivery (COD)",
  "7days": "Net 7 Days",
  "15days": "Net 15 Days",
  "30days": "Net 30 Days",
  "45days": "Net 45 Days",
};

export function paymentTermsLabel(terms: PaymentTerms | "" | null | undefined): string {
  if (!terms) return "Not Set";
  const customMatch = /^custom_(\d+)$/.exec(terms);
  if (customMatch) {
    const days = Number(customMatch[1]);
    return `Custom (${days} Day${days === 1 ? "" : "s"})`;
  }
  return PAYMENT_TERM_LABELS[terms] || String(terms);
}

export function formatProfileDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatShortDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export function getCustomerFinancials(customer: Customer) {
  return {
    headroom: customer.creditLimit - customer.outstanding,
    exposure: customer.creditExposurePercent,
    availableCredit: customer.availableCredit,
    creditStatus: customer.creditStatus,
    overLimit: customer.creditLimitExceeded,
    warning: customer.nearCreditLimit || customer.creditLimitExceeded,
  };
}

export function buildCustomerActivity(orders: SalesOrder[]): CustomerActivity[] {
  return orders
    .flatMap((order) => {
      const items = order.items
        .slice(0, 2)
        .map((item) => item.name)
        .join(", ");
      const events: CustomerActivity[] = [];

      if (order.financials.paid > 0) {
        events.push({
          id: `${order.id}-payment`,
          title: `Payment received against ${order.id}`,
          detail: `${order.paymentMethod || "Cash"} · Order total ${order.amount.toLocaleString("en-PK")}`,
          date: order.createdAt,
          tone: "primary",
        });
      }

      events.push({
        id: `${order.id}-status`,
        title: `Order ${order.id} ${order.status.toLowerCase()}`,
        detail: `${order.unitCount} units${items ? ` · ${items}` : ""}`,
        date: order.createdAt,
        tone: order.status === "Delivered" ? "primary" : order.status === "Credit Hold" ? "warning" : "neutral",
      });

      return events;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPaymentBadgeClasses(status: PaymentStatus): string {
  if (status === "paid") {
    return "bg-success-container text-success border-success-border";
  }
  if (status === "partial") {
    return "bg-warning-container text-warning border-warning-border";
  }
  return "bg-error-container text-error border-error-border";
}

export function getFulfillmentBadgeClasses(status: SalesOrder["status"]): string {
  if (status === "Delivered") {
    return "bg-success-container text-success border-success-border";
  }
  if (status === "Credit Hold") {
    return "bg-error-container text-error border-error-border";
  }
  return "bg-surface-container text-on-surface-variant border-outline-variant";
}
