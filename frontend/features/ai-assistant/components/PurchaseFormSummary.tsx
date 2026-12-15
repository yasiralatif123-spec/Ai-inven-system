"use client";

import { useState } from "react";
import type { Supplier } from "@/features/suppliers/types";
import { PAYMENT_METHODS } from "@/features/purchases/constants";
import { PURCHASE_AMOUNT_VIEWS, type PurchaseAmountView } from "@/features/purchases/purchaseData";
import { formatRs, paymentTermsLabel } from "@/features/purchases/utils";
import { PURCHASE_FORM_SUBMISSION_ENABLED } from "../constants";

type Props = {
  subtotal: number;
  total: number;
  freight: string;
  paymentAmount: string;
  paymentMethod: string;
  paidAmount?: number;
  notes: string;
  selectedSupplier: Supplier | null;
  disabled?: boolean;
  submitting?: boolean;
  hasErrors: boolean;
  submitAttempted: boolean;
  onFreightChange: (value: string) => void;
  onPaymentAmountChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onPreview: () => void;
  onSubmit: () => void;
  errors?: {
    freight?: string;
    paymentAmount?: string;
    paymentMethod?: string;
    notes?: string;
  };
};

export function PurchaseFormSummary({
  subtotal,
  total,
  freight,
  paymentAmount,
  paymentMethod,
  paidAmount = 0,
  notes,
  selectedSupplier,
  disabled,
  submitting,
  hasErrors,
  submitAttempted,
  onFreightChange,
  onPaymentAmountChange,
  onPaymentMethodChange,
  onNotesChange,
  onPreview,
  onSubmit,
  errors,
}: Props) {
  const [amountView, setAmountView] = useState<PurchaseAmountView>("Remaining Amount");
  const numericPayment = Number(paymentAmount) || 0;
  const remainingAmount = Math.max(total - paidAmount, 0);
  const selectedAmount = amountView === "Paid Amount" ? paidAmount : remainingAmount;
  const remainingAfterPayment = Math.max(remainingAmount - numericPayment, 0);

  const submitDisabled = disabled || submitting || !PURCHASE_FORM_SUBMISSION_ENABLED;
  const disabledReason = !PURCHASE_FORM_SUBMISSION_ENABLED
    ? "AI purchase creation is not enabled yet. This form is a preview; use Manual Purchase to create a purchase."
    : submitting
      ? "Submitting..."
      : undefined;

  return (
    <div className="space-y-3 rounded-md border border-outline-variant bg-surface-container-lowest p-3">
      <div className="flex items-center justify-between gap-2 border-b border-outline-variant/70 pb-2">
        <p className="text-[12px] font-semibold text-on-surface">Purchase Summary</p>
        <span className="rounded-md border border-outline-variant bg-surface-container px-2 py-0.5 text-[9px] uppercase tracking-wide text-on-surface-variant">
          Draft
        </span>
      </div>

      <div className="space-y-1 text-[12px]">
        <div className="flex items-center justify-between text-secondary">
          <span>Subtotal</span>
          <span>{formatRs(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 text-secondary">
          <span>Shipping / Freight</span>
          <input
            type="number"
            min={0}
            step="0.01"
            value={freight}
            disabled={disabled}
            onChange={(e) => onFreightChange(e.target.value)}
            className="h-8 w-28 rounded border border-input-border bg-input px-2 text-right text-[12px] text-on-surface focus:border-primary focus:outline-none"
            aria-label="Shipping or freight inward"
          />
        </div>
        {errors?.freight ? <p className="text-[10px] text-error">{errors.freight}</p> : null}
      </div>

      <div className="rounded-md border border-outline-variant/60 bg-surface-container-low p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wide text-on-surface-variant">Grand Total</span>
          <span className="text-[16px] font-semibold text-on-surface">{formatRs(total)}</span>
        </div>
        <p className="mt-0.5 text-right text-[10px] text-on-surface-variant">Pakistani Rupee (PKR)</p>

        <div className="mt-2 flex items-center justify-between gap-2 border-t border-outline-variant/70 pt-2">
          <label htmlFor="ai-purchase-amount-view" className="text-[10px] uppercase tracking-wide text-on-surface-variant">
            Amount View
          </label>
          <select
            id="ai-purchase-amount-view"
            value={amountView}
            onChange={(e) => setAmountView(e.target.value as PurchaseAmountView)}
            className="h-7 rounded border border-input-border bg-input px-2 text-[11px] text-on-surface focus:border-primary focus:outline-none"
          >
            {PURCHASE_AMOUNT_VIEWS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-[10px] text-on-surface-variant">{amountView}</span>
          <span className={`text-[13px] font-semibold ${amountView === "Paid Amount" ? "text-primary" : "text-error"}`}>
            {formatRs(selectedAmount)}
          </span>
        </div>
      </div>

      <div className="space-y-2 rounded-md border border-outline-variant/70 bg-surface-container-lowest p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wide text-on-surface-variant">Record Payment</span>
          <button
            type="button"
            onClick={() => onPaymentAmountChange(String(remainingAmount))}
            disabled={disabled || remainingAmount <= 0}
            className="rounded border border-outline-variant bg-surface-container px-2 py-1 text-[10px] text-primary hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-50"
          >
            Pay Full Remaining
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="mb-1 block text-[10px] text-secondary">Payment amount (Rs.)</span>
            <input
              type="number"
              min={0}
              max={remainingAmount}
              step="0.01"
              value={paymentAmount}
              disabled={disabled}
              onChange={(e) => onPaymentAmountChange(e.target.value)}
              className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] text-secondary">Payment method</span>
            <select
              value={paymentMethod}
              disabled={disabled}
              onChange={(e) => onPaymentMethodChange(e.target.value)}
              className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </label>
        </div>
        {errors?.paymentAmount ? <p className="text-[10px] text-error">{errors.paymentAmount}</p> : null}
        {errors?.paymentMethod ? <p className="text-[10px] text-error">{errors.paymentMethod}</p> : null}
        <div className="flex items-center justify-between gap-2 text-[10px] text-on-surface-variant">
          <span>Remaining after payment</span>
          <span className="font-mono-data text-[11px]">{formatRs(remainingAfterPayment)}</span>
        </div>
      </div>

      <div className="rounded-md border border-primary/15 bg-primary-fixed/20 px-2.5 py-2 text-[10px] text-on-surface">
        <span className="font-medium">Stock notice:</span> Stock will be added only when goods are received.
      </div>

      <div className="space-y-1 rounded-md border border-outline-variant/60 bg-surface-container p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wide text-on-surface-variant">Supplier Ledger</span>
          {selectedSupplier ? (
            <a
              href={`/suppliers/${selectedSupplier.id}`}
              className="text-[10px] font-medium text-primary hover:underline"
            >
              Supplier Detail →
            </a>
          ) : (
            <span className="text-[10px] text-on-surface-variant">Select a supplier</span>
          )}
        </div>
        <p className="text-[11px] font-medium text-tertiary">
          {selectedSupplier
            ? `Outstanding with this supplier: ${formatRs(selectedSupplier.outstanding)}`
            : "Outstanding will appear after choosing a supplier"}
        </p>
        <p className="text-[10px] text-on-surface-variant">
          {selectedSupplier
            ? `Terms: ${paymentTermsLabel(selectedSupplier.paymentTerms)} · Hub: ${selectedSupplier.hub || selectedSupplier.region}`
            : "Terms and hub are filled automatically from the supplier ledger."}
        </p>
      </div>

      <label className="block">
        <span className="mb-1 block text-[10px] uppercase tracking-wide text-on-surface-variant">
          Operational Notes &amp; Dispatch Instructions
        </span>
        <textarea
          value={notes}
          disabled={disabled}
          onChange={(e) => onNotesChange(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="Deliver to warehouse…"
          className="w-full rounded-md border border-input-border bg-input px-2.5 py-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
        />
        {errors?.notes ? <p className="mt-1 text-[10px] text-error">{errors.notes}</p> : null}
      </label>

      <button
        type="button"
        onClick={onPreview}
        className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 text-[11px] text-on-surface transition hover:bg-surface-container"
      >
        <span className="material-symbols-outlined text-[16px]">print</span>
        <span>Preview PO Document</span>
      </button>

      <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-[10px] text-amber-900">
        Owner-edited prices are a preview. Price overrides are saved only after backend pricing support is enabled.
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={submitDisabled}
        aria-disabled={submitDisabled}
        title={disabledReason}
        className="flex h-9 w-full items-center justify-center rounded-md bg-primary px-3 text-[12px] font-medium text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Approve & Create Purchase"}
      </button>

      {disabledReason ? <p className="text-[10px] text-secondary">{disabledReason}</p> : null}
      {submitAttempted && hasErrors ? (
        <p className="text-[10px] text-error">Fix the highlighted fields before approving.</p>
      ) : null}
      <p className="text-[10px] text-secondary">No purchase is created until you click Approve &amp; Create Purchase.</p>
    </div>
  );
}
