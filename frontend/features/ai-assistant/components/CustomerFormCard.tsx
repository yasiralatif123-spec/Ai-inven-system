"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { createPortal } from "react-dom";
import type { AiAssistantCustomerFormUi, CustomerFormSubmissionValues } from "../types";
import {
  CUSTOMER_CITIES,
  CUSTOMER_PAYMENT_TERMS,
  CUSTOMER_TYPES,
  buildCustomerSubmissionValues,
  createCustomerDraftFromInitialValues,
  validateCustomerFormDraft,
  type CustomerFormDraftValues,
} from "../utils/customer-form";

type PendingCustomerConfirmation = {
  formId: string;
  values: CustomerFormSubmissionValues;
};

type Props = {
  ui: AiAssistantCustomerFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: ReturnType<typeof buildCustomerSubmissionValues>) => Promise<boolean> | boolean;
};

function createFormId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <label className="mb-1 block font-body-medium text-body-medium text-on-surface">
      {label} {required ? <span className="text-error">*</span> : null}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-[12px] text-error">{message}</p>;
}

const inputClass =
  "w-full rounded-lg border border-input-border bg-input px-3 py-2 font-body-default text-body-default text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";

function displayValue(value: string | number | undefined): string {
  if (value === undefined || value === null || value === "") return "(none)";
  return String(value);
}

