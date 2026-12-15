"use client";

import { useAlerts } from "../hooks/useAlerts";
import { AlertsHeader } from "./AlertsHeader";
import { AlertsList } from "./AlertsList";

export function AlertsView() {
  const { alerts, total, hasMore, generatedAt, loading, error, refresh } = useAlerts();

  if (loading && alerts.length === 0) {
    return (
      <div className="flex flex-col gap-6" aria-live="polite" aria-busy="true">
        <div className="h-[72px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[120px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[220px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
        <div className="h-[220px] animate-pulse rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel" />
      </div>
    );
  }

  if (error && alerts.length === 0) {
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
      {error ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-error/30 bg-error-container/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between shadow-panel"
        >
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined mt-0.5 text-[20px] text-error" aria-hidden="true">
              error_outline
            </span>
            <div>
              <div className="font-body-medium text-body-medium text-on-surface">{error}</div>
              <p className="font-body-dense text-body-dense text-on-surface-variant">
                Showing the alerts from the last successful check.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={refresh}
            className="h-9 shrink-0 rounded-lg border border-error/40 px-4 font-body-medium text-body-medium text-on-surface transition duration-200 hover:bg-row-hover active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Retry
          </button>
        </div>
      ) : null}

      {loading && alerts.length > 0 ? (
        <div
          role="status"
          className="font-mono-data-sm text-mono-data-sm text-secondary"
          aria-live="polite"
        >
          Refreshing alerts…
        </div>
      ) : null}

      <AlertsHeader total={total} generatedAt={generatedAt} onRefresh={refresh} />
      <AlertsList alerts={alerts} total={total} hasMore={hasMore} />
    </div>
  );
}
