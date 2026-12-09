"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { AiAssistantProductFormUi } from "../types";
import {
  ALLOWED_CATEGORIES,
  ALLOWED_PRICE_UNITS,
  ALLOWED_WAREHOUSES,
  buildProductSubmissionValues,
  createDraftFromInitialValues,
  type ProductFormDraftValues,
  validateProductFormDraft,
} from "../utils/product-form";

type Props = {
  ui: AiAssistantProductFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: ReturnType<typeof buildProductSubmissionValues>) => Promise<void> | void;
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

export function ProductFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const [draft, setDraft] = useState<ProductFormDraftValues>(() =>
    createDraftFromInitialValues(ui.initialValues)
  );
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const errors = useMemo(() => validateProductFormDraft(draft, ui.brandOptions), [draft, ui.brandOptions]);
  const visibleErrors = submitAttempted ? errors : {};

  function setField<K extends keyof ProductFormDraftValues>(key: K, value: ProductFormDraftValues[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    const values = buildProductSubmissionValues(draft, ui.brandOptions);
    if (!values || disabled || submitting) return;
    await onSubmit(ui.formId, values);
  }

  function onText(key: keyof ProductFormDraftValues) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setField(key, e.target.value as ProductFormDraftValues[typeof key]);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 rounded-lg border border-outline-variant bg-surface-container-low p-3 text-on-surface"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="font-body-medium text-body-medium text-on-surface">Product details</p>
          <p className="text-[12px] text-secondary">
            Review and complete the fields below. This will only submit details for AI validation.
          </p>
        </div>
        <span className="rounded-md bg-surface-container px-2 py-1 text-[11px] text-secondary">Draft</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <div>
          <FieldLabel label="Product title" required />
          <input className={inputClass} value={draft.title} onChange={onText("title")} disabled={disabled || submitting} />
          <FieldError message={visibleErrors.title} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="SKU" required />
            <input className={inputClass} value={draft.sku} onChange={onText("sku")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.sku} />
          </div>
          <div>
            <FieldLabel label="Barcode" required />
            <input className={inputClass} value={draft.barcode} onChange={onText("barcode")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.barcode} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Category" required />
            <select className={inputClass} value={draft.category} onChange={onText("category")} disabled={disabled || submitting}>
              <option value="">Select category</option>
              {ALLOWED_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.category} />
          </div>
          <div>
            <FieldLabel label="Brand" required />
            <select className={inputClass} value={draft.brand} onChange={onText("brand")} disabled={disabled || submitting || ui.brandOptions.length === 0}>
              <option value="">{ui.brandOptions.length === 0 ? "No active brands available" : "Select brand"}</option>
              {ui.brandOptions.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.brand || (ui.brandOptions.length === 0 ? "Brand list is unavailable. Ask AI to reload active brands." : undefined)} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Price Entry Unit" required />
            <select className={inputClass} value={draft.priceUnit} onChange={onText("priceUnit")} disabled={disabled || submitting}>
              {ALLOWED_PRICE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
            <p className="mt-1 text-[11px] text-secondary">Enter prices for the selected unit. Backend stores per-Piece prices.</p>
            <FieldError message={visibleErrors.priceUnit} />
          </div>
          <div>
            <FieldLabel label="Base Stock Unit (UOM)" required />
            <select className={inputClass} value={draft.uom} onChange={onText("uom")} disabled={disabled || submitting}>
              {ALLOWED_PRICE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
            <FieldError message={visibleErrors.uom} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <FieldLabel label={`Purchase Price (${draft.priceUnit})`} required />
            <input className={inputClass} inputMode="decimal" value={draft.purchasePrice} onChange={onText("purchasePrice")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.purchasePrice} />
          </div>
          <div>
            <FieldLabel label={`Wholesale Price (${draft.priceUnit})`} required />
            <input className={inputClass} inputMode="decimal" value={draft.wholesalePrice} onChange={onText("wholesalePrice")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.wholesalePrice} />
          </div>
          <div>
            <FieldLabel label={`Retail Price (${draft.priceUnit})`} required />
            <input className={inputClass} inputMode="decimal" value={draft.retailPrice} onChange={onText("retailPrice")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.retailPrice} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Reorder Threshold" required />
            <input className={inputClass} inputMode="numeric" value={draft.reorderThreshold} onChange={onText("reorderThreshold")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.reorderThreshold} />
          </div>
          <div>
            <FieldLabel label="Opening Stock" />
            <input className={inputClass} inputMode="numeric" value={draft.openingStock} onChange={onText("openingStock")} disabled={disabled || submitting} placeholder="0" />
            <p className="mt-1 text-[11px] text-secondary">0 means the product is created without any initial stock. Future purchases will increase stock normally.</p>
            <FieldError message={visibleErrors.openingStock} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Warehouse" required />
            <select className={inputClass} value={draft.warehouse} onChange={onText("warehouse")} disabled={disabled || submitting}>
              <option value="">Select warehouse</option>
              {ALLOWED_WAREHOUSES.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
            <FieldError message={visibleErrors.warehouse} />
          </div>
          <div>
            <FieldLabel label="Rack / Bay" required />
            <input className={inputClass} value={draft.rackBay} onChange={onText("rackBay")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.rackBay} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Expiry Date" required />
            <input className={inputClass} type="date" value={draft.expiryDate} onChange={onText("expiryDate")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.expiryDate} />
          </div>
          <div>
            <FieldLabel label="Catalog Status" required />
            <input className={`${inputClass} bg-surface-container`} value="Active" readOnly disabled />
            <p className="mt-1 text-[11px] text-secondary">Fixed to Active for AI product creation.</p>
          </div>
        </div>

        <div>
          <FieldLabel label="Description" />
          <textarea className={`${inputClass} min-h-20 resize-y`} value={draft.description} onChange={onText("description")} disabled={disabled || submitting} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[11px] text-secondary">No image upload. Product is created only after AI preview and your explicit confirmation.</p>
        <button
          type="submit"
          disabled={disabled || submitting}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {submitting ? "Submitting..." : "Submit Details"}
        </button>
      </div>
      {submitAttempted && Object.keys(errors).length > 0 ? (
        <p className="mt-2 text-[12px] text-error">Please complete all required fields before submitting.</p>
      ) : null}
    </form>
  );
}


