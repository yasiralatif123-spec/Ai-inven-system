"use client";

import { useAlerts } from "../hooks/useAlerts";
import { AlertsHeader } from "./AlertsHeader";
import { AlertsList } from "./AlertsList";

export function AlertsView() {
  const { alerts, total, hasMore, generatedAt, loading, error, refresh } = useAlerts();

  if (loading) {
    return (
      <div className="flex flex-col gap-6" aria-live="polite" aria-busy="true">
        <div className="h-[72px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[120px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[220px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[220px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-8 text-center shadow-panel">
        <span className="material-symbols-outlined text-[32px] text-error">error_outline</span>
        <div className="font-body-medium text-body-medium text-on-surface">{error}</div>
        <p className="max-w-sm font-body-dense text-body-dense text-on-surface-variant">
          Alerts are read from the tenant-scoped alerts API. Nothing is written when loading them.
        </p>
        <button
          type="button"
          onClick={refresh}
          className="h-9 rounded-lg bg-primary px-5 font-body-medium text-body-medium text-on-primary transition duration-200 hover:bg-primary-hover active:translate-y-px active:bg-primary-hover/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 text-on-surface">
      <AlertsHeader total={total} generatedAt={generatedAt} onRefresh={refresh} />
      <AlertsList alerts={alerts} total={total} hasMore={hasMore} />
    </div>
  );
}
