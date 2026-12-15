import { normalizeUnit, parseMoneyInput, toBasePieces } from "../../../app/lib/units";
import { calculatePurchaseTotals, purchaseUnitPrice } from "../../purchases/utils";
import { PAYMENT_METHODS, PURCHASE_CREATE_STATUSES } from "../../purchases/constants";
import type { Product } from "../../../app/products/types";
import type { Supplier } from "../../suppliers/types";
import type {
  PurchaseFormInitialValues,
  PurchaseFormSubmissionItem,
  PurchaseFormSubmissionValues,
} from "../types";
import { PURCHASE_FORM_INITIAL_RESULTS, PURCHASE_FORM_MAX_ITEMS, PURCHASE_FORM_MIN_SEARCH_CHARS } from "../constants";

export type PurchaseFormUnit = "Piece" | "Box" | "Carton";
export type PurchaseFormStatus = "Draft" | "Ordered" | "Received";
export type PurchasePriceBasis = "catalog" | "manual";

export type PurchaseLineDraft = {
  key: string;
  productId: string;
  name: string;
  sku: string;
  quantity: string;
  unit: PurchaseFormUnit;
  unitPrice: string;
  discount: string;
  priceBasis: PurchasePriceBasis;
  catalogUnitPrice: string;
  availableStock?: number;
  receivedQuantity?: number;
  lowStock?: boolean;
};

export type PurchaseFormDraft = {
  supplierId: string;
  purchaseDate: string;
  expectedDelivery: string;
  invoiceNumber: string;
  status: PurchaseFormStatus;
  freight: string;
  notes: string;
  paymentAmount: string;
  paymentMethod: string;
  items: PurchaseLineDraft[];
  /** Display-only metadata for edit/prefill contexts. */
  purchaseCode?: string;
  stockLocked?: boolean;
};

export type PurchaseFormErrors = Partial<
  Record<
    | "supplierId"
    | "purchaseDate"
    | "expectedDelivery"
    | "status"
    | "freight"
    | "notes"
    | "paymentAmount"
    | "paymentMethod"
    | "items",
    string
  >
> & { lineErrors?: Record<string, Partial<Record<"quantity" | "unitPrice" | "discount" | "product", string>>> };

export type PurchaseFormResolution = {
  draft: PurchaseFormDraft;
  warnings: string[];
};

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const base = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(base.getTime())) return toIsoDate(new Date());
  base.setDate(base.getDate() + days);
  return toIsoDate(base);
}

export function getDefaultPurchaseDates(today = new Date()): { purchaseDate: string; expectedDelivery: string } {
  const purchaseDate = toIsoDate(today);
  return { purchaseDate, expectedDelivery: addDaysIso(purchaseDate, 3) };
}

export function normalizePurchaseUnit(value: unknown): PurchaseFormUnit {
  const u = normalizeUnit(value);
  if (u === "Piece" || u === "Box" || u === "Carton") return u;
  return "Carton";
}

export function formatMoneyInput(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return String(rounded);
}

export function catalogUnitPriceForProduct(product: Product, unit: PurchaseFormUnit): number {
  // Mirrors manual purchase behavior: catalog unit price is derived from canonical per-piece purchase price.
  return purchaseUnitPrice(product, unit);
}

