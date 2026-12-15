"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { AiAssistantCustomerFormUi } from "../types";
import {
  CUSTOMER_CITIES,
  CUSTOMER_PAYMENT_TERMS,
  CUSTOMER_TYPES,
  buildCustomerSubmissionValues,
  createCustomerDraftFromInitialValues,
  validateCustomerFormDraft,
  type CustomerFormDraftValues,
} from "../utils/customer-form";

type Props = {
  ui: AiAssistantCustomerFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: ReturnType<typeof buildCustomerSubmissionValues>) => Promise<void> | void;
};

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

export function CustomerFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const [draft, setDraft] = useState<CustomerFormDraftValues>(() =>
    createCustomerDraftFromInitialValues(ui.initialValues)
  );
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const errors = useMemo(() => validateCustomerFormDraft(draft), [draft]);
  const visibleErrors = submitAttempted ? errors : {};

  function setField<K extends keyof CustomerFormDraftValues>(key: K, value: CustomerFormDraftValues[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function onText(key: keyof CustomerFormDraftValues) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setField(key, e.target.value as CustomerFormDraftValues[typeof key]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    const values = buildCustomerSubmissionValues(draft);
    if (!values || disabled || submitting) return;
    await onSubmit(ui.formId, values);
  }

  return (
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
            <input className={inputClass} value={draft.name} onChange={onText("name")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.name} />
          </div>
          <div>
            <FieldLabel label="Business / trade title" required />
            <input className={inputClass} value={draft.businessName} onChange={onText("businessName")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.businessName} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Phone" required />
            <input className={inputClass} value={draft.phone} onChange={onText("phone")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.phone} />
          </div>
          <div>
            <FieldLabel label="Email" />
            <input className={inputClass} type="email" value={draft.email} onChange={onText("email")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.email} />
          </div>
        </div>

        <div>
          <FieldLabel label="Billing / delivery address" required />
          <input className={inputClass} value={draft.address} onChange={onText("address")} disabled={disabled || submitting} />
          <FieldError message={visibleErrors.address} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Commercial hub / city" required />
            <select className={inputClass} value={draft.city} onChange={onText("city")} disabled={disabled || submitting}>
              <option value="">Select city</option>
              {CUSTOMER_CITIES.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.city} />
          </div>
          <div>
            <FieldLabel label="Customer type" required />
            <select className={inputClass} value={draft.customerType} onChange={onText("customerType")} disabled={disabled || submitting}>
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
            <select className={inputClass} value={draft.paymentTerms} onChange={onText("paymentTerms")} disabled={disabled || submitting}>
              <option value="">Select payment terms</option>
              {CUSTOMER_PAYMENT_TERMS.map((term) => (
                <option key={term.value} value={term.value}>{term.label}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.paymentTerms} />
          </div>
          <div>
            <FieldLabel label="Opening balance (PKR)" />
            <input className={inputClass} inputMode="decimal" value={draft.openingBalance} onChange={onText("openingBalance")} disabled={disabled || submitting} placeholder="0" />
            <p className="mt-1 text-[11px] text-secondary">Leave as 0 if there is no opening balance.</p>
            <FieldError message={visibleErrors.openingBalance} />
          </div>
        </div>

        <div>
          <FieldLabel label="Credit limit (PKR)" />
          <input className={inputClass} inputMode="decimal" value={draft.creditLimit} onChange={onText("creditLimit")} disabled={disabled || submitting} placeholder="Optional" />
          <FieldError message={visibleErrors.creditLimit} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[11px] text-secondary">Customer is created only after AI preview and your explicit confirmation.</p>
        <button
          type="submit"
          disabled={disabled || submitting}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {submitting ? "Submitting..." : "Submit Details"}
        </button>
      </div>
      {submitAttempted && Object.keys(errors).length > 0 ? (
        <p className="mt-2 text-[12px] text-error">Please fix the highlighted fields before submitting.</p>
      ) : null}
    </form>
  );
}
