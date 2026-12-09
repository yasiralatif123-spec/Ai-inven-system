import { PRODUCT_CATEGORIES, WAREHOUSES } from "../../../app/products/product-options";
import { parseMoneyInput, type StockUnit } from "../../../app/lib/units";
import type { BrandOption, ProductFormSubmissionValues } from "../types";

export const PRODUCT_FORM_REQUIRED_FIELDS = [
  "title",
  "sku",
  "barcode",
  "category",
  "brand",
  "priceUnit",
  "purchasePrice",
  "wholesalePrice",
  "retailPrice",
  "uom",
  "reorderThreshold",
  "warehouse",
  "rackBay",
  "expiryDate",
] as const;

export type ProductFormDraftValues = {
  title: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  priceUnit: StockUnit;
  purchasePrice: string;
  wholesalePrice: string;
  retailPrice: string;
  uom: StockUnit;
  reorderThreshold: string;
  warehouse: string;
  rackBay: string;
  expiryDate: string;
  description: string;
  openingStock: string;
};

export const DEFAULT_PRODUCT_FORM_DRAFT: ProductFormDraftValues = {
  title: "",
  sku: "",
  barcode: "",
  category: "",
  brand: "",
  priceUnit: "Piece",
  purchasePrice: "",
  wholesalePrice: "",
  retailPrice: "",
  uom: "Carton",
  reorderThreshold: "",
  warehouse: "",
  rackBay: "",
  expiryDate: "",
  description: "",
  openingStock: "0",
};

export const ALLOWED_PRICE_UNITS: readonly StockUnit[] = ["Piece", "Box", "Carton"];
export const ALLOWED_WAREHOUSES = WAREHOUSES;
export const ALLOWED_CATEGORIES = PRODUCT_CATEGORIES;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : value == null ? "" : String(value).trim();
}

function isAllowedPriceUnit(value: unknown): value is StockUnit {
  return value === "Piece" || value === "Box" || value === "Carton";
}

function isAllowedWarehouse(value: unknown): value is (typeof WAREHOUSES)[number] {
  return (WAREHOUSES as readonly string[]).includes(String(value));
}

function isAllowedCategory(value: unknown): value is (typeof PRODUCT_CATEGORIES)[number] {
  return (PRODUCT_CATEGORIES as readonly string[]).includes(String(value));
}

export function normalizeOpeningStock(value: unknown): number {
  if (typeof value === "number") {
    if (Number.isFinite(value) && value >= 0 && Number.isInteger(value)) return value;
    return NaN;
  }
  const text = asTrimmedString(value);
  if (!text) return 0;
  if (!/^\d+$/.test(text)) return NaN;
  const n = Number(text);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

export function createDraftFromInitialValues(
  initial?: Partial<Record<string, unknown>> | null
): ProductFormDraftValues {
  const raw = initial && typeof initial === "object" ? initial : {};
  const priceUnit = isAllowedPriceUnit(raw.priceUnit) ? raw.priceUnit : "Piece";
  const uom = isAllowedPriceUnit(raw.uom) ? raw.uom : "Carton";
  const openingStockRaw = raw.openingStock;
  const openingStock =
    openingStockRaw === undefined || openingStockRaw === null || String(openingStockRaw).trim() === ""
      ? "0"
      : String(openingStockRaw);

  return {
    title: asTrimmedString(raw.title),
    sku: asTrimmedString(raw.sku),
    barcode: asTrimmedString(raw.barcode),
    category: isAllowedCategory(raw.category) ? raw.category : asTrimmedString(raw.category),
    brand: asTrimmedString(raw.brand),
    priceUnit,
    purchasePrice: raw.purchasePrice == null ? "" : String(raw.purchasePrice),
    wholesalePrice: raw.wholesalePrice == null ? "" : String(raw.wholesalePrice),
    retailPrice: raw.retailPrice == null ? "" : String(raw.retailPrice),
    uom,
    reorderThreshold: raw.reorderThreshold == null ? "" : String(raw.reorderThreshold),
    warehouse: isAllowedWarehouse(raw.warehouse) ? raw.warehouse : asTrimmedString(raw.warehouse),
    rackBay: asTrimmedString(raw.rackBay),
    expiryDate: asTrimmedString(raw.expiryDate),
    description: asTrimmedString(raw.description),
    openingStock,
  };
}

export function validateProductFormDraft(
  draft: ProductFormDraftValues,
  brandOptions: BrandOption[]
): Record<string, string> {
  const errors: Record<string, string> = {};
  const title = draft.title.trim();
  const sku = draft.sku.trim();
  const barcode = draft.barcode.trim();
  const category = draft.category.trim();
  const brand = draft.brand.trim();
  const rackBay = draft.rackBay.trim();
  const expiryDate = draft.expiryDate.trim();

  if (!title) errors.title = "Title is required.";
  if (!sku) errors.sku = "SKU is required.";
  if (!barcode) errors.barcode = "Barcode is required.";
  if (!category) errors.category = "Category is required.";
  else if (!isAllowedCategory(category)) errors.category = "Select a valid category.";

  const brandMatch = brandOptions.find((o) => o.name.trim() === brand);
  if (!brand) errors.brand = "Brand is required.";
  else if (!brandMatch) errors.brand = "Select a valid active brand from the list.";

  if (!isAllowedPriceUnit(draft.priceUnit)) errors.priceUnit = "Select a valid price unit.";

  ([
    ["purchasePrice", "Purchase price"],
    ["wholesalePrice", "Wholesale price"],
    ["retailPrice", "Retail price"],
  ] as const).forEach(([key, label]) => {
    const raw = draft[key].trim();
    if (!raw) {
      errors[key] = `${label} is required.`;
      return;
    }
    const parsed = parseMoneyInput(raw);
    if (parsed === null || !Number.isFinite(parsed) || parsed < 0) {
      errors[key] = `${label} must be a valid non-negative number.`;
    }
  });

  if (!isAllowedPriceUnit(draft.uom)) errors.uom = "Select a valid base stock unit.";

  const reorderRaw = draft.reorderThreshold.trim();
  if (!reorderRaw) errors.reorderThreshold = "Reorder threshold is required.";
  else if (!/^\d+$/.test(reorderRaw)) errors.reorderThreshold = "Reorder threshold must be a whole number.";

  if (!draft.warehouse) errors.warehouse = "Warehouse is required.";
  else if (!isAllowedWarehouse(draft.warehouse)) errors.warehouse = "Select a valid warehouse.";

  if (!rackBay) errors.rackBay = "Rack / Bay is required.";

  if (!expiryDate) errors.expiryDate = "Expiry date is required.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(expiryDate) || Number.isNaN(new Date(`${expiryDate}T00:00:00Z`).getTime())) {
    errors.expiryDate = "Expiry date must be a valid date.";
  }

  const openingStock = normalizeOpeningStock(draft.openingStock);
  if (!Number.isFinite(openingStock) || openingStock < 0) {
    errors.openingStock = "Opening stock must be a non-negative whole number.";
  }

  return errors;
}

