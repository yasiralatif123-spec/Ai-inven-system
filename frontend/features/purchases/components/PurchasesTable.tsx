"use client";

import type { PurchaseRecord, PurchaseStatus } from "../purchaseData";
import { formatRs, formatUnitPrice } from "../utils";
import { PurchaseActionsMenu } from "./PurchaseActionsMenu";
import { getReceiveControl } from "../constants";

type PurchasesTableProps = {
  purchases: PurchaseRecord[];
  selectedIds: string[];
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  openMenuId: string | null;
  onMenuToggle: (id: string) => void;
  onAction: (action: string, purchase: PurchaseRecord) => void;
  onOpenSupplierProfile: (purchase: PurchaseRecord) => void;
  onReceive: (purchase: PurchaseRecord) => void;
};

const STATUS_CLASSES: Record<PurchaseStatus, string> = {
  Draft: "border border-outline-variant bg-surface-container text-on-surface-variant",
  Ordered: "border border-outline-variant bg-secondary-container/60 text-on-secondary-container",
  "Partially Received": "border border-tertiary-fixed/70 bg-tertiary-fixed/30 text-on-tertiary-fixed-variant",
  Received: "border border-primary/20 bg-primary-fixed/30 text-primary",
  Cancelled: "border border-error/20 bg-error-container/40 text-on-error-container",
};

function statusClass(status: string): string {
  return STATUS_CLASSES[status as PurchaseStatus] ?? "border border-outline-variant bg-surface-container text-on-surface-variant";
}

