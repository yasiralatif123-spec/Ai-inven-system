import Link from "next/link";

import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  ENTITY_LABELS,
  SEVERITY_LABELS,
  SEVERITY_TONES,
} from "../constants";
import type { AlertItem } from "../types";
import {
  formatAlertTime,
  getAlertActionLabel,
  getAlertEntityLabel,
  getAlertHref,
  getAlertMetrics,
  getAlertPurchaseHref,
  getAlertReference,
  getSourceUpdatedAt,
} from "../utils";

export function AlertItemCard({ alert }: { alert: AlertItem }) {
  const tone = SEVERITY_TONES[alert.severity];
  const metrics = getAlertMetrics(alert);
  const updatedAt = getSourceUpdatedAt(alert);
  const entityLabel = getAlertEntityLabel(alert);
  const reference = getAlertReference(alert);
  const href = getAlertHref(alert);
  const purchaseHref = getAlertPurchaseHref(alert);
  const actionLabel = getAlertActionLabel(alert);
  const ruleLabel = alert.type ? alert.type.replace(/-/g, " ") : "rule unavailable";

  return (
    <article className="flex gap-4 p-5 transition-colors hover:bg-surface-container-low">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${tone}`}
        aria-hidden="true"
      >
        <span className="material-symbols-outlined text-[20px]">
          {CATEGORY_ICONS[alert.category]}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded border px-2 py-0.5 font-label-caps text-label-caps uppercase tracking-wider ${tone}`}>
            {SEVERITY_LABELS[alert.severity]}
          </span>
          <span className="font-mono-data-sm text-mono-data-sm text-on-surface-variant">
            {CATEGORY_LABELS[alert.category]}
          </span>
          <span className="font-mono-data-sm text-mono-data-sm text-outline-variant">
            {ENTITY_LABELS[alert.entityType]}
          </span>
        </div>

        {entityLabel ? (
          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              {ENTITY_LABELS[alert.entityType]}
            </span>
            <span className="break-words font-body-medium text-body-medium font-semibold text-on-surface">
              {entityLabel}
            </span>
          </div>
        ) : null}

        <h2 className="mt-1 font-body-medium text-body-medium font-semibold text-on-surface">
          {alert.title}
        </h2>
        <p className="mt-1 font-body-default text-body-default text-on-surface-variant">
          {alert.message}
        </p>

        {metrics.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {metrics.map((metric) => (
              <span
                key={metric.label}
                className="inline-flex items-center gap-1 rounded-md border border-outline-variant bg-surface-container px-2 py-1 font-mono-data-sm text-mono-data-sm text-on-surface-variant"
              >
                <span className="text-secondary">{metric.label}</span>
                <span className="font-medium text-on-surface">{metric.value}</span>
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono-data-sm text-mono-data-sm text-secondary">
          <span>Updated {formatAlertTime(updatedAt)}</span>
          <span aria-hidden="true">·</span>
          <span>Checked {formatAlertTime(alert.generatedAt)}</span>
          {reference ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Ref {reference}</span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span className="capitalize">{ruleLabel}</span>
          {purchaseHref || (href && actionLabel) ? (
            <div className="ml-auto flex items-center gap-2">
              {purchaseHref ? (
                <Link
                  href={purchaseHref}
                  aria-label={`Create a purchase for ${entityLabel || "this product"}`}
                  className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-primary px-2.5 font-body-medium text-body-medium font-medium text-on-primary transition duration-200 hover:bg-primary-hover active:translate-y-px active:bg-primary-hover/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    shopping_cart
                  </span>
                  Purchase
                </Link>
              ) : null}
              {href && actionLabel ? (
                <Link
                  href={href}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-body-medium text-body-medium font-medium text-primary transition duration-200 hover:bg-row-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {actionLabel}
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
