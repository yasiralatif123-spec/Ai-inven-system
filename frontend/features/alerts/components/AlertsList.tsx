import type { AlertItem } from "../types";
import { formatAlertCount } from "../utils";
import { AlertItemCard } from "./AlertItemCard";

export function AlertsList({
  alerts,
  total,
  hasMore,
}: {
  alerts: AlertItem[];
  total: number;
  hasMore: boolean;
}) {
  if (alerts.length === 0) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-8 text-center shadow-panel">
        <span className="material-symbols-outlined text-[32px] text-success">check_circle</span>
        <div className="font-body-medium text-body-medium font-semibold text-on-surface">
          No alerts right now
        </div>
        <p className="max-w-sm font-body-dense text-body-dense text-on-surface-variant">
          Stock, credit, receiving, and order alerts are recomputed from current business data.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel">
        {alerts.map((alert) => (
          <AlertItemCard key={alert.id} alert={alert} />
        ))}
      </div>

      {hasMore ? (
        <div className="rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 font-body-dense text-body-dense text-on-surface-variant">
          Showing {formatAlertCount(alerts.length)} of {formatAlertCount(total)} alerts. The API
          returns at most 200 alerts per request.
        </div>
      ) : null}
    </div>
  );
}
