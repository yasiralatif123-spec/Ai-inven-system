"use client";


import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "../../../app/products/types";
import { normalizeUnit } from "../../../app/lib/units";
import type { Supplier } from "../../suppliers/types";
import { usePurchaseLookups } from "../hooks/usePurchaseLookups";
import {
  createPurchase,
  fetchNextPurchaseCode,
  fetchPurchase,
  recordPurchasePayment,
  updatePurchase,
} from "../services/purchase.service";
import type { CreatePurchaseStatus, PurchaseDto, PurchaseLineItem } from "../types";
import {
  addDays,
  calculatePurchaseTotals,
  formatRs,
  purchaseBasePrice,
  purchaseSupplierToSupplier,
  purchaseUnitPrice,
  toIsoDate,
} from "../utils";
import { canSavePurchaseStatus } from "../constants";
import { CreatePurchaseHeader } from "./CreatePurchaseHeader";
import { PurchaseContextCard } from "./PurchaseContextCard";
import { PurchaseItemsTable } from "./PurchaseItemsTable";
import { PurchasePreviewDialog } from "./PurchasePreviewDialog";
import { PurchaseSummaryCard } from "./PurchaseSummaryCard";

const DEFAULT_NOTES =
  "Deliver to Karachi Central Warehouse (Gate 3 - Godown A). Confirm bilty receipt upon unloading.";

let nextRowId = 0;

function createRow(): PurchaseLineItem {
  nextRowId += 1;
  return {
    rowId: `line-${nextRowId}`,
    productId: "",
    name: "",
    sku: "",
    quantity: 0,
    unit: "Carton",
    basePrice: 0,
    unitPrice: 0,
    discount: 0,
  };
}

function availableStock(product: Product): number {
  return Math.max(Number(product.openingStock) || 0, 0);
}

function defaultFlavorsFor(_product: Product, _supplier: Supplier | null): string[] {
  return [];
}

function sameFlavorMap(
  left: Record<string, string[]> | undefined,
  right: Record<string, string[]> | undefined
): boolean {
  const a = left || {};
  const b = right || {};
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  return (
    aKeys.length === bKeys.length &&
    aKeys.every(
      (key) =>
        Object.prototype.hasOwnProperty.call(b, key) &&
        [].join("\u0000") === [].join("\u0000")
    )
  );
}

function supplierLabel(supplier: Supplier): string {
  return `${supplier.name} (#${supplier.code})`;
}

