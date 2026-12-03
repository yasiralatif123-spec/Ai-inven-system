"use client";

import { useDashboard } from "../hooks/useDashboard";
import { CriticalLowStock } from "./CriticalLowStock";
import { SalesSummarySection } from "./SalesSummarySection";
import { DashboardQuickActions } from "./DashboardQuickActions";
import { OperationalActivity } from "./OperationalActivity";
import { RecentOrders } from "./RecentOrders";
import { DataSourceStrip } from "./DataSourceStrip";

export function DashboardView() {
  const {
    snapshot,
    loading,
    error,
    reload,
    summary,
    summaryLoading,
    summaryError,
    summaryRange,
    summaryCustomStartDate,
    summaryCustomEndDate,
    handleRangeChange,
    handleCustomDatesChange,
    handleApplyCustomDates,
  } = useDashboard();

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="h-[56px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[120px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[320px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[380px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
      </div>
    );
  }

  if (error || !snapshot) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-8 text-center shadow-panel">
        <span className="material-symbols-outlined text-[32px] text-error">error_outline</span>
        <div className="font-body-medium text-body-medium text-on-surface">
          {error || "Dashboard data is unavailable."}
        </div>
        <p className="max-w-sm font-body-dense text-body-dense text-on-surface-variant">
          Products, stock movements, sale orders, and suppliers are loaded from the backend.
        </p>
        <button
          type="button"
          onClick={reload}
          className="h-9 rounded-lg bg-primary px-5 font-body-medium text-body-medium text-on-primary transition duration-200 hover:bg-primary-hover active:translate-y-px active:bg-primary-hover/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 text-on-surface">
      <DashboardQuickActions sources={snapshot.sources} />
      <SalesSummarySection
        summary={summary}
        loading={summaryLoading}
        error={summaryError}
        reload={reload}
        range={summaryRange}
        timezone={summary?.timezone ?? null}
        customStartDate={summaryCustomStartDate}
        customEndDate={summaryCustomEndDate}
        onRangeChange={handleRangeChange}
        onCustomDatesChange={handleCustomDatesChange}
        onApplyCustomDates={handleApplyCustomDates}
      />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <RecentOrders orders={snapshot.recentOrders} totals={snapshot.orderTotals} />
        <CriticalLowStock rows={snapshot.lowStock} />
      </section>

      <OperationalActivity items={snapshot.activity} />
      <DataSourceStrip sources={snapshot.sources} />
    </div>
  );
}