export function createEmptyPurchaseLineDraft(product: Product): PurchaseLineDraft {
  const unit = normalizePurchaseUnit(product.uom);
  const catalogUnitPrice = catalogUnitPriceForProduct(product, unit);
  const availableStock = Math.max(Number(product.openingStock) || 0, 0);
  const reorderThreshold = Number(product.reorderThreshold) || 0;
  return {
    key:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `line-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    productId: product._id,
    name: product.title || "Unnamed product",
    sku: product.sku || "—",
    quantity: "1",
    unit,
    unitPrice: formatMoneyInput(catalogUnitPrice),
    discount: "0",
    priceBasis: "catalog",
    catalogUnitPrice: formatMoneyInput(catalogUnitPrice),
    availableStock,
    receivedQuantity: 0,
    lowStock: reorderThreshold > 0 ? availableStock <= reorderThreshold : false,
  };
}

export function createDefaultPurchaseDraft(today = new Date()): PurchaseFormDraft {
  const { purchaseDate, expectedDelivery } = getDefaultPurchaseDates(today);
  return {
    supplierId: "",
    purchaseDate,
    expectedDelivery,
    invoiceNumber: "",
    status: "Draft",
    freight: "0",
    notes: "",
    paymentAmount: "0",
    paymentMethod: "Cash",
    items: [],
  };
}

function toMoneyNumber(value: unknown): number {
  const n = typeof value === "number" ? value : parseMoneyInput(String(value ?? ""));
  return typeof n === "number" && Number.isFinite(n) ? n : NaN;
}

function toMoneyString(value: unknown, fallback: string): string {
  if (value === undefined || value === null || value === "") return fallback;
  const n = toMoneyNumber(value);
  if (!Number.isFinite(n)) return fallback;
  return formatMoneyInput(n);
}

function normalizeStatus(value: unknown): PurchaseFormStatus {
  const v = String(value || "").trim() as PurchaseFormStatus;
  return (PURCHASE_CREATE_STATUSES as readonly string[]).includes(v) ? v : "Draft";
}

function normalizePaymentMethod(value: unknown): string {
  const v = String(value || "").trim();
  return (PAYMENT_METHODS as readonly string[]).includes(v) ? v : "Cash";
}

function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime());
}

export function resolveSupplier(
  suppliers: Supplier[],
  initial?: PurchaseFormInitialValues
): { supplier: Supplier | null; warning?: string } {
  if (!initial) return { supplier: null };
  const id = String(initial.supplierId || "").trim();
  if (id) {
    const byId = suppliers.find((s) => s.id === id);
    if (byId) return { supplier: byId };
  }
  const name = String(initial.supplierName || "").trim().toLowerCase();
  if (name) {
    const byName = suppliers.find((s) => String(s.name || "").trim().toLowerCase() === name);
    if (byName) return { supplier: byName };
  }
  if (id || name) {
    return { supplier: null, warning: "The suggested supplier could not be matched. Please select a supplier." };
  }
  return { supplier: null };
}

export function getSupplierCatalogProducts(products: Product[], supplier: Supplier | null): Product[] {
  if (!supplier) return [];
  const ids = new Set((supplier.productIds || []).filter(Boolean));
  return products.filter((p) => ids.has(p._id));
}

export function isStockLockedDraft(draft: PurchaseFormDraft): boolean {
  if (draft.stockLocked) return true;
  return draft.items.some((item) => (Number(item.receivedQuantity) || 0) > 0);
}

export function getPurchaseStatusNote(status: PurchaseFormStatus, mode: "create" | "edit"): string {
  if (mode === "edit" && status === "Received") {
    return "Received — this purchase is fully received. Further receiving is not available.";
  }
  if (mode === "create" && status === "Received") {
    return "Received adds stock to inventory and products on save.";
  }
  return "Stock changes only when status is Received or goods are received.";
}

export function countCommittedPendingItems(items: PurchaseLineDraft[]): { committed: number; pending: number } {
  const committed = items.filter((item) => item.productId).length;
  return { committed, pending: items.length - committed };
}

export function findCatalogProductByBarcode(products: Product[], code: string): Product | null {
  const term = code.trim().toLowerCase();
  if (!term) return null;
  return (
    products.find((candidate) =>
      [candidate.sku, candidate.barcode]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase() === term)
    ) || null
  );
}

export function searchSupplierProducts(
  catalog: Product[],
  query: string,
  limit = PURCHASE_FORM_INITIAL_RESULTS
): Product[] {
  const trimmed = query.trim().toLowerCase();
  const source =
    trimmed.length < PURCHASE_FORM_MIN_SEARCH_CHARS
      ? catalog
      : catalog.filter((p) => {
          const title = String(p.title || "").toLowerCase();
          const sku = String(p.sku || "").toLowerCase();
          return title.includes(trimmed) || sku.includes(trimmed);
        });
  return source.slice(0, limit);
}

export function resolveInitialItems(
  catalog: Product[],
  initialItems: PurchaseFormInitialValues["items"] | undefined
): { items: PurchaseLineDraft[]; warnings: string[] } {
  const warnings: string[] = [];
  if (!initialItems || initialItems.length === 0) return { items: [], warnings };

  const items: PurchaseLineDraft[] = [];
  const seen = new Set<string>();
  for (const raw of initialItems) {
    const wantedId = String(raw.productId || "").trim();
    const wantedSku = String(raw.sku || "").trim().toLowerCase();
    const wantedName = String(raw.name || "").trim().toLowerCase();
    const product =
      (wantedId && catalog.find((p) => p._id === wantedId)) ||
      (wantedSku && catalog.find((p) => String(p.sku || "").trim().toLowerCase() === wantedSku)) ||
      (wantedName && catalog.find((p) => String(p.title || "").trim().toLowerCase() === wantedName)) ||
      null;
    if (!product) {
      warnings.push(`Product "${raw.name || raw.sku || raw.productId || "unknown"}" is not in the selected supplier catalog.`);
      continue;
    }
    if (seen.has(product._id)) {
      warnings.push(`Duplicate product "${product.title}" was skipped.`);
      continue;
    }
    if (items.length >= PURCHASE_FORM_MAX_ITEMS) {
      warnings.push(`Only the first ${PURCHASE_FORM_MAX_ITEMS} products were kept.`);
      break;
    }
    seen.add(product._id);

    const unit = normalizePurchaseUnit(raw.unit || product.uom);
    const catalogUnitPrice = catalogUnitPriceForProduct(product, unit);
    const qtyRaw = Number(raw.quantity);
    const quantity = Number.isFinite(qtyRaw) && qtyRaw > 0 ? String(Math.trunc(qtyRaw)) : "1";
    const hasExplicitPrice = raw.unitPrice !== undefined && raw.unitPrice !== null && String(raw.unitPrice) !== "";
    const explicitPrice = hasExplicitPrice ? toMoneyNumber(raw.unitPrice) : NaN;
    const unitPrice = Number.isFinite(explicitPrice) && explicitPrice >= 0 ? explicitPrice : catalogUnitPrice;
    const priceBasis: PurchasePriceBasis =
      hasExplicitPrice && Math.abs(unitPrice - catalogUnitPrice) > 0.00001 ? "manual" : "catalog";

    const availableStock = typeof raw.availableStock === "number" && Number.isFinite(raw.availableStock)
      ? Math.max(0, raw.availableStock)
      : Math.max(Number(product.openingStock) || 0, 0);
    const reorderThreshold = Number(product.reorderThreshold) || 0;
    const lowStock = typeof raw.lowStock === "boolean"
      ? raw.lowStock
      : reorderThreshold > 0
        ? availableStock <= reorderThreshold
        : false;
    const receivedQuantity = typeof raw.receivedQuantity === "number" && Number.isFinite(raw.receivedQuantity)
      ? Math.max(0, Math.trunc(raw.receivedQuantity))
      : 0;

    items.push({
      key:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `line-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      productId: product._id,
      name: product.title || "Unnamed product",
      sku: product.sku || "—",
      quantity,
      unit,
      unitPrice: formatMoneyInput(unitPrice),
      discount: toMoneyString(raw.discount, "0"),
      priceBasis,
      catalogUnitPrice: formatMoneyInput(catalogUnitPrice),
      availableStock,
      receivedQuantity,
      lowStock,
    });
  }

  return { items, warnings };
}

