"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/app/products/types";
import type { Supplier } from "@/features/suppliers/types";
import { SupplierAutocomplete } from "@/features/purchases/components/SupplierAutocomplete";
import { DateTextInput } from "@/features/purchases/components/DateTextInput";
import { PurchasePreviewDialog } from "@/features/purchases/components/PurchasePreviewDialog";
import { PURCHASE_CREATE_STATUSES } from "@/features/purchases/constants";
import { calculatePurchaseTotals, formatRs, paymentTermsLabel } from "@/features/purchases/utils";
import { parseMoneyInput } from "@/app/lib/units";
import type { AiAssistantPurchaseFormUi, PurchaseFormSubmissionValues } from "../types";
import { PURCHASE_FORM_MAX_ITEMS } from "../constants";
import {
  addDaysIso,
  buildPurchaseSubmissionValues,
  catalogUnitPriceForProduct,
  countCommittedPendingItems,
  createDefaultPurchaseDraft,
  createDraftFromInitialValues,
  createEmptyPurchaseLineDraft,
  findCatalogProductByBarcode,
  formatMoneyInput,
  getPurchaseStatusNote,
  getSupplierCatalogProducts,
  hasPurchaseFormErrors,
  isStockLockedDraft,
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
  const [localError, setLocalError] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [scanValue, setScanValue] = useState("");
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
  const stockLocked = isStockLockedDraft(draft);
  const mode = ui.mode || (draft.purchaseCode ? "edit" : "create");
  const statusNote = getPurchaseStatusNote(draft.status, mode);
  const counts = countCommittedPendingItems(draft.items);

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
    setLocalError(null);
  }

  function handleSupplierQueryChange(value: string) {
    if (stockLocked) return;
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
    if (stockLocked) return;
    if (existingProductIds.has(product._id)) {
      setLocalNotice(`"${product.title}" is already added.`);
      return;
    }
    if (draft.items.length >= PURCHASE_FORM_MAX_ITEMS) {
      setLocalNotice(`You can add up to ${PURCHASE_FORM_MAX_ITEMS} products.`);
      return;
    }
    setLocalError(null);
    setLocalNotice(null);
    setDraft((prev) => ({ ...prev, items: [...prev.items, createEmptyPurchaseLineDraft(product)] }));
  }

  function handleBarcodeScan() {
    if (stockLocked) return;
    if (!selectedSupplier) {
      setLocalError("Select a supplier before scanning products.");
      return;
    }
    const code = scanValue.trim();
    if (!code) return;
    const product = findCatalogProductByBarcode(catalogProducts, code);
    if (!product) {
      setLocalError(
        catalogProducts.length === 0
          ? "No products available for this supplier."
          : `No linked catalog product found for “${code}”.`
      );
      return;
    }
    if (existingProductIds.has(product._id)) {
      setLocalNotice(`"${product.title}" is already added.`);
      setScanValue("");
      setScanOpen(false);
      return;
    }
    handleAddProduct(product);
    setLocalNotice(`${product.title} added to line items.`);
    setScanValue("");
    setScanOpen(false);
  }

  async function handleSubmit() {
    setSubmitAttempted(true);
    setLocalError(null);
    const nextErrors = validatePurchaseDraft(draft, lookups.suppliers, lookups.products);
    if (hasPurchaseFormErrors(nextErrors)) return;
    const values = buildPurchaseSubmissionValues(draft);
    const supplierName = selectedSupplier?.name || supplierQuery || "Supplier";
    await onSubmit(ui.formId, values, supplierName);
  }

  function handlePreview() {
    setLocalError(null);
    setPreviewOpen(true);
  }

  const previewSupplier = selectedSupplier
    ? {
        id: selectedSupplier.id,
        code: selectedSupplier.code,
        name: selectedSupplier.name,
        contact: selectedSupplier.contact,
        hub: selectedSupplier.hub,
        hubKey: selectedSupplier.hubKey,
        region: selectedSupplier.region,
        phone: selectedSupplier.phone,
        email: selectedSupplier.email,
        address: selectedSupplier.address,
        ntn: selectedSupplier.ntn,
        paymentTerms: selectedSupplier.paymentTerms,
        openingBalance: selectedSupplier.openingBalance,
        openingBalancePaid: selectedSupplier.openingBalancePaid,
        remainingOpeningBalance: selectedSupplier.remainingOpeningBalance,
        openingBalancePayments: selectedSupplier.openingBalancePayments,
        graceDays: selectedSupplier.graceDays,
        notes: selectedSupplier.notes,
        createdBy: selectedSupplier.createdBy,
        totalPurchases: selectedSupplier.totalPurchases,
        outstanding: selectedSupplier.outstanding,
        payableNote: selectedSupplier.payableNote,
        payableTone: selectedSupplier.payableTone,
        lastPurchase: selectedSupplier.lastPurchase,
        lastPurchaseDate: selectedSupplier.lastPurchaseDate,
        createdAt: selectedSupplier.createdAt,
        status: selectedSupplier.status,
        productIds: selectedSupplier.productIds,
      }
    : null;

  const previewItems = draft.items.map((item) => ({
    rowId: item.key,
    productId: item.productId,
    name: item.name,
    sku: item.sku,
    quantity: Math.max(Number(item.quantity) || 0, 0),
    unit: item.unit,
    basePrice: toMoney(item.catalogUnitPrice),
    unitPrice: toMoney(item.unitPrice),
    discount: toMoney(item.discount),
    priceBasis: item.priceBasis,
  }));

  return (
    <div className="mt-3 space-y-3 rounded-lg border border-outline-variant bg-surface-container-low p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[12px] font-semibold text-on-surface">
            {mode === "edit" ? "Edit Purchase" : "Purchase form"}
          </p>
          <p className="mt-0.5 text-[10px] text-secondary">
            Review supplier, products, prices, and totals. No purchase is created until you click Approve &amp; Create Purchase.
          </p>
        </div>
        <div className="text-right">
          <p className="rounded-md border border-outline-variant/60 bg-surface-container px-2 py-1 text-[9px] text-on-surface-variant">
            Terminal ID #WH-KHI-01
          </p>
          {draft.purchaseCode ? (
            <p className="mt-1 text-[10px] font-medium text-on-surface">{draft.purchaseCode}</p>
          ) : null}
        </div>
      </div>

      {lookups.error ? (
        <div className="rounded-md border border-error/30 bg-error-container/20 px-2.5 py-2 text-[11px] text-error">
          {lookups.error}
        </div>
      ) : null}

      {localError ? (
        <div className="rounded-md border border-error/30 bg-error-container/20 px-2.5 py-2 text-[11px] text-error">
          {localError}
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

      {lookups.loading ? (
        <div className="rounded-md border border-outline-variant bg-surface-container px-2.5 py-2 text-[10px] text-on-surface-variant">
          Loading suppliers and products…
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
          disabled={disabled || submitting || lookups.loading || stockLocked}
        />
        {errors.supplierId ? <p className="text-[10px] text-error">{errors.supplierId}</p> : null}
        {selectedSupplier ? (
          <div className="rounded-md border border-outline-variant/60 bg-surface-container px-2.5 py-2 text-[10px] text-on-surface-variant">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-medium text-on-surface">Auto-filled from supplier</span>
              {selectedSupplier.contact ? <span>{selectedSupplier.contact}</span> : null}
              {selectedSupplier.phone ? <span>{selectedSupplier.phone}</span> : null}
              {selectedSupplier.hub || selectedSupplier.region ? <span>{selectedSupplier.hub || selectedSupplier.region}</span> : null}
              <span>{paymentTermsLabel(selectedSupplier.paymentTerms)}</span>
            </div>
            <p className="mt-1 font-medium text-tertiary">Ledger due {formatRs(selectedSupplier.outstanding)}</p>
          </div>
        ) : null}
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
            disabled={disabled || submitting || stockLocked}
            onChange={(e) => setField("status", e.target.value as PurchaseFormDraft["status"])}
            className="h-9 w-full rounded-md border border-input-border bg-input px-2.5 text-[12px] text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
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

      <p className="text-[10px] text-on-surface-variant">{statusNote}</p>
      {stockLocked ? (
        <div className="rounded-md border border-outline-variant bg-surface-container px-2.5 py-2 text-[10px] text-on-surface-variant">
          Stock-locked: supplier, products, quantities, prices, and discounts are locked after goods have been received.
        </div>
      ) : null}
      {draft.status === "Received" ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-[10px] text-amber-900">
          Received status will add stock when the purchase is created.
        </div>
      ) : null}

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-secondary">Product selection</p>
            <p className="text-[10px] text-secondary">{counts.committed} committed / {counts.pending} pending</p>
          </div>
          <button
            type="button"
            onClick={() => setScanOpen((v) => !v)}
            disabled={disabled || submitting || stockLocked}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-primary hover:bg-primary-container/10 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[14px]">qr_code_scanner</span>
            <span>{scanOpen ? "Close barcode scan" : "Bulk scan barcode"}</span>
          </button>
        </div>

        {scanOpen && !stockLocked ? (
          <div className="flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container px-2 py-2">
            <input
              value={scanValue}
              onChange={(e) => setScanValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleBarcodeScan();
                }
              }}
              placeholder="Scan or type SKU / barcode"
              aria-label="Barcode or SKU"
              className="h-8 min-w-0 flex-1 rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={handleBarcodeScan}
              className="h-8 rounded-md bg-primary px-3 text-[11px] font-medium text-on-primary"
            >
              Add item
            </button>
          </div>
        ) : null}

        <PurchaseProductSearch
          products={catalogProducts}
          disabled={disabled || submitting || !selectedSupplier || lookups.loading || stockLocked}
          existingProductIds={existingProductIds}
          onSelect={handleAddProduct}
        />
        {selectedSupplier && catalogProducts.length === 0 ? (
          <p className="text-[10px] text-secondary">No products are linked to this supplier.</p>
        ) : null}
        {errors.items ? <p className="text-[10px] text-error">{errors.items}</p> : null}
      </div>

      <PurchaseLineItems
        items={draft.items}
        productsById={productsById}
        disabled={disabled || submitting}
        stockLocked={stockLocked}
        errors={errors.lineErrors}
        onChange={(items) => setField("items", items)}
      />

      <PurchaseFormSummary
        subtotal={totals.subtotal}
        total={totals.total}
        freight={draft.freight}
        paymentAmount={draft.paymentAmount}
        paymentMethod={draft.paymentMethod}
        paidAmount={0}
        notes={draft.notes}
        selectedSupplier={selectedSupplier}
        disabled={disabled}
        submitting={submitting}
        hasErrors={hasErrors}
        submitAttempted={submitAttempted || showValidation}
        onFreightChange={(value) => setField("freight", value)}
        onPaymentAmountChange={(value) => setField("paymentAmount", value)}
        onPaymentMethodChange={(value) => setField("paymentMethod", value)}
        onNotesChange={(value) => setField("notes", value)}
        onPreview={handlePreview}
        onSubmit={() => void handleSubmit()}
        errors={{ freight: errors.freight, paymentAmount: errors.paymentAmount, paymentMethod: errors.paymentMethod, notes: errors.notes }}
      />

      {onPreviewSubmission ? (
        <button
          type="button"
          onClick={() => {
            const values = buildPurchaseSubmissionValues(draft);
            const supplierName = selectedSupplier?.name || supplierQuery || "Supplier";
            onPreviewSubmission(values, supplierName);
          }}
          className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 text-[11px] text-on-surface hover:bg-surface-container"
        >
          Preview submission JSON (local only)
        </button>
      ) : null}

      <PurchasePreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        purchaseCode={draft.purchaseCode || "AI-PURCHASE-PREVIEW"}
        supplier={previewSupplier}
        items={previewItems}
        totals={totals}
        purchaseDate={draft.purchaseDate}
        expectedDelivery={draft.expectedDelivery}
        invoiceNumber={draft.invoiceNumber}
        notes={draft.notes}
      />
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
