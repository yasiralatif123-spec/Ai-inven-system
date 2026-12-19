"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { fetchInventoryProducts } from "../../../app/inventory/services/inventory.service";
import type { Product } from "../../../app/products/types";
import { ProductMultiSelect } from "../../suppliers/components/ProductMultiSelect";
import type { AiAssistantSupplierFormUi, SupplierFormSubmissionValues } from "../types";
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

type PendingSupplierConfirmation = {
  formId: string;
  values: SupplierFormSubmissionValues;
  productNames: string[];
};

type Props = {
  ui: AiAssistantSupplierFormUi;
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (
    formId: string,
    values: ReturnType<typeof buildSupplierSubmissionValues>,
    productNames: string[]
  ) => Promise<boolean> | boolean;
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

export function SupplierFormCard({ ui, disabled, submitting, onSubmit }: Props) {
  const [formId] = useState<string>(() => createFormId());
  const [draft, setDraft] = useState<SupplierFormDraftValues>(() =>
    createSupplierDraftFromInitialValues(ui.initialValues)
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [unresolvedProductNames, setUnresolvedProductNames] = useState<string[]>([]);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingSupplierConfirmation | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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

  const selectedProducts = useMemo(() => {
    const byId = new Map(products.map((p) => [p._id, p]));
    return draft.productIds
      .map((id) => byId.get(id))
      .filter((product): product is Product => Boolean(product));
  }, [draft.productIds, products]);

  const selectedProductNames = useMemo(
    () => selectedProducts.map((p) => p.title),
    [selectedProducts]
  );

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    const values = buildSupplierSubmissionValues(draft, products, unresolvedProductNames);
    if (!values || disabled || submitting || submitted || confirming) return;
    setPendingConfirmation({
      formId,
      values,
      productNames: selectedProductNames,
    });
  }

  function handleCancelConfirmation() {
    if (confirming) return;
    setPendingConfirmation(null);
  }

  async function handleConfirmSubmission() {
    if (!pendingConfirmation || confirming || submitted) return;
    setConfirming(true);
    try {
      const ok = (await onSubmit(pendingConfirmation.formId, pendingConfirmation.values, pendingConfirmation.productNames)) === true;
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
  const submitTitle = submitted ? "Supplier creation request already submitted." : undefined;

  const paymentLabel = (value: SupplierFormSubmissionValues["paymentTerms"]) =>
    SUPPLIER_PAYMENT_TERMS.find((t) => t.value === value)?.label ?? value;
  const hubLabel = (value: SupplierFormSubmissionValues["hub"]) =>
    value ? (SUPPLIER_HUB_OPTIONS.find((h) => h.value === value)?.label ?? value) : "(none)";

  return (
    <>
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
            <input className={inputClass} value={draft.name} onChange={onText("name")} disabled={disabled || submitting || submitted} />
            <FieldError message={visibleErrors.name} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Contact person" required />
              <input className={inputClass} value={draft.contactPerson} onChange={onText("contactPerson")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.contactPerson} />
            </div>
            <div>
              <FieldLabel label="Phone" required />
              <input className={inputClass} value={draft.phone} onChange={onText("phone")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.phone} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel label="Email" required />
              <input className={inputClass} type="email" value={draft.email} onChange={onText("email")} disabled={disabled || submitting || submitted} />
              <FieldError message={visibleErrors.email} />
            </div>
            <div>
              <FieldLabel label="Payment terms" required />
              <select className={inputClass} value={draft.paymentTerms} onChange={onText("paymentTerms")} disabled={disabled || submitting || submitted}>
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
            <input className={inputClass} value={draft.address} onChange={onText("address")} disabled={disabled || submitting || submitted} />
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
              <input className={inputClass} inputMode="decimal" value={draft.openingBalance} onChange={onText("openingBalance")} disabled={disabled || submitting || submitted} placeholder="0" />
              <p className="mt-1 text-[11px] text-secondary">Leave as 0 if there is no opening balance.</p>
              <FieldError message={visibleErrors.openingBalance} />
            </div>
            <div>
              <FieldLabel label="Commercial hub" />
              <select className={inputClass} value={draft.hub} onChange={onText("hub")} disabled={disabled || submitting || submitted}>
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
              <input className={inputClass} value={draft.ntn} onChange={onText("ntn")} disabled={disabled || submitting || submitted} />
            </div>
            <div>
              <FieldLabel label="Grace days" />
              <select className={inputClass} value={draft.graceDays} onChange={onText("graceDays")} disabled={disabled || submitting || submitted}>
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
            <textarea className={`${inputClass} min-h-20 resize-y`} value={draft.notes} onChange={onText("notes")} disabled={disabled || submitting || submitted} />
            <FieldError message={visibleErrors.notes} />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[11px] text-secondary">Supplier is created only after AI preview and your explicit confirmation.</p>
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
          <p className="mt-2 text-[12px] text-secondary">Supplier creation request already submitted.</p>
        ) : null}
      </form>

      {pendingConfirmation && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Confirm supplier creation"
            >
              <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-outline-variant bg-surface-container-lowest p-5 text-on-surface shadow-xl">
                <div className="mb-4">
                  <p className="font-body-medium text-body-medium text-on-surface">Confirm supplier creation</p>
                  <p className="mt-1 text-[12px] text-secondary">
                    Review the details below. Confirm will send this supplier creation request through the AI Assistant.
                  </p>
                </div>

                <div className="space-y-3 text-[13px]">
                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">Form</p>
                    <p className="mt-1"><span className="text-secondary">Type:</span> supplier_form</p>
                    <p className="mt-1 break-all"><span className="text-secondary">Form ID:</span> {pendingConfirmation.formId}</p>
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">Supplier information</p>
                    <div className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                      <p><span className="text-secondary">Supplier name:</span> {pendingConfirmation.values.name}</p>
                      <p><span className="text-secondary">Contact person:</span> {pendingConfirmation.values.contactPerson}</p>
                      <p><span className="text-secondary">Phone:</span> {pendingConfirmation.values.phone}</p>
                      <p><span className="text-secondary">Email:</span> {pendingConfirmation.values.email}</p>
                      <p className="sm:col-span-2"><span className="text-secondary">Warehouse address:</span> {pendingConfirmation.values.address}</p>
                      <p><span className="text-secondary">Payment terms:</span> {paymentLabel(pendingConfirmation.values.paymentTerms)}</p>
                      <p><span className="text-secondary">Opening balance (PKR):</span> {pendingConfirmation.values.openingBalance}</p>
                      <p><span className="text-secondary">Commercial hub:</span> {hubLabel(pendingConfirmation.values.hub)}</p>
                      <p><span className="text-secondary">NTN / Tax ID:</span> {displayValue(pendingConfirmation.values.ntn)}</p>
                      <p><span className="text-secondary">Grace days:</span> {pendingConfirmation.values.graceDays ?? "(none)"}</p>
                      <p className="sm:col-span-2 whitespace-pre-wrap"><span className="text-secondary">Notes:</span> {displayValue(pendingConfirmation.values.notes)}</p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">Selected products</p>
                    {selectedProducts.length === 0 ? (
                      <p className="mt-2 text-secondary">(none)</p>
                    ) : (
                      <ul className="mt-2 space-y-1">
                        {selectedProducts.map((product) => (
                          <li key={product._id} className="break-words">
                            <span className="text-on-surface">{product.title}</span>
                            <span className="text-secondary"> ({product.sku})</span>
                            <span className="text-secondary"> — ID: {product._id}</span>
                          </li>
                        ))}
                      </ul>
                    )}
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