export function createDraftFromInitialValues(
  initial: PurchaseFormInitialValues | undefined,
  suppliers: Supplier[],
  products: Product[],
  today = new Date()
): PurchaseFormResolution {
  const draft = createDefaultPurchaseDraft(today);
  const warnings: string[] = [];
  if (!initial) return { draft, warnings };

  if (initial.purchaseCode) draft.purchaseCode = String(initial.purchaseCode);
  if (initial.stockLocked) draft.stockLocked = Boolean(initial.stockLocked);

  const supplierResolution = resolveSupplier(suppliers, initial);
  if (supplierResolution.warning) warnings.push(supplierResolution.warning);
  if (supplierResolution.supplier) {
    draft.supplierId = supplierResolution.supplier.id;
  }

  if (initial.purchaseDate && isIsoDate(String(initial.purchaseDate))) {
    draft.purchaseDate = String(initial.purchaseDate);
  }
  if (initial.expectedDelivery && isIsoDate(String(initial.expectedDelivery))) {
    draft.expectedDelivery = String(initial.expectedDelivery);
  } else {
    draft.expectedDelivery = addDaysIso(draft.purchaseDate, 3);
  }
  if (draft.expectedDelivery < draft.purchaseDate) {
    draft.expectedDelivery = addDaysIso(draft.purchaseDate, 3);
    warnings.push("Expected delivery was before purchase date and was reset.");
  }

  draft.invoiceNumber = String(initial.invoiceNumber || "").slice(0, 100);
  draft.status = normalizeStatus(initial.status);
  draft.freight = toMoneyString(initial.freight, "0");
  draft.notes = String(initial.notes || "").slice(0, 2000);
  draft.paymentAmount = toMoneyString(initial.paymentAmount, "0");
  draft.paymentMethod = normalizePaymentMethod(initial.paymentMethod);

  const supplier = supplierResolution.supplier;
  const catalog = getSupplierCatalogProducts(products, supplier);
  const resolved = resolveInitialItems(catalog, initial.items);
  draft.items = resolved.items;
  warnings.push(...resolved.warnings);

  return { draft, warnings };
}

