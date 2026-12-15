"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { fetchInventoryProducts } from "../../../app/inventory/services/inventory.service";
import type { Product } from "../../../app/products/types";
import { ProductMultiSelect } from "../../suppliers/components/ProductMultiSelect";
import type { AiAssistantSupplierFormUi } from "../types";
import {
  SUPPLIER_GRACE_DAYS,
  SUPPLIER_HUB_OPTIONS,
  SUPPLIER_PAYMENT_TERMS,
  buildSupplierSubmissionValues,
  createSupplierDraftFromInitialValues,
  resolveProductNamesToIds,
  validateSupplierFormDraft,
  type SupplierFormDraftValues,
} from "../utils/supplier-form";

type Props = {
  ui: AiAssistantSupplierFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: ReturnType<typeof buildSupplierSubmissionValues>, productNames: string[]) => Promise<void> | void;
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

export function SupplierFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const [draft, setDraft] = useState<SupplierFormDraftValues>(() =>
    createSupplierDraftFromInitialValues(ui.initialValues)
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [unresolvedProductNames, setUnresolvedProductNames] = useState<string[]>([]);
  const initialProductNamesRef = useRef(
    Array.isArray(ui.initialValues?.productNames) ? ui.initialValues.productNames : []
  );

  useEffect(() => {
    let cancelled = false;
    async function loadProducts() {
      try {
        const data = await fetchInventoryProducts();
        if (cancelled) return;
        setProducts(data);
        const names = initialProductNamesRef.current;
        if (names.length > 0) {
          const { ids, unresolved } = resolveProductNamesToIds(names, data);
          setDraft((prev) => ({ ...prev, productIds: prev.productIds.length > 0 ? prev.productIds : ids }));
          setUnresolvedProductNames(unresolved);
        }
      } catch (error) {
        if (cancelled) return;
        setProductsError(error instanceof Error ? error.message : "Products could not be loaded.");
      } finally {
        if (!cancelled) setProductsLoading(false);
      }
    }
    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedProductNames = useMemo(() => {
    const byId = new Map(products.map((p) => [p._id, p.title]));
    return draft.productIds.map((id) => byId.get(id)).filter((name): name is string => Boolean(name));
  }, [draft.productIds, products]);

  const errors = useMemo(
    () => validateSupplierFormDraft(draft, products, unresolvedProductNames),
    [draft, products, unresolvedProductNames]
  );
  const visibleErrors = submitAttempted ? errors : {};

  function setField<K extends keyof SupplierFormDraftValues>(key: K, value: SupplierFormDraftValues[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function onText(key: keyof SupplierFormDraftValues) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setField(key, e.target.value as SupplierFormDraftValues[typeof key]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    const values = buildSupplierSubmissionValues(draft, products, unresolvedProductNames);
    if (!values || disabled || submitting) return;
    await onSubmit(ui.formId, values, selectedProductNames);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 rounded-lg border border-outline-variant bg-surface-container-low p-3 text-on-surface">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="font-body-medium text-body-medium text-on-surface">Supplier details</p>
          <p className="text-[12px] text-secondary">Review and complete the fields below. This will only submit details for AI validation.</p>
        </div>
        <span className="rounded-md bg-surface-container px-2 py-1 text-[11px] text-secondary">Draft</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <div>
          <FieldLabel label="Supplier name" required />
          <input className={inputClass} value={draft.name} onChange={onText("name")} disabled={disabled || submitting} />
          <FieldError message={visibleErrors.name} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Contact person" required />
            <input className={inputClass} value={draft.contactPerson} onChange={onText("contactPerson")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.contactPerson} />
          </div>
          <div>
            <FieldLabel label="Phone" required />
            <input className={inputClass} value={draft.phone} onChange={onText("phone")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.phone} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Email" required />
            <input className={inputClass} type="email" value={draft.email} onChange={onText("email")} disabled={disabled || submitting} />
            <FieldError message={visibleErrors.email} />
          </div>
          <div>
            <FieldLabel label="Payment terms" required />
            <select className={inputClass} value={draft.paymentTerms} onChange={onText("paymentTerms")} disabled={disabled || submitting}>
              <option value="">Select payment terms</option>
              {SUPPLIER_PAYMENT_TERMS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.paymentTerms} />
          </div>
        </div>

        <div>
          <FieldLabel label="Warehouse address" required />
          <input className={inputClass} value={draft.address} onChange={onText("address")} disabled={disabled || submitting} />
          <FieldError message={visibleErrors.address} />
        </div>

        <div>
          <FieldLabel label="Products supplied" required />
          <ProductMultiSelect
            selectedIds={draft.productIds}
            onChange={(ids) => {
              setUnresolvedProductNames([]);
              setField("productIds", ids);
            }}
            products={products}
            loading={productsLoading}
            error={productsError}
          />
          <p className="mt-1 text-[11px] text-secondary">Select one or more products. Zero-stock products can be selected.</p>
          <FieldError message={visibleErrors.productIds} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="Opening balance (PKR)" />
            <input className={inputClass} inputMode="decimal" value={draft.openingBalance} onChange={onText("openingBalance")} disabled={disabled || submitting} placeholder="0" />
            <p className="mt-1 text-[11px] text-secondary">Leave as 0 if there is no opening balance.</p>
            <FieldError message={visibleErrors.openingBalance} />
          </div>
          <div>
            <FieldLabel label="Commercial hub" />
            <select className={inputClass} value={draft.hub} onChange={onText("hub")} disabled={disabled || submitting}>
              <option value="">Select hub (optional)</option>
              {SUPPLIER_HUB_OPTIONS.map((h) => (
                <option key={h.value} value={h.value}>{h.label}</option>
              ))}
            </select>
            <FieldError message={visibleErrors.hub} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="NTN / Tax ID" />
            <input className={inputClass} value={draft.ntn} onChange={onText("ntn")} disabled={disabled || submitting} />
          </div>
          <div>
            <FieldLabel label="Grace days" />
            <select className={inputClass} value={draft.graceDays} onChange={onText("graceDays")} disabled={disabled || submitting}>
              <option value="">Select grace days (optional)</option>
              {SUPPLIER_GRACE_DAYS.map((g) => (
                <option key={g} value={String(g)}>{g} days</option>
              ))}
            </select>
            <FieldError message={visibleErrors.graceDays} />
          </div>
        </div>

        <div>
          <FieldLabel label="Notes" />
          <textarea className={`${inputClass} min-h-20 resize-y`} value={draft.notes} onChange={onText("notes")} disabled={disabled || submitting} />
          <FieldError message={visibleErrors.notes} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[11px] text-secondary">Supplier is created only after AI preview and your explicit confirmation.</p>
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
