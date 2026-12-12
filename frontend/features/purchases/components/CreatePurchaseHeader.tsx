"use client";

import { selectableStatusesFor, canSavePurchaseStatus } from "../constants";
import type { CreatePurchaseStatus } from "../types";

type CreatePurchaseHeaderProps = {
  purchaseCode: string;
  saving: boolean;
  mode: "create" | "edit";
  status: CreatePurchaseStatus;
  onStatusChange: (status: CreatePurchaseStatus) => void;
  onCancel: () => void;
  onSaveDraft: () => void;
  onSavePurchase: () => void;
};

export function CreatePurchaseHeader({
  purchaseCode,
  saving,
  mode,
  status,
  onStatusChange,
  onCancel,
  onSaveDraft,
  onSavePurchase,
}: CreatePurchaseHeaderProps) {
  const selectable = selectableStatusesFor(mode, status);
  const canSave = canSavePurchaseStatus(status);
  const canSaveDraft = mode === "edit" ? (status === "Draft" || status === "Ordered") : true;

  const statusNote = (() => {
    if (mode === "edit" && status === "Partially Received") {
      return "Partially received — status is derived from goods receipts. Use Receive Goods to record more items.";
    }
    if (mode === "edit" && status === "Received") {
      return "Received — this purchase is fully received. Further receiving is not available.";
    }
    if (status === "Cancelled") {
      return "Cancelled — this purchase is terminal and cannot be reactivated.";
    }
    if (mode === "create" && status === "Received") {
      return "Received adds stock to inventory and products on save.";
    }
    return "Stock changes only when status is Received or goods are received.";
  })();

  const readOnlyStatus = selectable.length === 0;

  return (
    <div className="flex flex-col gap-4 border-b border-outline-variant/80 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
          <span>Purchases</span>
          <span className="text-outline-variant">/</span>
          <span className="text-on-surface">
            {mode === "edit" ? "Edit Purchase" : "Create Purchase"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="font-headline-xl text-headline-xl tracking-tight text-on-surface">
            {mode === "edit" ? "Edit Purchase" : "New Purchase"}
          </h1>
          <div className="inline-flex items-center rounded-md border border-outline-variant bg-surface-container px-3 py-1 font-mono-data-sm text-mono-data-sm font-medium text-on-surface-variant">
            {purchaseCode}{" "}
            <span className="ml-1 text-on-surface-variant">
              ({mode === "edit" ? "Edit Mode" : "Draft Mode"})
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 sm:items-end">
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="purchase-status"
            className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant"
          >
            Status
          </label>
          {readOnlyStatus ? (
            <div
              id="purchase-status"
              className="inline-flex h-9 items-center rounded-lg border border-outline-variant bg-surface-container px-3 font-body-medium text-body-medium text-on-surface-variant"
              aria-readonly="true"
            >
              {status}
            </div>
          ) : (
            <select
              id="purchase-status"
              value={status}
              onChange={(event) => onStatusChange(event.target.value as CreatePurchaseStatus)}
              disabled={saving}
              className="h-9 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-body-medium text-body-medium text-on-surface outline-none transition duration-200 hover:border-border focus:border-primary focus:ring-2 focus:ring-primary disabled:opacity-50"
            >
              {selectable.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="h-9 rounded-lg px-3 font-body-medium text-body-medium text-on-surface-variant transition duration-200 hover:bg-row-hover hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
          >
            Cancel
          </button>
          {canSaveDraft ? (
            <button
              type="button"
              onClick={onSaveDraft}
              disabled={saving || (mode === "edit" && !canSave)}
              className="h-9 rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 font-body-medium text-body-medium text-on-surface transition duration-200 hover:border-border hover:bg-row-hover active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save as Draft"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onSavePurchase}
            disabled={saving || (mode === "edit" && !canSave)}
            className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary shadow-panel transition duration-200 hover:bg-primary-hover active:translate-y-px active:bg-primary-hover/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[17px]">check</span>
            <span>{saving ? "Saving…" : mode === "edit" ? "Update Purchase" : "Save Purchase"}</span>
          </button>
        </div>
        <p className="font-body-default text-body-default text-on-surface-variant">
          {statusNote}
        </p>
      </div>
    </div>
  );
}