export function recalculateLineForUnit(line: PurchaseLineDraft, product: Product, nextUnit: PurchaseFormUnit): PurchaseLineDraft {
  const catalogUnitPrice = catalogUnitPriceForProduct(product, nextUnit);
  // Unit change recalculates catalog price and resets manual override.
  return {
    ...line,
    unit: nextUnit,
    catalogUnitPrice: formatMoneyInput(catalogUnitPrice),
    unitPrice: formatMoneyInput(catalogUnitPrice),
    priceBasis: "catalog",
  };
}

export function resetLineToCatalogPrice(line: PurchaseLineDraft): PurchaseLineDraft {
  return {
    ...line,
    unitPrice: line.catalogUnitPrice,
    priceBasis: "catalog",
  };
}

export function applyManualLinePrice(line: PurchaseLineDraft, nextPrice: string): PurchaseLineDraft {
  const catalog = toMoneyNumber(line.catalogUnitPrice);
  const next = toMoneyNumber(nextPrice);
  const isManual = Number.isFinite(next) && Number.isFinite(catalog) ? Math.abs(next - catalog) > 0.00001 : true;
  return {
    ...line,
    unitPrice: nextPrice,
    priceBasis: isManual ? "manual" : "catalog",
  };
}

export function validatePurchaseDraft(
  draft: PurchaseFormDraft,
  suppliers: Supplier[],
  products: Product[]
): PurchaseFormErrors {
  const errors: PurchaseFormErrors = {};
  const lineErrors: NonNullable<PurchaseFormErrors["lineErrors"]> = {};

  const supplier = suppliers.find((s) => s.id === draft.supplierId) || null;
  if (!draft.supplierId || !supplier) {
    errors.supplierId = "Select a supplier.";
  }

  if (!draft.purchaseDate || !isIsoDate(draft.purchaseDate)) {
    errors.purchaseDate = "Purchase date is required.";
  }
  if (!draft.expectedDelivery || !isIsoDate(draft.expectedDelivery)) {
    errors.expectedDelivery = "Expected delivery date is required.";
  } else if (draft.purchaseDate && isIsoDate(draft.purchaseDate) && draft.expectedDelivery < draft.purchaseDate) {
    errors.expectedDelivery = "Expected delivery cannot be before purchase date.";
  }

  if (!(PURCHASE_CREATE_STATUSES as readonly string[]).includes(draft.status)) {
    errors.status = "Select a valid status.";
  }

  const freight = toMoneyNumber(draft.freight);
  if (!Number.isFinite(freight) || freight < 0) {
    errors.freight = "Freight must be 0 or more.";
  }

  if (String(draft.notes || "").length > 2000) {
    errors.notes = "Notes must be 2000 characters or less.";
  }

  if (draft.items.length < 1) {
    errors.items = "Add at least one product.";
  } else if (draft.items.length > PURCHASE_FORM_MAX_ITEMS) {
    errors.items = `You can add up to ${PURCHASE_FORM_MAX_ITEMS} products.`;
  }

  const catalogIds = new Set(getSupplierCatalogProducts(products, supplier).map((p) => p._id));
  const seen = new Set<string>();

  draft.items.forEach((line) => {
    const le: Partial<Record<"quantity" | "unitPrice" | "discount" | "product", string>> = {};
    if (!line.productId || !catalogIds.has(line.productId)) {
      le.product = "Select a product from this supplier's catalog.";
    }
    if (seen.has(line.productId)) {
      le.product = "This product is already added.";
    }
    seen.add(line.productId);

    const qty = Number(line.quantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      le.quantity = "Quantity must be a whole number greater than 0.";
    }
    if (!["Piece", "Box", "Carton"].includes(line.unit)) {
      le.product = le.product || "Select a valid unit.";
    }
    const unitPrice = toMoneyNumber(line.unitPrice);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      le.unitPrice = "Unit price must be 0 or more.";
    }
    const discount = toMoneyNumber(line.discount);
    if (!Number.isFinite(discount) || discount < 0) {
      le.discount = "Discount must be 0 or more.";
    }

    if (Object.keys(le).length === 0) {
      const baseQty = toBasePieces(qty, line.unit);
      if (!Number.isFinite(baseQty) || baseQty <= 0) {
        le.quantity = "Quantity is invalid for the selected unit.";
      }
    }

    if (Object.keys(le).length > 0) lineErrors[line.key] = le;
  });

  const totals = calculatePurchaseTotals(
    draft.items.map((item) => ({
      rowId: item.key,
      productId: item.productId,
      name: item.name,
      sku: item.sku,
      quantity: Number(item.quantity),
      unit: item.unit,
      unitPrice: toMoneyNumber(item.unitPrice) || 0,
      discount: toMoneyNumber(item.discount) || 0,
      priceBasis: "manual" as const,
      basePrice: 0,
      baseQuantity: 0,
      lineTotal: 0,
    })),
    Number.isFinite(freight) ? freight : 0
  );

  if (draft.items.length > 0 && totals.total <= 0) {
    errors.items = errors.items || "Purchase total must be greater than 0.";
  }

  const paymentAmount = toMoneyNumber(draft.paymentAmount);
  if (!Number.isFinite(paymentAmount) || paymentAmount < 0) {
    errors.paymentAmount = "Payment amount must be 0 or more.";
  } else if (paymentAmount > totals.total) {
    errors.paymentAmount = "Payment cannot exceed the purchase total.";
  }

  if (!(PAYMENT_METHODS as readonly string[]).includes(draft.paymentMethod)) {
    errors.paymentMethod = "Select a valid payment method.";
  }

  // Catalog price > 0 check for non-manual lines (matches manual behavior spirit; manual override can be used only when valid)
  draft.items.forEach((line) => {
    const le = lineErrors[line.key] || {};
    if (le.unitPrice) return;
    const price = toMoneyNumber(line.unitPrice);
    if (line.priceBasis === "catalog" && (!Number.isFinite(price) || price <= 0)) {
      lineErrors[line.key] = { ...le, unitPrice: "Catalog purchase price must be greater than 0." };
    }
    // manual price is allowed as > 0 / >=0? keep non-negative and total>0 guards; zero manual price would make total impossible in most cases
  });

  if (Object.keys(lineErrors).length > 0) errors.lineErrors = lineErrors;
  return errors;
}