export function buildProductSubmissionValues(
  draft: ProductFormDraftValues,
  brandOptions: BrandOption[]
): ProductFormSubmissionValues | null {
  const errors = validateProductFormDraft(draft, brandOptions);
  if (Object.keys(errors).length > 0) return null;

  const brand = draft.brand.trim();
  const brandOption = brandOptions.find((o) => o.name.trim() === brand);
  if (!brandOption) return null;

  const openingStock = normalizeOpeningStock(draft.openingStock);

  const values: ProductFormSubmissionValues = {
    title: draft.title.trim(),
    sku: draft.sku.trim(),
    barcode: draft.barcode.trim(),
    category: draft.category.trim(),
    brand: brandOption.name,
    brandId: brandOption.id,
    priceUnit: draft.priceUnit,
    purchasePrice: draft.purchasePrice.trim(),
    wholesalePrice: draft.wholesalePrice.trim(),
    retailPrice: draft.retailPrice.trim(),
    uom: draft.uom,
    reorderThreshold: draft.reorderThreshold.trim(),
    warehouse: draft.warehouse,
    rackBay: draft.rackBay.trim(),
    expiryDate: draft.expiryDate.trim(),
    openingStock,
    catalogStatus: "active",
  };

  const description = draft.description.trim();
  if (description) values.description = description;
  return values;
}

export function buildSubmissionMessage(values: ProductFormSubmissionValues): string {
  return [
    "Please create this product using the details below. Show a complete preview and wait for my explicit confirmation before creating it.",
    "",
    `Title: ${values.title}`,
    `SKU: ${values.sku}`,
    `Barcode: ${values.barcode}`,
    `Category: ${values.category}`,
    `Brand: ${values.brand}`,
    `Price Entry Unit: ${values.priceUnit}`,
    `Purchase Price (${values.priceUnit}): ${values.purchasePrice}`,
    `Wholesale Price (${values.priceUnit}): ${values.wholesalePrice}`,
    `Retail Price (${values.priceUnit}): ${values.retailPrice}`,
    `Base Stock Unit (UOM): ${values.uom}`,
    `Reorder Threshold: ${values.reorderThreshold}`,
    `Warehouse: ${values.warehouse}`,
    `Rack / Bay: ${values.rackBay}`,
    `Expiry Date: ${values.expiryDate}`,
    `Opening Stock: ${values.openingStock}`,
    `Catalog Status: Active`,
    `Description: ${values.description || "(none)"}`,
  ].join("\n");
}
