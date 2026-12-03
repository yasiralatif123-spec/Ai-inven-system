import { formatNumber } from "../../../app/inventory/utils";
import { formatNullableMoney, formatPercent, formatRsTwo, toSaleSummaryKpis } from "../utils";
import type { SaleSummaryResponse } from "../types";

type DashboardKpisProps = {
  summary: SaleSummaryResponse;
};

function KpiCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "primary" | "error";
}) {
  const valueClass =
    tone === "error" ? "text-error" : tone === "primary" ? "text-primary" : "text-on-surface";
  return (
    <div className="flex min-h-[136px] flex-col justify-between rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel transition duration-200 hover:border-border">
      <div className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
        {label}
      </div>
      <div className={`mt-2 font-metric-display text-metric-display font-semibold tracking-tight ${valueClass}`}>
        {value}
      </div>
      {hint ? (
        <div className="mt-2 font-mono-data text-mono-data text-on-surface-variant">{hint}</div>
      ) : null}
    </div>
  );
}

export function DashboardKpis({ summary }: DashboardKpisProps) {
  const kpis = toSaleSummaryKpis(summary);
  const profitCoverage = formatPercent(kpis.profitCoveragePct);
  const profitTone = kpis.totalOrders > 0 && kpis.profitCoveragePct < 100 ? "error" : "default";

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        label="Total Sales"
        value={formatRsTwo(kpis.totalSales)}
        hint="Freight included"
      />
      <KpiCard
        label="Net Sales"
        value={formatRsTwo(kpis.netSales)}
        hint="Freight excluded"
      />
      <KpiCard
        label="Total Cost"
        value={formatNullableMoney(kpis.totalCost)}
        hint={
          kpis.totalCost === null
            ? "N/A · no profit-eligible orders"
            : `Coverage ${kpis.profitCoveragePct.toFixed(1)}%`
        }
      />
      <KpiCard
        label="Total Profit"
        value={formatNullableMoney(kpis.totalProfit)}
        tone={kpis.totalProfit === null ? "default" : kpis.totalProfit < 0 ? "error" : "primary"}
      />
      <KpiCard label="Total Orders" value={formatNumber(kpis.totalOrders)} hint={`${kpis.profitEligibleOrders} costed`} />
      <KpiCard label="Cancelled Orders" value={formatNumber(kpis.cancelledOrders)} hint="Excluded from sales" />
      <KpiCard label="All-time Outstanding" value={formatRsTwo(kpis.outstanding)} hint="Across all non-cancelled orders" />
      <KpiCard
        label="Profit Coverage"
        value={profitCoverage}
        hint={`${kpis.profitEligibleOrders}/${kpis.totalOrders} orders costed`}
        tone={profitTone}
      />
    </section>
  );
}