export function hasPurchaseFormErrors(errors: PurchaseFormErrors): boolean {
  if (errors.lineErrors && Object.keys(errors.lineErrors).length > 0) return true;
  return Object.entries(errors).some(([k, v]) => k !== "lineErrors" && Boolean(v));
}

export function buildPurchaseSubmissionValues(draft: PurchaseFormDraft): PurchaseFormSubmissionValues {
  return {
    supplierId: draft.supplierId,
    purchaseDate: draft.purchaseDate,
    expectedDelivery: draft.expectedDelivery,
    invoiceNumber: draft.invoiceNumber.trim(),
    status: draft.status,
    freight: toMoneyNumber(draft.freight) || 0,
    notes: draft.notes.trim(),
    paymentAmount: toMoneyNumber(draft.paymentAmount) || 0,
    paymentMethod: draft.paymentMethod,
    items: draft.items.map(
      (item): PurchaseFormSubmissionItem => ({
        productId: item.productId,
        name: item.name,
        sku: item.sku,
        quantity: Math.trunc(Number(item.quantity)),
        unit: item.unit,
        unitPrice: toMoneyNumber(item.unitPrice) || 0,
        discount: toMoneyNumber(item.discount) || 0,
        priceBasis: item.priceBasis,
      })
    ),
  };
}