export function PurchasesTable({
  purchases,
  selectedIds,
  onToggleRow,
  onToggleAll,
  openMenuId,
  onMenuToggle,
  onAction,
  onOpenSupplierProfile,
  onReceive,
}: PurchasesTableProps) {
  const allSelected = purchases.length > 0 && selectedIds.length === purchases.length;

  return (
    <div className="relative w-full overflow-visible rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel">
      <div className="overflow-visible">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="h-10 border-b border-outline-variant/80 bg-surface-container-low">
              <th className="w-10 px-3 text-center">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleAll}
                  aria-label="Select all purchases"
                  className="cursor-pointer rounded border-border text-primary focus:ring-0"
                />
              </th>
              <th className="w-[10%] px-3 py-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Purchase ID
              </th>
              <th className="w-[13%] px-3 py-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Supplier
              </th>
              <th className="w-[22%] px-3 py-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Products (Recv/Ord)
              </th>
              <th className="w-[9%] px-3 py-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Date
              </th>
              <th className="w-[9%] px-3 py-3 text-right font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Total
              </th>
              <th className="w-[8%] px-3 py-3 text-right font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Paid
              </th>
              <th className="w-[9%] px-3 py-3 text-right font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Remaining
              </th>
              <th className="w-[9%] px-3 py-3 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Status
              </th>
              <th className="w-[132px] px-3 py-3 text-center font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70 font-body-default text-body-default">
            {purchases.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-4 py-14 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-[28px] text-outline">
                      receipt_long
                    </span>
                    <div className="font-body-medium text-body-medium text-on-surface">
                      No purchases match this view
                    </div>
                    <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
                      Adjust the filters or create a purchase to see saved records.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              purchases.map((purchase) => {
                const selected = selectedIds.includes(purchase.id);
                const cancelled = purchase.status === "Cancelled";

                return (
                  <tr
                    key={purchase.id}
                    onClick={() => onOpenSupplierProfile(purchase)}
                    className={`cursor-pointer bg-surface-container-lowest transition-colors hover:bg-row-hover/60 ${
                      cancelled ? "bg-surface-container-low/40 opacity-75" : ""
                    }`}
                  >
                    <td className="px-3 py-3 text-center align-top" onClick={(event) => event.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => onToggleRow(purchase.id)}
                        aria-label={`Select ${purchase.id}`}
                        className="mt-1 cursor-pointer rounded border-border text-primary focus:ring-0"
                      />
                    </td>
                    <td className="px-3 py-3 align-top font-mono-data text-mono-data text-on-surface">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onOpenSupplierProfile(purchase);
                        }}
                        className="flex max-w-full items-start gap-1 rounded-md text-left font-medium text-primary transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className={`break-words ${cancelled ? "line-through" : ""}`}>{purchase.id}</span>
                        <span className="material-symbols-outlined mt-0.5 shrink-0 text-[13px] text-on-surface-variant">
                          open_in_new
                        </span>
                      </button>
                    </td>
                    <td className="px-3 py-3 align-top">
                      <div className="flex min-w-0 flex-col gap-1">
                        <span
                          className={`break-words font-body-medium text-body-medium text-on-surface ${
                            cancelled ? "text-secondary line-through" : ""
                          }`}
                        >
                          {purchase.supplier}
                        </span>
                        <span className="break-words font-mono-data-sm text-mono-data-sm text-on-surface-variant">
                          {purchase.account}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 align-top">
                      <div className="flex max-h-24 flex-col gap-1.5 overflow-y-auto pr-1">
                        {purchase.dto.items.map((item, index) => {
                          const received = Number(item.receivedQuantity) || 0;
                          const remaining = Math.max((Number(item.quantity) || 0) - received, 0);

                          return (
                            <div
                              key={item.id || `${item.sku || item.name}-${index}`}
                              className="rounded-md bg-surface-container-low/70 px-2 py-1"
                            >
                              <div
                                className={`break-words font-body-medium text-body-medium text-on-surface ${
                                  cancelled ? "text-secondary line-through" : ""
                                }`}
                                title={item.name}
                              >
                                {item.name}
                              </div>
                              <div className="break-words font-mono-data-sm text-mono-data-sm text-on-surface-variant">
                                {item.sku || "Manual"} · {received}/{item.quantity} {item.unit} ·{" "}
                                {formatUnitPrice(item.unitPrice, item.unit)}
                                {remaining > 0 ? ` · ${remaining} pending` : ""}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td
                      className={`px-3 py-3 align-top font-mono-data text-mono-data text-on-surface-variant ${
                        cancelled ? "line-through" : ""
                      }`}
                    >
                      {purchase.date}
                    </td>
                    <td
                      className={`px-3 py-3 text-right align-top font-mono-data text-mono-data font-medium tabular-nums text-on-surface ${
                        cancelled ? "text-secondary line-through" : ""
                      }`}
                    >
                      {formatRs(purchase.total)}
                    </td>
                    <td className="px-3 py-3 text-right align-top font-mono-data text-mono-data tabular-nums text-on-surface-variant">
                      {formatRs(purchase.paid)}
                    </td>
                    <td
                      className={`px-3 py-3 text-right align-top font-mono-data text-mono-data tabular-nums ${
                        purchase.remaining > 0 ? "font-medium text-error" : "text-on-surface-variant"
                      }`}
                    >
                      {formatRs(purchase.remaining)}
                    </td>
                    <td className="px-3 py-3 align-top">
                      <span
                        className={`inline-flex max-w-full items-center rounded-md px-2 py-1 font-label-caps text-label-caps leading-tight ${statusClass(purchase.status)}`}
                      >
                        <span className="break-words text-center">{purchase.status}</span>
                      </span>
                    </td>
                    <td
                      className="px-2 py-3 text-center align-top"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1">
                        {(() => {
                          const receive = getReceiveControl(purchase.status);
                          if (!receive.visible) return null;
                          const label = receive.enabled
                            ? "Receive goods"
                            : `Receive goods — ${receive.reason || "Unavailable"}`;
                          const button = (
                            <button
                              type="button"
                              disabled={!receive.enabled}
                              aria-label={label}
                              onClick={(event) => {
                                event.stopPropagation();
                                if (!receive.enabled) return;
                                onReceive(purchase);
                              }}
                              className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2 font-body-dense text-body-dense transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                receive.enabled
                                  ? "border-primary/30 bg-primary-fixed/20 text-primary hover:bg-primary-fixed/40"
                                  : "cursor-not-allowed border-outline-variant bg-surface-container text-on-surface-variant opacity-60"
                              }`}
                            >
                              <span className="material-symbols-outlined text-[15px]">input</span>
                              <span>Receive</span>
                            </button>
                          );
                          return receive.enabled ? (
                            button
                          ) : (
                            <span title={receive.reason} className="inline-flex">
                              {button}
                            </span>
                          );
                        })()}
                        <PurchaseActionsMenu
                          purchase={purchase}
                          open={openMenuId === purchase.id}
                          onToggle={() => onMenuToggle(purchase.id)}
                          onAction={(action) => onAction(action, purchase)}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