export function CreatePurchaseView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const supplierIdParam = searchParams.get("supplierId");
  const productIdParam = searchParams.get("product");
  const stockParam = searchParams.get("stock");
  const lowStockParam = searchParams.get("lowStock");
  const quantityParam = searchParams.get("quantity");
  const { suppliers, products, suppliersLoading, productsLoading, error: lookupError } =
    usePurchaseLookups();

  const [purchaseCode, setPurchaseCode] = useState("PO-2042");
  const [supplierQuery, setSupplierQuery] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [purchaseDate, setPurchaseDate] = useState("");
  const [expectedDelivery, setExpectedDelivery] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [status, setStatus] = useState<CreatePurchaseStatus>("Draft");
  const [items, setItems] = useState<PurchaseLineItem[]>(() => [createRow()]);
  const [freight, setFreight] = useState(0);
  const [notes, setNotes] = useState(DEFAULT_NOTES);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState<PurchaseDto | null>(null);
  const [loadingPurchase, setLoadingPurchase] = useState(false);
  const supplierPreselectedRef = useRef(false);
  const lowStockPrefillRef = useRef(false);
  const supplierPrefillRef = useRef(false);

  useEffect(() => {
    if (editId) return;

    supplierPreselectedRef.current = false;
    lowStockPrefillRef.current = false;
    supplierPrefillRef.current = false;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      const today = toIsoDate(new Date());

      setPurchaseCode("PO-2042");
      setSupplierQuery("");
      setSelectedSupplier(null);
      setPurchaseDate(today);
      setExpectedDelivery(addDays(today, 3));
      setInvoiceNumber("");
      setStatus("Draft");
      setItems([createRow()]);
      setFreight(0);
      setNotes(DEFAULT_NOTES);
      setPaymentAmount(0);
      setPaymentMethod("Cash");
      setSaving(false);
      setError(null);
      setNotice(null);
      setPreviewOpen(false);
      setEditingPurchase(null);
      setLoadingPurchase(false);

      fetchNextPurchaseCode()
        .then((code) => {
          if (!cancelled) setPurchaseCode(code);
        })
        .catch(() => {
          // Keep the design default when the API is unavailable.
        });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [editId]);

  useEffect(() => {
    if (editId || supplierPreselectedRef.current || suppliers.length === 0 || selectedSupplier) return;

    if (!supplierIdParam) return;

    const target = suppliers.find((supplier) => supplier.id === supplierIdParam);
    if (!target) return;

    const timer = window.setTimeout(() => {
      supplierPreselectedRef.current = true;
      setSelectedSupplier(target);
      setSupplierQuery(supplierLabel(target));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [editId, selectedSupplier, supplierIdParam, suppliers]);

  useEffect(() => {
    if (!editId) return;

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setSaving(false);
      setError(null);
      setNotice(null);
      setPreviewOpen(false);
      setEditingPurchase(null);
      setPaymentAmount(0);
      setPaymentMethod("Cash");
      setLoadingPurchase(true);
      try {
        const purchase = await fetchPurchase(editId);
        if (cancelled) return;

        setEditingPurchase(purchase);
        setPurchaseCode(purchase.purchaseNumber);
        setSupplierQuery(
          `${purchase.supplier.name} (#${purchase.supplier.code})`.trim()
        );
        setSelectedSupplier(purchaseSupplierToSupplier(purchase));
        setPurchaseDate(toIsoDate(purchase.purchaseDate));
        setExpectedDelivery(toIsoDate(purchase.expectedDelivery));
        setInvoiceNumber(purchase.invoiceNumber || "");
        setStatus(purchase.status as CreatePurchaseStatus);
        setFreight(Number(purchase.financials?.freight) || 0);
        setNotes(purchase.notes || "");
        setPaymentAmount(0);
        setPaymentMethod("Cash");
        setItems(
          purchase.items.map((item, index) => {
            nextRowId += 1;
            return {
              rowId: `line-${nextRowId}`,
              id: item.id,
              itemIndex: index,
              productId: item.productId || "",
              name: item.name,
              sku: item.sku || "",
              quantity: item.quantity,
              availableStock: Number(item.availableStock) || 0,
              receivedQuantity: Number(item.receivedQuantity) || 0,
              unit: item.unit,
              priceBasis: item.priceBasis,
              basePrice: item.basePrice,
              unitPrice: item.unitPrice,
              discount: item.discount || 0,
            };
          })
        );
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load the purchase for editing."
          );
        }
      } finally {
        if (!cancelled) setLoadingPurchase(false);
      }
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [editId]);

  useEffect(() => {
    if (!notice && !error) return;
    const timer = window.setTimeout(() => {
      setNotice(null);
      setError(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [notice, error]);

  const totals = useMemo(() => calculatePurchaseTotals(items, freight), [freight, items]);
  const paidAmount = editingPurchase ? Number(editingPurchase.paidAmount) || 0 : 0;
  const remainingAmount = Math.max(totals.total - paidAmount, 0);
  // defaults when it is available, without writing derived state back to state.
  const activeSupplier = useMemo(() => {
    if (!selectedSupplier?.id) return selectedSupplier;
    return suppliers.find((supplier) => supplier.id === selectedSupplier.id) || selectedSupplier;
  }, [selectedSupplier, suppliers]);

  // Arriving from a dashboard or notification stock alert preloads that product
  // into the first line. Unit price stays at 0 in the form; totals and the saved
  // record still use the authoritative product purchase price.
  useEffect(() => {
    if (editId || !productIdParam || lowStockPrefillRef.current || products.length === 0) return;

    const product = products.find((candidate) => candidate._id === productIdParam);
    if (!product) return;

    const parsedStock = Number(stockParam);
    const stock =
      stockParam !== null && Number.isFinite(parsedStock)
        ? Math.max(parsedStock, 0)
        : availableStock(product);

    const parsedQuantity = Number(quantityParam);
    const suggestedQuantity =
      quantityParam !== null && Number.isFinite(parsedQuantity)
        ? Math.max(Math.trunc(parsedQuantity), 0)
        : 0;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || lowStockPrefillRef.current) return;
      lowStockPrefillRef.current = true;

      setItems((current) => {
        const first = current[0] ?? createRow();
        const prefilled: PurchaseLineItem = {
          ...first,
          productId: product._id,
          name: product.title,
          sku: product.sku,
          quantity: first.quantity || suggestedQuantity,
          availableStock: stock,
          lowStock: lowStockParam === "1",
          basePrice: purchaseBasePrice(product),
          priceBasis: "catalog",
          unitPrice: purchaseUnitPrice(product, normalizeUnit(product.uom) || "Carton"),
          unit: normalizeUnit(product.uom) || "Carton",
        };
        return [prefilled, ...current.slice(1)];
      });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    editId,
    productIdParam,
    stockParam,
    lowStockParam,
    quantityParam,
    products,
    activeSupplier,
  ]);

  // Supplier prefill is separate from the line-item values above. Suppliers and
  // products load in parallel, so waiting for both here avoids a race where the
  // product is prefilled before the supplier list is available.
  useEffect(() => {
    if (
      editId ||
      !productIdParam ||
      supplierIdParam ||
      selectedSupplier ||
      supplierPrefillRef.current ||
      products.length === 0 ||
      suppliers.length === 0
    ) {
      return;
    }

    const product = products.find((candidate) => candidate._id === productIdParam);
    if (!product) return;

    const linkedSupplier = suppliers.find((candidate) =>
      (candidate.productIds || []).includes(product._id)
    );
    if (!linkedSupplier) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || supplierPrefillRef.current || selectedSupplier) return;
      supplierPrefillRef.current = true;
      setSelectedSupplier(linkedSupplier);
      setSupplierQuery(supplierLabel(linkedSupplier));
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [editId, productIdParam, products, suppliers, supplierIdParam, selectedSupplier]);

  const availableProducts = useMemo(() => {
    if (!activeSupplier) return [];
    const linkedIds = new Set(activeSupplier.productIds || []);
    return products.filter((product) => linkedIds.has(product._id));
  }, [products, activeSupplier]);

  const emptyProductsMessage = suppliersLoading
    ? "Loading suppliers…"
    : suppliers.length === 0
      ? "No suppliers have been created yet."
      : !activeSupplier
        ? "Select a supplier to see products."
        : "No products available for this supplier";

  const unitsLabel = useMemo(() => {
    const totalQuantity = items.reduce((sum, item) => sum + Math.max(item.quantity || 0, 0), 0);
    const cartonQuantity = items
      .filter((item) => item.unit.toLowerCase() === "carton")
      .reduce((sum, item) => sum + Math.max(item.quantity || 0, 0), 0);
    return cartonQuantity > 0
      ? `Cartons Total: ${cartonQuantity} cartons`
      : `Units Total: ${totalQuantity} units`;
  }, [items]);

  function updateItem(rowId: string, patch: Partial<PurchaseLineItem>) {
    setItems((current) =>
      current.map((item) => {
        if (item.rowId !== rowId) return item;
        const next = { ...item, ...patch };
        // Quantity changes must not overwrite an explicitly entered price.
        // Unit changes reprice catalog lines from the canonical per-Piece price.
        if (!Object.prototype.hasOwnProperty.call(patch, "unit") || !next.productId) return next;

        const product = products.find((candidate) => candidate._id === next.productId);
        if (!product) return next;

        return {
          ...next,
          basePrice: purchaseBasePrice(product),
          priceBasis: "catalog",
          unitPrice: purchaseUnitPrice(product, next.unit),
        };
      })
    );
  }

  function addProductRow(product?: Product) {
    const row = createRow();
    if (product) {
      const unit = normalizeUnit(product.uom) || "Carton";
      row.productId = product._id;
      row.name = product.title;
      row.sku = product.sku;
      row.availableStock = availableStock(product);
      row.quantity = 0;
      row.basePrice = purchaseBasePrice(product);
      row.priceBasis = "catalog";
      row.unitPrice = purchaseUnitPrice(product, unit);
      row.unit = unit;
    }
    setItems((current) => [...current, row]);
  }

  function handleProductSelect(rowId: string, product: Product) {
    updateItem(rowId, {
      productId: product._id,
      name: product.title,
      sku: product.sku,
      availableStock: availableStock(product),
      quantity: 0,
      lowStock: false,
      unit: normalizeUnit(product.uom) || "Carton",
    });
  }

  function handleBarcodeScan(code: string) {
    if (!selectedSupplier) {
      setError("Select a supplier before scanning products.");
      return;
    }

    const term = code.trim().toLowerCase();
    const product = availableProducts.find((candidate) =>
      [candidate.sku, candidate.barcode]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase() === term)
    );

    if (!product) {
      setError(
        availableProducts.length === 0
          ? "No products available for this supplier."
          : `No linked catalog product found for “${code}”.`
      );
      return;
    }

    addProductRow(product);
    setNotice(`${product.title} added to line items.`);
  }

  function handleRemoveItem(rowId: string) {
    setItems((current) => {
      if (current.length === 1) return [createRow()];
      return current.filter((item) => item.rowId !== rowId);
    });
  }

  function resetProductRowsForSupplier(supplier: Supplier | null) {
    const linkedIds = new Set(supplier?.productIds || []);
    setItems((current) =>
      current.map((item) => {
        if (!item.productId) return item;
        if (!linkedIds.has(item.productId)) {
          return {
            ...item,
            productId: "",
            name: "",
            sku: "",
            basePrice: 0,
            availableStock: 0,
            quantity: 0,
            unitPrice: 0,
            unit: "Carton",
            priceBasis: "manual",
          };
        }

        const product = products.find((candidate) => candidate._id === item.productId);
        if (!product) return item;
        return {
          ...item,
          basePrice: purchaseBasePrice(product),
          unitPrice: purchaseUnitPrice(product, item.unit),
          priceBasis: "catalog",
        };
      })
    );
  }

  function handleSupplierQueryChange(value: string) {
    setSupplierQuery(value);
    if (selectedSupplier && value !== supplierLabel(selectedSupplier)) {
      setSelectedSupplier(null);
      resetProductRowsForSupplier(null);
    }
  }

  function handleSupplierSelect(supplier: Supplier) {
    setSelectedSupplier(supplier);
    setSupplierQuery(supplierLabel(supplier));
    resetProductRowsForSupplier(supplier);
    setError(null);
  }

  function handlePurchaseDateChange(value: string) {
    if (!value) return;
    setPurchaseDate(value);
    if (!expectedDelivery || new Date(expectedDelivery) < new Date(value)) {
      setExpectedDelivery(addDays(value, 3));
    }
  }

  function validate(): string | null {
    if (!selectedSupplier) {
      return "Choose a supplier from the saved supplier list before saving.";
    }
    if (items.length === 0) {
      return "Add at least one line item.";
    }
    if (items.some((item) => !item.name.trim())) {
      return "Every line item needs a product or item name.";
    }
    if (items.some((item) => item.quantity <= 0)) {
      return "Every line item needs a quantity greater than 0.";
    }

    for (const item of items) {
      if (!item.productId) continue;
      const product = products.find((candidate) => candidate._id === item.productId);
      if (!product) continue;
      if (purchaseBasePrice(product) <= 0) {
        return `Set a purchase price for ${product.title} before saving.`;
      }
      
    }

    if (totals.total <= 0) {
      return "Purchase total must be greater than 0.";
    }
    if (!Number.isFinite(paymentAmount) || paymentAmount < 0) {
      return "Payment amount cannot be negative.";
    }
    if (paymentAmount > remainingAmount) {
      return `Payment cannot exceed the remaining balance of ${formatRs(remainingAmount)}.`;
    }
    return null;
  }

  async function save(nextStatus: CreatePurchaseStatus = status) {
    // Prevent invalid transitions in edit mode (UI guard; backend remains authoritative)
    if (editingPurchase) {
      const current = editingPurchase.status;
      if (current === "Cancelled") {
        setError("Cancelled purchases cannot be edited.");
        return;
      }
      if ((current === "Partially Received" || current === "Received") && nextStatus !== current) {
        setError("Received purchases cannot change status from the form. Use Receive Goods or Cancel.");
        return;
      }

      // D2/D7/D8: after any received stock, lock supplier and all line-item scope/pricing.
      if (stockLocked) {
        if (selectedSupplier?.id !== editingPurchase.supplier.id) {
          setError("Supplier cannot be changed after goods have been received.");
          return;
        }
        if (items.length !== editingPurchase.items.length) {
          setError("Products cannot be added or removed after goods have been received.");
          return;
        }
        for (let i = 0; i < items.length; i += 1) {
          const row = items[i];
          const original = editingPurchase.items[i];
          if (!original) {
            setError("Products cannot be added or removed after goods have been received.");
            return;
          }
          const sameIdentity =
            (row.id && original.id ? row.id === original.id : row.itemIndex === i) &&
            String(row.productId || "") === String(original.productId || "") &&
            String(row.name || "").trim() === String(original.name || "").trim() &&
            String(row.sku || "").trim() === String(original.sku || "").trim();
          const sameQty =
            Number(row.quantity) === Number(original.quantity) &&
            String(row.unit || "") === String(original.unit || "");
          const samePricing =
            Number(row.unitPrice) === Number(original.unitPrice) &&
            Number(row.discount || 0) === Number(original.discount || 0);
          if (!sameIdentity || !sameQty || !samePricing) {
            setError(
              "After goods are received, supplier, products, units, quantities, prices, and discounts are locked. Only invoice, expected delivery, notes, and freight can be edited."
            );
            return;
          }
        }
      }
    }

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = {
        supplierId: selectedSupplier!.id,
        purchaseDate,
        expectedDelivery,
        invoiceNumber,
        status: nextStatus,
        freight,
        notes,
        paymentAmount: editingPurchase ? 0 : paymentAmount,
        paymentMethod,
        paymentReference: invoiceNumber,
        items: items.map((item) => ({
          id: item.id,
          itemIndex: item.itemIndex,
          productId: item.productId,
          name: item.name,
          sku: item.sku,
          quantity: item.quantity,
          availableStock: item.availableStock || 0,
          receivedQuantity: editingPurchase ? item.receivedQuantity || 0 : 0,
          unit: item.unit,
          basePrice: item.basePrice ?? 0,
          unitPrice: item.unitPrice,
          discount: item.discount,
        })),
      };

      const purchase = editingPurchase
        ? await updatePurchase(editingPurchase.purchaseNumber, payload)
        : await createPurchase(payload);

      if (editingPurchase && paymentAmount > 0) {
        await recordPurchasePayment(purchase.purchaseNumber, {
          amount: paymentAmount,
          method: paymentMethod,
          reference: invoiceNumber,
        });
      }

      const key = editingPurchase ? "updated" : "created";
      setSaving(false);
      router.push(`/purchases?${key}=${encodeURIComponent(purchase.purchaseNumber)}`);
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Failed to save the purchase."
      );
      setSaving(false);
    }
  }

  const stockLocked = Boolean(
    editingPurchase?.items.some(
      (item) =>
        (Number(item.receivedBaseQuantity) || 0) > 0 || (Number(item.receivedQuantity) || 0) > 0
    )
  );
  const isReadOnlyStatus = editingPurchase
    ? !canSavePurchaseStatus(editingPurchase.status as CreatePurchaseStatus)
    : false;

  return (
    <div className="flex flex-col gap-5 pb-10">
      <CreatePurchaseHeader
        purchaseCode={purchaseCode}
        saving={saving}
        mode={editingPurchase ? "edit" : "create"}
        status={status}
        onStatusChange={setStatus}
        onCancel={() => router.push("/purchases")}
        onSaveDraft={() => save("Draft")}
        onSavePurchase={() => save(status)}
      />
      {isReadOnlyStatus ? (
        <p className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body-dense text-body-dense text-on-surface-variant">
          This purchase is {editingPurchase?.status}. Status and receipt-derived fields are managed by the receiving/cancellation workflow.
        </p>
      ) : null}

      <div className="flex flex-col gap-5 pt-1">
        <PurchaseContextCard
          supplierQuery={supplierQuery}
          onSupplierQueryChange={handleSupplierQueryChange}
          onSupplierSelect={handleSupplierSelect}
          selectedSupplier={selectedSupplier}
          suppliers={suppliers}
          suppliersLoading={suppliersLoading}
          supplierError={lookupError}
          supplierLocked={stockLocked}
          purchaseDate={purchaseDate}
          onPurchaseDateChange={handlePurchaseDateChange}
          expectedDelivery={expectedDelivery}
          onExpectedDeliveryChange={setExpectedDelivery}
          invoiceNumber={invoiceNumber}
          onInvoiceNumberChange={setInvoiceNumber}
        />

        <PurchaseItemsTable
          items={items}
          products={availableProducts}
          productsLoading={productsLoading}
          emptyProductsMessage={emptyProductsMessage}
          onItemChange={updateItem}
          onProductSelect={handleProductSelect}
          onRemoveItem={handleRemoveItem}
          onAddItem={() => addProductRow()}
          onBarcodeScan={handleBarcodeScan}
          stockLocked={stockLocked}
        />

        <PurchaseSummaryCard
          totals={totals}
          paidAmount={paidAmount}
          unitsLabel={unitsLabel}
          freight={freight}
          onFreightChange={setFreight}
          notes={notes}
          onNotesChange={setNotes}
          selectedSupplier={selectedSupplier}
          onPreview={() => setPreviewOpen(true)}
          paymentAmount={paymentAmount}
          onPaymentAmountChange={setPaymentAmount}
          paymentMethod={paymentMethod}
          onPaymentMethodChange={setPaymentMethod}
        />
      </div>

      <PurchasePreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        purchaseCode={purchaseCode}
        supplier={selectedSupplier}
        items={items}
        totals={totals}
        purchaseDate={purchaseDate}
        expectedDelivery={expectedDelivery}
        invoiceNumber={invoiceNumber}
        notes={notes}
      />

      {loadingPurchase ? (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-overlay/20">
          <div className="rounded-xl border border-outline-variant/70 bg-surface-container-lowest px-5 py-3 font-body-medium text-body-medium text-on-surface shadow-panel">
            Loading purchase…
          </div>
        </div>
      ) : null}

      {notice ? (
        <div className="fixed bottom-4 right-4 z-[400] max-w-sm rounded-xl border border-outline-variant/80 bg-surface-container-lowest px-4 py-3 font-body-default text-body-default text-on-surface shadow-panel">
          {notice}
        </div>
      ) : null}

      {error ? (
        <div className="fixed bottom-4 left-4 z-[400] max-w-sm rounded-xl border border-error/30 bg-error-container/80 px-4 py-3 font-body-default text-body-default text-on-error-container shadow-panel">
          {error}
        </div>
      ) : null}
    </div>
  );
}
