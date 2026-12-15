import { formatAlertCount, formatAlertTime } from "../utils";

export function AlertsHeader({
  total,
  generatedAt,
  onRefresh,
}: {
  total: number;
  generatedAt: string | null;
  onRefresh: () => void;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-headline-xl text-headline-xl tracking-tight text-on-surface">
            Notifications
          </span>
          <span className="rounded-md border border-outline-variant bg-surface-container px-2.5 py-1 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
            {formatAlertCount(total)} total alerts
          </span>
        </div>
        <div className="mt-1 font-body-default text-body-default text-on-surface-variant">
          Backend-authoritative alerts · newest first within each severity
        </div>
        {generatedAt ? (
          <div className="mt-2 font-mono-data-sm text-mono-data-sm text-secondary">
            Last checked {formatAlertTime(generatedAt)}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onRefresh}
        className="flex h-9 items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 font-body-medium text-body-medium text-on-surface transition duration-200 hover:border-border hover:bg-row-hover active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="material-symbols-outlined text-[18px] text-primary">refresh</span>
        <span>Refresh</span>
      </button>
    </div>
  );
}
