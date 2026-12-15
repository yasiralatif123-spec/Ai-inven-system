"use client";

import { DashboardKpis } from "./DashboardKpis";
import { SalesOverview } from "./SalesOverview";
import { SalesSummaryFilters } from "./SalesSummaryFilters";
import { TopProductsPanel } from "./TopProductsPanel";
import type { SaleSummaryRange, SaleSummaryResponse } from "../types";

type SalesSummarySectionProps = {
  summary: SaleSummaryResponse | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
  range: SaleSummaryRange;
  timezone: string | null;
  customStartDate: string;
  customEndDate: string;
  onRangeChange: (range: SaleSummaryRange) => void;
  onCustomDatesChange: (startDate: string, endDate: string) => void;
  onApplyCustomDates: (startDate: string, endDate: string) => void;
};

export function SalesSummarySection({
  summary,
  loading,
  error,
  reload,
  range,
  timezone,
  customStartDate,
  customEndDate,
  onRangeChange,
  onCustomDatesChange,
  onApplyCustomDates,
}: SalesSummarySectionProps) {
  const filters = (
    <SalesSummaryFilters
      range={range}
      timezone={timezone}
      customStartDate={customStartDate}
      customEndDate={customEndDate}
      onRangeChange={onRangeChange}
      onCustomDatesChange={onCustomDatesChange}
      onApplyCustomDates={onApplyCustomDates}
    />
  );

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        {filters}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex min-h-[136px] animate-pulse flex-col justify-between rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel"
            >
              <div className="h-3 w-24 rounded bg-surface-container-high" />
              <div className="mt-3 h-8 w-32 rounded bg-surface-container-high" />
              <div className="mt-3 h-3 w-40 rounded bg-surface-container-high" />
            </div>
          ))}
        </div>
        <div className="h-[320px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[200px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-6">
        {filters}
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-8 text-center shadow-panel">
          <span className="material-symbols-outlined text-[32px] text-error">error_outline</span>
          <div className="font-body-medium text-body-medium text-on-surface">{error}</div>
          <p className="max-w-sm font-body-dense text-body-dense text-on-surface-variant">
            Sales, cost and profit summaries are loaded from the backend.
          </p>
          <button
            type="button"
            onClick={reload}
            className="h-9 rounded-lg bg-primary px-5 font-body-medium text-body-medium text-on-primary transition duration-200 hover:bg-primary-hover active:translate-y-px active:bg-primary-hover/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="flex flex-col gap-6">
        {filters}
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-8 text-center shadow-panel">
          <div className="font-body-medium text-body-medium text-on-surface">No sales summary yet.</div>
          <p className="max-w-sm font-body-dense text-body-dense text-on-surface-variant">
            {range === "custom"
              ? "Pick a start and end date to view the sales summary."
              : "Sales for this period will appear once orders are recorded."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 text-on-surface">
      {filters}
      <DashboardKpis summary={summary} />
      <SalesOverview summary={summary} />
      <TopProductsPanel products={summary.topProducts} />
    </div>
  );
}
