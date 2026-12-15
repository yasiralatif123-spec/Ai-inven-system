"use client";

import { useState } from "react";
import { formatNumber } from "../../../app/inventory/utils";
import { formatNullableMoney, formatPercent, formatRsTwo, toSaleSummaryKpis } from "../utils";
import type { SaleSummaryResponse } from "../types";
import { ProfitDetailDialog } from "./ProfitDetailDialog";

type DashboardKpisProps = {
  summary: SaleSummaryResponse;
};

function KpiCard({
  label,
  value,
  hint,
  tone = "default",
  onClick,
}: {
  label: string;
  value: string;
  hint?: React.ReactNode;
  tone?: "default" | "primary" | "error";
  onClick?: () => void;
}) {
  const valueClass =
    tone === "error" ? "text-error" : tone === "primary" ? "text-primary" : "text-on-surface";
  const clickable = Boolean(onClick);
  const className = `flex min-h-[136px] flex-col justify-between rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 text-left shadow-panel transition duration-200 hover:border-border ${
    clickable
      ? "cursor-pointer hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      : ""
  }`;

  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
          {label}
        </div>
        {clickable ? (
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">
            open_in_new
          </span>
        ) : null}
      </div>
      <div className={`mt-2 font-metric-display text-metric-display font-semibold tracking-tight ${valueClass}`}>
        {value}
      </div>
      {hint ? <div className="mt-2 font-mono-data text-mono-data text-on-surface-variant">{hint}</div> : null}
    </>
  );

  if (clickable) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}

export function DashboardKpis({ summary }: DashboardKpisProps) {
  const [profitDetailOpen, setProfitDetailOpen] = useState(false);
  const kpis = toSaleSummaryKpis(summary);
  const showCoverageIndicator = kpis.totalOrders > 0 && kpis.profitCoveragePct < 100;

  return (
    <>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Total Sales"
          value={formatRsTwo(kpis.totalSales)}
          hint="Freight included"
        />
        <KpiCard
          label="Total Profit"
          value={formatNullableMoney(kpis.totalProfit)}
          tone={kpis.totalProfit === null ? "default" : kpis.totalProfit < 0 ? "error" : "primary"}
          onClick={() => setProfitDetailOpen(true)}
          hint={
            showCoverageIndicator ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-error-container/50 px-2 py-0.5 font-mono-data-sm text-mono-data-sm text-error">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">info</span>
                Coverage {formatPercent(kpis.profitCoveragePct)} ({kpis.profitEligibleOrders}/{kpis.totalOrders} orders)
              </span>
            ) : (
              "Click for cost, coverage & outstanding details"
            )
          }
        />
        <KpiCard label="Total Orders" value={formatNumber(kpis.totalOrders)} hint={`${kpis.profitEligibleOrders} costed`} />
        <KpiCard label="Cancelled Orders" value={formatNumber(kpis.cancelledOrders)} hint="Excluded from sales" />
      </section>

      {profitDetailOpen ? (
        <ProfitDetailDialog summary={summary} onClose={() => setProfitDetailOpen(false)} />
      ) : null}
    </>
  );
}
