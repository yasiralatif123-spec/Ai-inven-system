import { describe, expect, test } from "vitest";
import {
  buildProductSubmissionValues,
  buildSubmissionMessage,
  createDraftFromInitialValues,
  DEFAULT_PRODUCT_FORM_DRAFT,
  normalizeOpeningStock,
  validateProductFormDraft,
} from "./product-form";

const brandOptions = [
  { id: "65f000000000000000000001", name: "Dalda" },
  { id: "65f000000000000000000002", name: "National" },
];

function validDraft() {
  return {
    ...DEFAULT_PRODUCT_FORM_DRAFT,
    title: "Cooking Oil 5L",
    sku: "OIL-5L",
    barcode: "1234567890123",
    category: "Cooking Oil & Ghee",
    brand: "Dalda",
    purchasePrice: "2400",
    wholesalePrice: "2600",
    retailPrice: "2800",
    reorderThreshold: "10",
    warehouse: "Karachi",
    rackBay: "A-1",
    expiryDate: "2027-06-30",
    description: "Premium oil",
    openingStock: "0",
  };
}

describe("product-form utils", () => {
  test("defaults priceUnit Piece, uom Carton, openingStock 0, catalogStatus active", () => {
    const draft = createDraftFromInitialValues({});
    expect(draft.priceUnit).toBe("Piece");
    expect(draft.uom).toBe("Carton");
    expect(draft.openingStock).toBe("0");
    // catalog status is fixed by submission builder
    const values = buildProductSubmissionValues({ ...validDraft() }, brandOptions);
    expect(values?.catalogStatus).toBe("active");
  });

  test("normalizes openingStock: blank -> 0, numeric string -> number, invalid -> NaN", () => {
    expect(normalizeOpeningStock("")).toBe(0);
    expect(normalizeOpeningStock("   ")).toBe(0);
    expect(normalizeOpeningStock(undefined)).toBe(0);
    expect(normalizeOpeningStock("0")).toBe(0);
    expect(normalizeOpeningStock("12")).toBe(12);
    expect(normalizeOpeningStock(5)).toBe(5);
    expect(Number.isNaN(normalizeOpeningStock("-1"))).toBe(true);
    expect(Number.isNaN(normalizeOpeningStock("1.5"))).toBe(true);
    expect(Number.isNaN(normalizeOpeningStock("abc"))).toBe(true);
  });

  test("builds submission with numeric openingStock 0 when untouched/blank and omits no field", () => {
    const values = buildProductSubmissionValues({ ...validDraft(), openingStock: "" }, brandOptions);
    expect(values?.openingStock).toBe(0);
    expect(typeof values?.openingStock).toBe("number");

    const values2 = buildProductSubmissionValues({ ...validDraft(), openingStock: "0" }, brandOptions);
    expect(values2?.openingStock).toBe(0);
  });

  test("keeps original display prices and selected priceUnit unchanged (no conversion)", () => {
    const draft = { ...validDraft(), priceUnit: "Carton" as const, purchasePrice: "2400", wholesalePrice: "3600", retailPrice: "4800" };
    const values = buildProductSubmissionValues(draft, brandOptions);
    expect(values?.priceUnit).toBe("Carton");
    expect(values?.purchasePrice).toBe("2400");
    expect(values?.wholesalePrice).toBe("3600");
    expect(values?.retailPrice).toBe("4800");
    // ensure no canonical keys exist
    expect("canonicalPurchasePrice" in (values as object)).toBe(false);
    expect("canonicalWholesalePrice" in (values as object)).toBe(false);
    expect("canonicalRetailPrice" in (values as object)).toBe(false);
  });

  test("validates all 14 required fields and brand must be in options", () => {
    const errors = validateProductFormDraft({ ...DEFAULT_PRODUCT_FORM_DRAFT, openingStock: "" }, brandOptions);
    for (const key of [
      "title","sku","barcode","category","brand","priceUnit","purchasePrice","wholesalePrice","retailPrice","uom","reorderThreshold","warehouse","rackBay","expiryDate",
    ]) {
      // priceUnit/uom have defaults but still required valid; others missing
      if (key === "priceUnit" || key === "uom") continue;
      expect(errors[key]).toBeTruthy();
    }

    const badBrand = validateProductFormDraft({ ...validDraft(), brand: "Unknown" }, brandOptions);
    expect(badBrand.brand).toMatch(/valid active brand/i);
  });

  test("rejects invalid unit/warehouse/category/openingStock/threshold", () => {
    const errors = validateProductFormDraft({
      ...validDraft(),
      // @ts-expect-error invalid test value
      priceUnit: "Bag",
      // @ts-expect-error invalid test value
      uom: "Bag",
      warehouse: "Nowhere",
      category: "Bad",
      openingStock: "-1",
      reorderThreshold: "1.2",
    }, brandOptions);
    expect(errors.priceUnit).toBeTruthy();
    expect(errors.uom).toBeTruthy();
    expect(errors.warehouse).toBeTruthy();
    expect(errors.category).toBeTruthy();
    expect(errors.openingStock).toBeTruthy();
    expect(errors.reorderThreshold).toBeTruthy();
  });

  test("buildSubmissionMessage includes brand name but no brandId", () => {
    const values = buildProductSubmissionValues(validDraft(), brandOptions)!;
    const msg = buildSubmissionMessage(values);
    expect(msg).toContain("Brand: Dalda");
    expect(msg).not.toContain(values.brandId);
    expect(msg).not.toContain("brandId");
    expect(msg).toContain("Opening Stock: 0");
    expect(msg).toContain("Catalog Status: Active");
  });

  test("buildProductSubmissionValues returns null when invalid and resolves exact brand id internally", () => {
    expect(buildProductSubmissionValues({ ...validDraft(), title: "" }, brandOptions)).toBeNull();
    const values = buildProductSubmissionValues(validDraft(), brandOptions);
    expect(values?.brandId).toBe("65f000000000000000000001");
    expect(values?.brand).toBe("Dalda");
  });

  test("openingStock is always a number in submission (never empty string)", () => {
    const values = buildProductSubmissionValues({ ...validDraft(), openingStock: "" }, brandOptions)!;
    expect(values.openingStock).toBe(0);
    expect(typeof values.openingStock).toBe("number");
    expect(values.openingStock).not.toBe("");
  });
});