export function buildPurchaseSubmissionMessage(
  values: PurchaseFormSubmissionValues,
  supplierName: string,
  formId: string
): string {
  const totals = calculatePurchaseTotals(
    values.items.map((i) => ({
      rowId: `${i.productId}-${i.sku}-${i.unit}`,
      productId: i.productId,
      quantity: i.quantity,
      unit: i.unit,
      unitPrice: i.unitPrice,
      discount: i.discount,
      priceBasis: "manual" as const,
      basePrice: 0,
      baseQuantity: 0,
      name: i.name,
      sku: i.sku,
      lineTotal: 0,
    })),
    values.freight
  );

  const lines = [
    "The owner has approved this purchase. Create it now using the details below.",
    "Do not change the approved quantities, units, or prices.",
    "If creation fails, report the error and do not retry with altered values.",
    "",
    `Form ID (idempotency key): ${formId}`,
    `Supplier: ${supplierName || "Unknown supplier"} (${values.supplierId})`,
    `Purchase date: ${values.purchaseDate}`,
    `Expected delivery: ${values.expectedDelivery}`,
    `Status: ${values.status}`,
    `Supplier invoice #: ${values.invoiceNumber || "—"}`,
    `Freight: ${values.freight}`,
    `Payment: ${values.paymentAmount} (${values.paymentMethod})`,
    `Notes: ${values.notes || "—"}`,
    "",
    "Items:",
    ...values.items.map((item, index) => {
      const lineSubtotal = item.quantity * item.unitPrice;
      const lineDiscount = Math.min(Math.max(0, item.discount), lineSubtotal);
      const lineTotal = lineSubtotal - lineDiscount;
      return `${index + 1}. ${item.name} (SKU: ${item.sku}, productId: ${item.productId}) qty=${item.quantity} ${item.unit} unitPrice=${item.unitPrice} discount=${item.discount} lineTotal=${lineTotal} priceBasis=${item.priceBasis}`;
    }),
    "",
    `Subtotal: ${totals.subtotal}`,
    `Total: ${totals.total}`,
  ];

  return lines.join("\n");
}

export function formatPurchaseMoney(value: number): string {
  if (!Number.isFinite(value)) return "Rs. 0";
  return `Rs. ${value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}
