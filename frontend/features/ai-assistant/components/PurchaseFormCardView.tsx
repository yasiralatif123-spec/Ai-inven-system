"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/app/products/types";
import type { Supplier } from "@/features/suppliers/types";
import { SupplierAutocomplete } from "@/features/purchases/components/SupplierAutocomplete";
import { DateTextInput } from "@/features/purchases/components/DateTextInput";
import { PURCHASE_CREATE_STATUSES } from "@/features/purchases/constants";
import { calculatePurchaseTotals } from "@/features/purchases/utils";
import { parseMoneyInput } from "@/app/lib/units";
import type { AiAssistantPurchaseFormUi, PurchaseFormSubmissionValues } from "../types";
import { PURCHASE_FORM_MAX_ITEMS } from "../constants";
import {
  addDaysIso,
  buildPurchaseSubmissionValues,
  catalogUnitPriceForProduct,
  createDefaultPurchaseDraft,
  createDraftFromInitialValues,
  createEmptyPurchaseLineDraft,
  formatMoneyInput,
  getSupplierCatalogProducts,
  hasPurchaseFormErrors,
  validatePurchaseDraft,
  type PurchaseFormDraft,
} from "../utils/purchase-form";
import { PurchaseLineItems } from "./PurchaseLineItems";
import { PurchaseProductSearch } from "./PurchaseProductSearch";
import { PurchaseFormSummary } from "./PurchaseFormSummary";

export type PurchaseFormCardViewProps = {
  ui: AiAssistantPurchaseFormUi;
  lookups: {
    suppliers: Supplier[];
    products: Product[];
    loading: boolean;
    error: string | null;
  };
  disabled?: boolean;
  submitting?: boolean;
  onSubmit: (formId: string, values: PurchaseFormSubmissionValues, supplierName: string) => Promise<void> | void;
  /** Dev/test only - renders a preview action and can show validation immediately. */
  showValidation?: boolean;
  /** Dev/test only - receives the built payload without submitting. */
  onPreviewSubmission?: (values: PurchaseFormSubmissionValues, supplierName: string) => void;
};

