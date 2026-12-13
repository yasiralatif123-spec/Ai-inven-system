"use client";

import { PAYMENT_METHODS } from "@/features/purchases/constants";
import { formatRs } from "@/features/purchases/utils";
import { PURCHASE_FORM_SUBMISSION_ENABLED } from "../constants";

type Props = {
  subtotal: number;
  total: number;
  freight: string;
  paymentAmount: string;
  paymentMethod: string;
  disabled?: boolean;
  submitting?: boolean;
  hasErrors: boolean;
  submitAttempted: boolean;
  onFreightChange: (value: string) => void;
  onPaymentAmountChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
  onSubmit: () => void;
  errors?: {
    freight?: string;
    paymentAmount?: string;
    paymentMethod?: string;
  };
};

export function PurchaseFormSummary({
  subtotal,
  total,
  freight,
  paymentAmount,
  paymentMethod,
  disabled,
  submitting,
  hasErrors,
  submitAttempted,
  onFreightChange,
  onPaymentAmountChange,
  onPaymentMethodChange,
  onSubmit,
  errors,
}: Props) {
  const submitDisabled = disabled || submitting || !PURCHASE_FORM_SUBMISSION_ENABLED;
  const disabledReason = !PURCHASE_FORM_SUBMISSION_ENABLED
    ? "AI purchase creation is not enabled yet. This form is a preview; use Manual Purchase to create a purchase."
    : submitting
      ? "Submitting..."
      : undefined;

  return (
    <div className="space-y-3 rounded-md border border-outline-variant bg-surface-container-lowest p-3">
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-[10px] text-secondary">Freight (Rs.)</span>
          <input
            type="number"
            min={0}
            step="0.01"
            value={freight}
            disabled={disabled}
            onChange={(e) => onFreightChange(e.target.value)}
            className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
          />
          {errors?.freight ? <p className="mt-1 text-[10px] text-error">{errors.freight}</p> : null}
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
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
          {errors?.paymentMethod ? <p className="mt-1 text-[10px] text-error">{errors.paymentMethod}</p> : null}
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-[10px] text-secondary">Initial payment amount (Rs.)</span>
        <input
          type="number"
          min={0}
          step="0.01"
          value={paymentAmount}
          disabled={disabled}
          onChange={(e) => onPaymentAmountChange(e.target.value)}
          className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
        />
        {errors?.paymentAmount ? <p className="mt-1 text-[10px] text-error">{errors.paymentAmount}</p> : null}
      </label>

      <div className="space-y-1 border-t border-outline-variant pt-2 text-[12px]">
        <div className="flex items-center justify-between text-secondary">
          <span>Subtotal</span>
          <span>{formatRs(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-secondary">
          <span>Freight</span>
          <span>{formatRs(Number(freight) || 0)}</span>
        </div>
        <div className="flex items-center justify-between font-semibold text-on-surface">
          <span>Total</span>
          <span>{formatRs(total)}</span>
        </div>
      </div>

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
