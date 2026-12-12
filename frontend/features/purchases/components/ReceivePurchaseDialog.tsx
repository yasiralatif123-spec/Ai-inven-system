"use client";

import { useMemo, useState } from "react";
import type { PurchaseDto, PurchaseReceiveInput } from "../types";
import { formatUnitPrice, itemRemainingQuantity } from "../utils";
import { formatStockWithPieces, toBasePieces } from "../../../app/lib/units";

type ReceivePurchaseDialogProps = {
  purchase: PurchaseDto | null;
  saving: boolean;
  onClose: () => void;
  onConfirm: (purchase: PurchaseDto, payload: PurchaseReceiveInput) => Promise<void>;
};

// "Received Now" values (delta), not cumulative totals.
type ReceivedNowValues = Record<string, number>;

function itemKey(item: PurchaseDto["items"][number], index: number): string {
  return item.id || `index:${index}`;
}

function initialValues(purchase: PurchaseDto | null): ReceivedNowValues {
  const values: ReceivedNowValues = {};
  if (purchase) {
    purchase.items.forEach((item, index) => {
      values[itemKey(item, index)] = 0;
    });
  }
  return values;
}

function clampWhole(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

export function ReceivePurchaseDialog({
  purchase,
  saving,
  onClose,
  onConfirm,
}: ReceivePurchaseDialogProps) {
  const [values, setValues] = useState<ReceivedNowValues>(() => initialValues(purchase));
  const [reference, setReference] = useState(() =>
    purchase ? `GRN-${purchase.purchaseNumber}` : "GRN"
  );
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<"entry" | "review">("entry");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const rows = useMemo(() => {
    if (!purchase) return [];
    return purchase.items.map((item, index) => {
      const key = itemKey(item, index);
      const ordered = Math.max(0, Number(item.quantity) || 0);
      const previous = Math.max(0, Number(item.receivedQuantity) || 0);
      const remaining = Math.max(ordered - previous, 0);
      const now = clampWhole(Number(values[key]) || 0);
      const projected = previous + now;
      const projectedRemaining = Math.max(ordered - projected, 0);
      const projectedStockIncreaseBase = toBasePieces(now, item.unit);
      const invalid =
        !Number.isFinite(values[key]) ||
        !Number.isInteger(values[key] ?? 0) ||
        now < 0 ||
        now > remaining;
      return {
        key,
        index,
        item,
        ordered,
        previous,
        remaining,
        now,
        projected,
        projectedRemaining,
        projectedStockIncreaseBase,
        invalid,
      };
    });
  }, [purchase, values]);

  const totals = useMemo(() => {
    return rows.reduce(
      (acc, row) => {
        acc.ordered += row.ordered;
        acc.previous += row.previous;
        acc.now += row.now;
        acc.projected += row.projected;
        acc.remaining += row.remaining;
        acc.projectedStockIncreaseBase += row.projectedStockIncreaseBase;
        return acc;
      },
      { ordered: 0, previous: 0, now: 0, projected: 0, remaining: 0, projectedStockIncreaseBase: 0 }
    );
  }, [rows]);

  if (!purchase) return null;

  const hasErrors = rows.some((row) => row.invalid);
  const hasChanges = totals.now > 0;

  function updateValue(key: string, rawValue: string) {
    setSubmitError(null);
    const parsed = rawValue === "" ? 0 : Number(rawValue);
    setValues((current) => ({
      ...current,
      [key]: Number.isFinite(parsed) ? Math.floor(parsed) : 0,
    }));
  }

  function receiveAll() {
    if (!purchase) return;
    setSubmitError(null);
    const next: ReceivedNowValues = {};
    purchase.items.forEach((item, index) => {
      next[itemKey(item, index)] = itemRemainingQuantity(item);
    });
    setValues(next);
  }

  function goToReview() {
    if (saving || hasErrors || !hasChanges) return;
    setSubmitError(null);
    setStep("review");
  }

  async function handleConfirm() {
    if (saving || hasErrors || !hasChanges || !purchase) return;
    setSubmitError(null);

    // D6: submit only rows with Received Now > 0. Omit zero rows.
    // Backend expects cumulative receivedQuantity = previously received + Received Now.
    const payload: PurchaseReceiveInput = {
      reference: reference.trim() || "GRN",
      notes: notes.trim(),
      items: rows
        .filter((row) => row.now > 0)
        .map((row) =>
          row.item.id
            ? { itemId: row.item.id, receivedQuantity: row.previous + row.now }
            : { itemIndex: row.index, receivedQuantity: row.previous + row.now }
        ),
    };

    if (payload.items.length === 0) {
      setSubmitError("Enter at least one received quantity.");
      return;
    }

    try {
      await onConfirm(purchase, payload);
    } catch (error) {
      // D3: keep dialog open and show backend/409 message; no success state.
      setSubmitError(error instanceof Error ? error.message : "Failed to record goods receipt");
    }
  }

  return (
    <div className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto bg-overlay/40 p-4 sm:p-8">
      <div className="w-full max-w-5xl rounded bg-surface-container-lowest shadow-2xl">
        <div className="flex items-start justify-between border-b border-outline-variant px-4 py-3">
          <div>
            <p className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">
              Goods Receipt Note
            </p>
            <div className="flex items-center gap-2">
              <h2 className="font-headline-md text-headline-md text-on-surface">
                {step === "review" ? "Review Receipt" : "Receive Goods"} · {purchase.purchaseNumber}
              </h2>
              <span className="rounded bg-secondary-container px-2 py-0.5 font-label-caps text-label-caps uppercase text-on-secondary-container">
                {purchase.status}
              </span>
            </div>
            <p className="mt-1 font-body-dense text-body-dense text-secondary">
              {purchase.supplier.name} · {purchase.invoiceNumber || "No supplier invoice"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receive goods dialog"
            className="flex h-8 w-8 items-center justify-center rounded text-outline transition-colors hover:bg-row-hover hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto p-4">
          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-1 font-body-dense text-body-dense text-secondary">
              GRN Reference
              <input
                value={reference}
                onChange={(event) => {
                  setReference(event.target.value);
                  setSubmitError(null);
                }}
                disabled={saving || step === "review"}
                className="h-9 rounded border border-outline-variant bg-surface px-2 font-mono-data-sm text-mono-data-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
              />
            </label>
            <label className="flex flex-col gap-1 font-body-dense text-body-dense text-secondary sm:col-span-2">
              Receipt Notes
              <input
                value={notes}
                onChange={(event) => {
                  setNotes(event.target.value);
                  setSubmitError(null);
                }}
                disabled={saving || step === "review"}
                placeholder="Short delivery, damaged cartons, etc."
                className="h-9 rounded border border-outline-variant bg-surface px-2 font-body-dense text-body-dense text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
              />
            </label>
          </div>

          {step === "review" ? (
            <div className="mb-3 rounded border border-primary/20 bg-primary-fixed/10 px-3 py-2 font-body-dense text-body-dense text-on-surface">
              Review the receipt before confirming. No stock or status changes are sent until you click Confirm Receipt.
            </div>
          ) : null}

          <div className="overflow-x-auto rounded border border-outline-variant">
            <table className="w-full border-collapse text-left font-body-dense text-body-dense">
              <thead className="bg-surface-container font-label-caps text-label-caps uppercase text-secondary">
                <tr>
                  <th className="px-3 py-2">Product / SKU</th>
                  <th className="px-3 py-2 text-right">Ordered</th>
                  <th className="px-3 py-2 text-right">Previously Received</th>
                  <th className="px-3 py-2 text-right">Remaining</th>
                  <th className="px-3 py-2 text-right">{step === "review" ? "Receiving Now" : "Receive Now"}</th>
                  {step === "review" ? (
                    <>
                      <th className="px-3 py-2 text-right">Projected Total</th>
                      <th className="px-3 py-2 text-right">Remaining After</th>
                      <th className="px-3 py-2 text-right">Stock Increase</th>
                    </>
                  ) : (
                    <th className="px-3 py-2 text-right">Purchase Price</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => (
                  <tr key={row.key} className={step === "review" && row.now === 0 ? "opacity-70" : ""}>
                    <td className="px-3 py-2">
                      <span className="block font-body-medium text-body-medium text-on-surface">
                        {row.item.name}
                      </span>
                      <span className="font-mono-data-sm text-mono-data-sm text-secondary">
                        {row.item.sku || "Manual item"}
                        {row.item.productId ? "" : " · no linked product"}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right font-mono-data">{row.ordered}</td>
                    <td className="px-3 py-2 text-right font-mono-data text-primary">{row.previous}</td>
                    <td className="px-3 py-2 text-right font-mono-data">{row.remaining}</td>
                    <td className="px-3 py-2">
                      {step === "review" ? (
                        <div className="text-right font-mono-data tabular-nums text-on-surface">{row.now}</div>
                      ) : (
                        <input
                          type="number"
                          min={0}
                          max={row.remaining}
                          step={1}
                          value={row.now}
                          onChange={(event) => updateValue(row.key, event.target.value)}
                          aria-label={`Receive now for ${row.item.name}`}
                          className={`h-9 w-full rounded border bg-surface px-2 text-right font-mono-data tabular-nums text-on-surface focus:outline-none ${
                            row.invalid
                              ? "border-error focus:border-error"
                              : "border-outline-variant focus:border-primary"
                          }`}
                        />
                      )}
                    </td>
                    {step === "review" ? (
                      <>
                        <td className="px-3 py-2 text-right font-mono-data">{row.projected}</td>
                        <td className="px-3 py-2 text-right font-mono-data">{row.projectedRemaining}</td>
                        <td className="px-3 py-2 text-right font-mono-data text-primary">
                          +{row.now} {row.item.unit}
                          <div className="font-mono-data-sm text-mono-data-sm text-secondary">
                            {formatStockWithPieces(row.projectedStockIncreaseBase)}
                          </div>
                        </td>
                      </>
                    ) : (
                      <td className="px-3 py-2 text-right font-mono-data">
                        {formatUnitPrice(row.item.unitPrice, row.item.unit)}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded bg-surface-container p-3 font-body-dense text-body-dense">
            <div className="flex flex-wrap gap-4">
              <span className="text-secondary">
                Ordered: <span className="font-mono-data text-on-surface">{totals.ordered}</span>
              </span>
              <span className="text-secondary">
                Previously received: <span className="font-mono-data text-primary">{totals.previous}</span>
              </span>
              <span className="text-secondary">
                Receiving now: <span className="font-mono-data text-on-surface">{totals.now}</span>
              </span>
              <span className="text-secondary">
                Projected total: <span className="font-mono-data text-on-surface">{totals.projected}</span>
              </span>
              <span className="text-secondary">
                Stock increase: <span className="font-mono-data text-primary">+{totals.now}</span>
              </span>
            </div>
            {step === "entry" ? (
              <button
                type="button"
                onClick={receiveAll}
                disabled={saving}
                className="h-8 rounded border border-outline-variant bg-surface px-3 font-body-medium text-body-medium text-on-surface transition-colors hover:bg-row-hover disabled:opacity-50"
              >
                Receive all remaining
              </button>
            ) : null}
          </div>

          {hasErrors ? (
            <p className="mt-3 font-body-dense text-body-dense text-error">
              Enter a whole number from 0 up to the remaining quantity for every item.
            </p>
          ) : null}
          {!hasErrors && !hasChanges ? (
            <p className="mt-3 font-body-dense text-body-dense text-error">
              Enter at least one received quantity.
            </p>
          ) : null}
          {submitError ? (
            <p className="mt-3 font-body-dense text-body-dense text-error">{submitError}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-outline-variant bg-surface-container-high/40 px-4 py-3">
          {step === "review" ? (
            <button
              type="button"
              onClick={() => setStep("entry")}
              disabled={saving}
              className="h-8 rounded border border-outline-variant bg-surface px-3 font-body-medium text-body-medium text-on-surface transition-colors hover:bg-row-hover disabled:opacity-50"
            >
              Back
            </button>
          ) : null}
          <button
            type="button"
            onClick={step === "review" ? onClose : onClose}
            disabled={saving}
            className="h-8 rounded border border-outline-variant bg-surface px-3 font-body-medium text-body-medium text-on-surface transition-colors hover:bg-row-hover disabled:opacity-50"
          >
            Cancel
          </button>
          {step === "entry" ? (
            <button
              type="button"
              onClick={goToReview}
              disabled={hasErrors || !hasChanges || saving}
              className="h-8 rounded bg-primary px-4 font-body-medium text-body-medium text-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Review Receipt
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={hasErrors || !hasChanges || saving}
              className="h-8 rounded bg-primary px-4 font-body-medium text-body-medium text-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Receiving…" : "Confirm Receipt"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