function toMoney(value: unknown): number {
  const n = typeof value === "number" ? value : parseMoneyInput(String(value ?? ""));
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

type InnerProps = PurchaseFormCardViewProps & {
  initialDraft: PurchaseFormDraft;
  initialSupplierQuery: string;
  initialWarnings: string[];
};

function PurchaseFormCardInner({
  ui,
  lookups,
  disabled = false,
  submitting = false,
  onSubmit,
  showValidation = false,
  onPreviewSubmission,
  initialDraft,
  initialSupplierQuery,
  initialWarnings,
}: InnerProps) {
  const [draft, setDraft] = useState<PurchaseFormDraft>(initialDraft);
  const [supplierQuery, setSupplierQuery] = useState(initialSupplierQuery);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [localNotice, setLocalNotice] = useState<string | null>(null);
  const resolutionWarnings = initialWarnings;

  const selectedSupplier = useMemo(
    () => lookups.suppliers.find((s) => s.id === draft.supplierId) || null,
    [lookups.suppliers, draft.supplierId]
  );

  const catalogProducts = useMemo(
    () => getSupplierCatalogProducts(lookups.products, selectedSupplier),
    [lookups.products, selectedSupplier]
  );
  const productsById = useMemo(() => new Map(lookups.products.map((p) => [p._id, p])), [lookups.products]);
  const existingProductIds = useMemo(() => new Set(draft.items.map((i) => i.productId)), [draft.items]);

  const totals = useMemo(
    () =>
      calculatePurchaseTotals(
        draft.items.map((item) => ({
          rowId: item.key,
          productId: item.productId,
          name: item.name,
          sku: item.sku,
          quantity: Number(item.quantity),
          unit: item.unit,
          unitPrice: toMoney(item.unitPrice),
          discount: toMoney(item.discount),
          priceBasis: "manual" as const,
          basePrice: 0,
          baseQuantity: 0,
          lineTotal: 0,
        })),
        toMoney(draft.freight)
      ),
    [draft.items, draft.freight]
  );

  const errors = useMemo(
    () => (submitAttempted || showValidation ? validatePurchaseDraft(draft, lookups.suppliers, lookups.products) : {}),
    [draft, lookups.suppliers, lookups.products, submitAttempted, showValidation]
  );
  const hasErrors = useMemo(() => hasPurchaseFormErrors(errors), [errors]);

  function setField<K extends keyof PurchaseFormDraft>(key: K, value: PurchaseFormDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleSupplierSelect(supplier: Supplier) {
    const nextCatalogIds = new Set((supplier.productIds || []).filter(Boolean));
    setDraft((prev) => {
      const keptItems = prev.items.filter((item) => nextCatalogIds.has(item.productId));
      const removedCount = prev.items.length - keptItems.length;
      if (removedCount > 0) {
        setLocalNotice(`${removedCount} item(s) were removed because they are not linked to the selected supplier.`);
      } else {
        setLocalNotice(null);
      }
      const repriced = keptItems.map((item) => {
        const product = productsById.get(item.productId);
        if (!product) return item;
        const catalogPrice = catalogUnitPriceForProduct(product, item.unit);
        const catalogPriceText = formatMoneyInput(catalogPrice);
        if (item.priceBasis === "manual") {
          return { ...item, catalogUnitPrice: catalogPriceText };
        }
        return {
          ...item,
          unitPrice: catalogPriceText,
          catalogUnitPrice: catalogPriceText,
          priceBasis: "catalog" as const,
        };
      });
      return {
        ...prev,
        supplierId: supplier.id,
        items: repriced,
      };
    });
    setSupplierQuery(supplier.name);
  }

  function handleSupplierQueryChange(value: string) {
    setSupplierQuery(value);
    if (selectedSupplier && value !== selectedSupplier.name) {
      setDraft((prev) => ({ ...prev, supplierId: "", items: [] }));
      setLocalNotice(null);
    }
    if (!value.trim()) {
      setDraft((prev) => ({ ...prev, supplierId: "", items: [] }));
      setLocalNotice(null);
    }
  }

  function handleAddProduct(product: Product) {
    if (existingProductIds.has(product._id)) {
      setLocalNotice(`"${product.title}" is already added.`);
      return;
    }
    if (draft.items.length >= PURCHASE_FORM_MAX_ITEMS) {
      setLocalNotice(`You can add up to ${PURCHASE_FORM_MAX_ITEMS} products.`);
      return;
    }
    setLocalNotice(null);
    setDraft((prev) => ({ ...prev, items: [...prev.items, createEmptyPurchaseLineDraft(product)] }));
  }

  async function handleSubmit() {
    setSubmitAttempted(true);
    const nextErrors = validatePurchaseDraft(draft, lookups.suppliers, lookups.products);
    if (hasPurchaseFormErrors(nextErrors)) return;
    const values = buildPurchaseSubmissionValues(draft);
    const supplierName = selectedSupplier?.name || supplierQuery || "Supplier";
    await onSubmit(ui.formId, values, supplierName);
  }

  function handlePreview() {
    const values = buildPurchaseSubmissionValues(draft);
    const supplierName = selectedSupplier?.name || supplierQuery || "Supplier";
    onPreviewSubmission?.(values, supplierName);
  }

  return (
    <div className="mt-3 space-y-3 rounded-lg border border-outline-variant bg-surface-container-low p-3">
      <div>
        <p className="text-[12px] font-semibold text-on-surface">Purchase form</p>
        <p className="mt-0.5 text-[10px] text-secondary">
          Review supplier, products, prices, and totals. No purchase is created until you click Approve &amp; Create Purchase.
        </p>
      </div>

      {lookups.error ? (
        <div className="rounded-md border border-error/30 bg-error-container/20 px-2.5 py-2 text-[11px] text-error">
          {lookups.error}
        </div>
      ) : null}

      {resolutionWarnings.length > 0 ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-[10px] text-amber-900">
          {resolutionWarnings.map((warning) => (
            <p key={warning}>{warning}</p>
          ))}
        </div>
      ) : null}

      {localNotice ? (
        <div className="rounded-md border border-outline-variant bg-surface-container px-2.5 py-2 text-[10px] text-on-surface-variant">
          {localNotice}
        </div>
      ) : null}

      <div className="space-y-2">
        <SupplierAutocomplete
          value={supplierQuery}
          onChange={handleSupplierQueryChange}
          onSelect={handleSupplierSelect}
          suppliers={lookups.suppliers}
          loading={lookups.loading}
          error={lookups.error}
          disabled={disabled || submitting || lookups.loading}
        />
        {errors.supplierId ? <p className="text-[10px] text-error">{errors.supplierId}</p> : null}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-[10px] text-secondary">Purchase date</span>
          <div className={disabled || submitting ? "pointer-events-none opacity-60" : ""}>
            <DateTextInput
              value={draft.purchaseDate}
              onChange={(value) => {
                setDraft((prev) => {
                  const next = { ...prev, purchaseDate: value };
                  if (next.expectedDelivery < value) next.expectedDelivery = addDaysIso(value, 3);
                  return next;
                });
              }}
              ariaLabel="Purchase date"
            />
          </div>
          {errors.purchaseDate ? <p className="mt-1 text-[10px] text-error">{errors.purchaseDate}</p> : null}
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] text-secondary">Expected delivery</span>
          <div className={disabled || submitting ? "pointer-events-none opacity-60" : ""}>
            <DateTextInput
              value={draft.expectedDelivery}
              onChange={(value) => setField("expectedDelivery", value)}
              ariaLabel="Expected delivery date"
            />
          </div>
          {errors.expectedDelivery ? <p className="mt-1 text-[10px] text-error">{errors.expectedDelivery}</p> : null}
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-[10px] text-secondary">Supplier invoice #</span>
          <input
            value={draft.invoiceNumber}
            disabled={disabled || submitting}
            onChange={(e) => setField("invoiceNumber", e.target.value)}
            placeholder="Optional"
            className="h-9 w-full rounded-md border border-input-border bg-input px-2.5 text-[12px] text-on-surface focus:border-primary focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] text-secondary">Status</span>
          <select
            value={draft.status}
            disabled={disabled || submitting}
            onChange={(e) => setField("status", e.target.value as PurchaseFormDraft["status"])}
            className="h-9 w-full rounded-md border border-input-border bg-input px-2.5 text-[12px] text-on-surface focus:border-primary focus:outline-none"
          >
            {PURCHASE_CREATE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status ? <p className="mt-1 text-[10px] text-error">{errors.status}</p> : null}
        </label>
      </div>

      {draft.status === "Received" ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-[10px] text-amber-900">
          Received status will add stock when the purchase is created.
        </div>
      ) : null}

      <PurchaseProductSearch
        products={catalogProducts}
        disabled={disabled || submitting || !selectedSupplier || lookups.loading}
        existingProductIds={existingProductIds}
        onSelect={handleAddProduct}
      />
      {selectedSupplier && catalogProducts.length === 0 ? (
        <p className="text-[10px] text-secondary">No products are linked to this supplier.</p>
      ) : null}
      {errors.items ? <p className="text-[10px] text-error">{errors.items}</p> : null}

      <PurchaseLineItems
        items={draft.items}
        productsById={productsById}
        disabled={disabled || submitting}
        errors={errors.lineErrors}
        onChange={(items) => setField("items", items)}
      />

      <label className="block">
        <span className="mb-1 block text-[10px] text-secondary">Notes</span>
        <textarea
          value={draft.notes}
          disabled={disabled || submitting}
          onChange={(e) => setField("notes", e.target.value)}
          rows={2}
          maxLength={2000}
          placeholder="Optional notes"
          className="w-full rounded-md border border-input-border bg-input px-2.5 py-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
        />
        {errors.notes ? <p className="mt-1 text-[10px] text-error">{errors.notes}</p> : null}
      </label>

      <PurchaseFormSummary
        subtotal={totals.subtotal}
        total={totals.total}
        freight={draft.freight}
        paymentAmount={draft.paymentAmount}
        paymentMethod={draft.paymentMethod}
        disabled={disabled}
        submitting={submitting}
        hasErrors={hasErrors}
        submitAttempted={submitAttempted || showValidation}
        onFreightChange={(value) => setField("freight", value)}
        onPaymentAmountChange={(value) => setField("paymentAmount", value)}
        onPaymentMethodChange={(value) => setField("paymentMethod", value)}
        onSubmit={() => void handleSubmit()}
        errors={{ freight: errors.freight, paymentAmount: errors.paymentAmount, paymentMethod: errors.paymentMethod }}
      />

      {onPreviewSubmission ? (
        <button
          type="button"
          onClick={handlePreview}
          className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 text-[11px] text-on-surface hover:bg-surface-container"
        >
          Preview submission JSON (local only)
        </button>
      ) : null}
    </div>
  );
}

export function PurchaseFormCardView(props: PurchaseFormCardViewProps) {
  const { ui, lookups } = props;
  const hasLookups = lookups.suppliers.length > 0 || lookups.products.length > 0;

  const resolved = useMemo(() => {
    if (!hasLookups) {
      return {
        draft: createDefaultPurchaseDraft(),
        warnings: [] as string[],
        supplierQuery: String(ui.initialValues?.supplierName || ""),
      };
    }
    const r = createDraftFromInitialValues(ui.initialValues, lookups.suppliers, lookups.products);
    const supplier = lookups.suppliers.find((s) => s.id === r.draft.supplierId);
    return {
      draft: r.draft,
      warnings: r.warnings,
      supplierQuery: supplier?.name || String(ui.initialValues?.supplierName || ""),
    };
  }, [hasLookups, ui.initialValues, lookups.suppliers, lookups.products]);

  // Key resets local form state when lookups become ready or form identity changes.
  const resetKey = `${ui.formId}:${hasLookups ? "ready" : "loading"}`;

  return (
    <PurchaseFormCardInner
      key={resetKey}
      {...props}
      initialDraft={resolved.draft}
      initialSupplierQuery={resolved.supplierQuery}
      initialWarnings={resolved.warnings}
    />
  );
}
