"use client";

import { useEffect } from "react";
import { formatNumber } from "../../../app/inventory/utils";
import { formatNullableMoney, formatPercent, formatRsTwo } from "../utils";
import type { SaleSummaryRange, SaleSummaryResponse } from "../types";

type ProfitDetailDialogProps = {
  summary: SaleSummaryResponse;
  onClose: () => void;
};

function rangeLabel(range: SaleSummaryRange): string {
  switch (range) {
    case "today":
      return "Today";
    case "yesterday":
      return "Yesterday";
    case "last7":
      return "Last 7 Days";
    case "thisMonth":
      return "This Month";
    case "custom":
      return "Custom";
    default:
      return range;
  }
}

function DetailRow({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-outline-variant/70 py-3 last:border-b-0 last:pb-0">
      <div>
        <div className="font-body-medium text-body-medium text-on-surface">{label}</div>
        {hint ? <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">{hint}</div> : null}
      </div>
      <div className="shrink-0 text-right font-mono-data text-mono-data font-medium text-on-surface">{value}</div>
    </div>
  );
}

export function ProfitDetailDialog({ summary, onClose }: ProfitDetailDialogProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const hasIncompleteCostData = summary.totalCost === null || summary.totalProfit === null || summary.profitCoveragePct < 100;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-overlay/50 p-4">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profit-detail-title"
        className="relative w-full max-w-lg rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel"
      >
        <div className="flex items-start justify-between gap-3 border-b border-outline-variant/80 px-5 py-4">
          <div>
            <div id="profit-detail-title" className="font-headline-md text-headline-md text-on-surface">
              Profit Details
            </div>
            <div className="mt-0.5 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
              {rangeLabel(summary.range)} · {summary.startDate} to {summary.endDate} · {summary.timezone}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profit details"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition duration-200 hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="space-y-4 p-5">
          {hasIncompleteCostData ? (
            <div className="rounded-lg border border-error/20 bg-error-container/30 px-3 py-2.5 font-body-dense text-body-dense text-on-surface">
              <span className="font-medium text-error">Incomplete historical cost data.</span>{" "}
              Profit and cost are calculated only for orders with complete cost snapshots. Orders missing cost data are excluded from cost/profit totals.
            </div>
          ) : null}

          <div className="rounded-lg border border-outline-variant/80 bg-surface-container-low px-4">
            <DetailRow
              label="Total Profit"
              value={formatNullableMoney(summary.totalProfit)}
              hint="Selected date range"
            />
            <DetailRow
              label="Total Cost"
              value={formatNullableMoney(summary.totalCost)}
              hint="Selected date range · complete cost snapshots only"
            />
            <DetailRow
              label="Profit Coverage"
              value={formatPercent(summary.profitCoveragePct)}
              hint={`${formatNumber(summary.profitEligibleOrders)}/${formatNumber(summary.totalOrders)} orders costed in selected range`}
            />
            <DetailRow
              label="Profit Eligible Orders"
              value={`${formatNumber(summary.profitEligibleOrders)} / ${formatNumber(summary.totalOrders)}`}
              hint="Orders with complete cost/profit data"
            />
            <DetailRow
              label="All-time Outstanding"
              value={formatRsTwo(summary.outstanding)}
              hint="All-time, independent of the selected date range"
            />
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-outline-variant/80 bg-surface-container-low px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 font-body-medium text-body-medium text-on-surface transition duration-200 hover:border-border hover:bg-row-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