export function CustomerFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const [formId] = useState<string>(() => createFormId());
  const [draft, setDraft] = useState<CustomerFormDraftValues>(() =>
    createCustomerDraftFromInitialValues(ui.initialValues)
  );
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingCustomerConfirmation | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateCustomerFormDraft(draft), [draft]);
  const visibleErrors = submitAttempted ? errors : {};

  useEffect(() => {
    if (!pendingConfirmation) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [pendingConfirmation]);

  function setField<K extends keyof CustomerFormDraftValues>(key: K, value: CustomerFormDraftValues[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function onText(key: keyof CustomerFormDraftValues) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setField(key, e.target.value as CustomerFormDraftValues[typeof key]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    const values = buildCustomerSubmissionValues(draft);
    if (!values || disabled || submitting || submitted || confirming) return;
    setPendingConfirmation({ formId, values });
  }

  function handleCancelConfirmation() {
    if (confirming) return;
    setPendingConfirmation(null);
  }

  async function handleConfirmSubmission() {
    if (!pendingConfirmation || confirming || submitted) return;
    setConfirming(true);
    try {
      const ok = (await onSubmit(pendingConfirmation.formId, pendingConfirmation.values)) === true;
      if (ok) {
        setSubmitted(true);
        setPendingConfirmation(null);
      } else {
        // Preserve existing error behavior (provider shows error) and allow retry.
        setPendingConfirmation(null);
      }
    } finally {
      setConfirming(false);
    }
  }

  const submitDisabled = disabled || submitting || submitted || confirming;
  const submitTitle = submitted ? "Customer creation request already submitted." : undefined;
  const paymentLabel = (value: CustomerFormSubmissionValues["paymentTerms"]) =>
    CUSTOMER_PAYMENT_TERMS.find((t) => t.value === value)?.label ?? value;

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-3 rounded-lg border border-outline-variant bg-surface-container-low p-3 text-on-surface">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <p className="font-body-medium text-body-medium text-on-surface">Customer details</p>
            <p className="text-[12px] text-secondary">Review and complete the fields below. This will only submit details for AI validation.</p>
          </div>
          <span className="rounded-md bg-surface-container px-2 py-1 text-[11px] text-secondary">Draft</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Full name" required />
              <input className={inputClass} value={draft.name} onChange={onText("name")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.name} />
            </div>
            <div>
              <FieldLabel label="Business / trade title" required />
              <input className={inputClass} value={draft.businessName} onChange={onText("businessName")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.businessName} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Phone" required />
              <input className={inputClass} value={draft.phone} onChange={onText("phone")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.phone} />
            </div>
            <div>
              <FieldLabel label="Email" />
              <input className={inputClass} type="email" value={draft.email} onChange={onText("email")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.email} />
            </div>
          </div>

          <div>
            <FieldLabel label="Billing / delivery address" required />
            <input className={inputClass} value={draft.address} onChange={onText("address")} disabled={disabled || submitting || submitted} />
            <FieldError message={visibleErrors.address} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Commercial hub / city" required />
              <select className={inputClass} value={draft.city} onChange={onText("city")} disabled={disabled || submitting || submitted}>
                <option value="">Select city</option>
                {CUSTOMER_CITIES.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <FieldError message={visibleErrors.city} />
            </div>
            <div>
              <FieldLabel label="Customer type" required />
              <select className={inputClass} value={draft.customerType} onChange={onText("customerType")} disabled={disabled || submitting || submitted}>
                <option value="">Select customer type</option>
                {CUSTOMER_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <FieldError message={visibleErrors.customerType} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Payment terms" required />
              <select className={inputClass} value={draft.paymentTerms} onChange={onText("paymentTerms")} disabled={disabled || submitting || submitted}>
                <option value="">Select payment terms</option>
                {CUSTOMER_PAYMENT_TERMS.map((term) => (
                  <option key={term.value} value={term.value}>{term.label}</option>
                ))}
              </select>
              <FieldError message={visibleErrors.paymentTerms} />
            </div>
            <div>
              <FieldLabel label="Opening balance (PKR)" />
              <input className={inputClass} inputMode="decimal" value={draft.openingBalance} onChange={onText("openingBalance")} disabled={disabled || submitting || submitted} placeholder="0" />
              <p className="mt-1 text-[11px] text-secondary">Leave as 0 if there is no opening balance.</p>
              <FieldError message={visibleErrors.openingBalance} />
            </div>
          </div>

          <div>
            <FieldLabel label="Credit limit (PKR)" />
            <input className={inputClass} inputMode="decimal" value={draft.creditLimit} onChange={onText("creditLimit")} disabled={disabled || submitting || submitted} placeholder="Optional" />
            <FieldError message={visibleErrors.creditLimit} />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[11px] text-secondary">Customer is created only after AI preview and your explicit confirmation.</p>
          <span title={submitTitle}>
            <button
              type="submit"
              disabled={submitDisabled}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {submitting || confirming ? "Submitting..." : submitted ? "Submitted" : "Submit Details"}
            </button>
          </span>
        </div>
        {submitAttempted && Object.keys(errors).length > 0 ? (
          <p className="mt-2 text-[12px] text-error">Please fix the highlighted fields before submitting.</p>
        ) : null}
        {submitted ? (
          <p className="mt-2 text-[12px] text-secondary">Customer creation request already submitted.</p>
        ) : null}
      </form>

      {pendingConfirmation && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Confirm customer creation"
            >
              <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-outline-variant bg-surface-container-lowest p-5 text-on-surface shadow-xl">
                <div className="mb-4">
                  <p className="font-body-medium text-body-medium text-on-surface">Confirm customer creation</p>
                  <p className="mt-1 text-[12px] text-secondary">
                    Review the details below. Confirm will send this customer creation request through the AI Assistant.
                  </p>
                </div>

                <div className="space-y-3 text-[13px]">
                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">Form</p>
                    <p className="mt-1"><span className="text-secondary">Type:</span> customer_form</p>
                    <p className="mt-1 break-all"><span className="text-secondary">Form ID:</span> {pendingConfirmation.formId}</p>
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">Customer information</p>
                    <div className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                      <p><span className="text-secondary">Full name:</span> {pendingConfirmation.values.name}</p>
                      <p><span className="text-secondary">Business / trade title:</span> {pendingConfirmation.values.businessName}</p>
                      <p><span className="text-secondary">Phone:</span> {pendingConfirmation.values.phone}</p>
                      <p><span className="text-secondary">Email:</span> {displayValue(pendingConfirmation.values.email)}</p>
                      <p className="sm:col-span-2"><span className="text-secondary">Billing / delivery address:</span> {pendingConfirmation.values.address}</p>
                      <p><span className="text-secondary">Commercial hub / city:</span> {pendingConfirmation.values.city}</p>
                      <p><span className="text-secondary">Customer type:</span> {pendingConfirmation.values.customerType}</p>
                      <p><span className="text-secondary">Payment terms:</span> {paymentLabel(pendingConfirmation.values.paymentTerms)}</p>
                      <p><span className="text-secondary">Opening balance (PKR):</span> {pendingConfirmation.values.openingBalance}</p>
                      <p><span className="text-secondary">Credit limit (PKR):</span> {pendingConfirmation.values.creditLimit ?? "(none)"}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleCancelConfirmation}
                    disabled={confirming}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant bg-surface px-4 font-body-medium text-body-medium text-on-surface transition hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmSubmission}
                    disabled={confirming}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {confirming ? "Submitting..." : "Confirm"}
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
