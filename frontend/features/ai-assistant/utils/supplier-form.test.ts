import { describe, expect, test } from "vitest";
import type { Product } from "../../../app/products/types";
import {
  DEFAULT_SUPPLIER_FORM_DRAFT,
  buildSupplierSubmissionMessage,
  buildSupplierSubmissionValues,
  createSupplierDraftFromInitialValues,
  normalizeOpeningBalance,
  resolveProductNamesToIds,
  validateSupplierFormDraft,
} from "./supplier-form";

const products = [
  { _id: "65f000000000000000000001", title: "Dalda Oil 5L", sku: "OIL-5L", brand: "Dalda" },
  { _id: "65f000000000000000000002", title: "Sugar 1kg", sku: "SGR-1", brand: "Generic" },
] as unknown as Product[];

function validDraft() {
  return {
    ...DEFAULT_SUPPLIER_FORM_DRAFT,
    name: "Ali Traders",
    contactPerson: "Ali",
    phone: "03001234567",
    email: "ali@example.com",
    address: "Warehouse 1",
    productIds: ["65f000000000000000000001"],
    paymentTerms: "net-15" as const,
    openingBalance: "0",
  };
}

describe("supplier-form utils", () => {
  test("normalizeOpeningBalance defaults blank to 0, preserves decimals, and rejects invalid values", () => {
    expect(normalizeOpeningBalance("")).toBe(0);
    expect(normalizeOpeningBalance(undefined)).toBe(0);
    expect(normalizeOpeningBalance("0")).toBe(0);
    expect(normalizeOpeningBalance("1200")).toBe(1200);
    expect(normalizeOpeningBalance("100.5")).toBe(100.5);
    expect(normalizeOpeningBalance(100.5)).toBe(100.5);
    expect(Number.isNaN(normalizeOpeningBalance("-1"))).toBe(true);
    expect(Number.isNaN(normalizeOpeningBalance("abc"))).toBe(true);
  });

  test("resolves prefilled product names to live IDs and reports unresolved names", () => {
    const resolved = resolveProductNamesToIds(["Dalda Oil 5L", "Missing"], products);
    expect(resolved.ids).toEqual(["65f000000000000000000001"]);
    expect(resolved.unresolved).toEqual(["Missing"]);
  });

  test("createSupplierDraftFromInitialValues resolves names only when products exist", () => {
    const draft = createSupplierDraftFromInitialValues({ productNames: ["Sugar 1kg"], openingBalance: "" }, products);
    expect(draft.productIds).toEqual(["65f000000000000000000002"]);
    expect(draft.openingBalance).toBe("0");
    expect(draft.paymentTerms).toBe("");
  });

  test("validates required fields and exact payment terms", () => {
    const errors = validateSupplierFormDraft({ ...DEFAULT_SUPPLIER_FORM_DRAFT, openingBalance: "0" }, products);
    expect(errors.name).toBeTruthy();
    expect(errors.contactPerson).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.address).toBeTruthy();
    expect(errors.productIds).toBeTruthy();
    expect(errors.paymentTerms).toBeTruthy();

    const badTerm = validateSupplierFormDraft({ ...validDraft(), paymentTerms: "monthly" as never }, products);
    expect(badTerm.paymentTerms).toBeTruthy();
  });

  test("rejects unresolved prefilled names and stale product IDs", () => {
    const unresolved = validateSupplierFormDraft(validDraft(), products, ["Unknown Product"]);
    expect(unresolved.productIds).toMatch(/could not be matched/i);

    const stale = validateSupplierFormDraft({ ...validDraft(), productIds: ["65f000000000000000000099"] }, products);
    expect(stale.productIds).toMatch(/no longer available/i);
  });

  test("buildSupplierSubmissionValues returns verified IDs and preserves opening balance decimals/default zero", () => {
    const values = buildSupplierSubmissionValues({ ...validDraft(), openingBalance: "", hub: "karachi", graceDays: "5", notes: "note" }, products);
    expect(values).not.toBeNull();
    expect(values?.openingBalance).toBe(0);
    expect(values?.productIds).toEqual(["65f000000000000000000001"]);
    expect(values?.hub).toBe("karachi");
    expect(values?.graceDays).toBe(5);

    const decimal = buildSupplierSubmissionValues({ ...validDraft(), openingBalance: "100.5" }, products);
    expect(decimal?.openingBalance).toBe(100.5);
  });

  test("buildSupplierSubmissionMessage includes formId, confirmed wording, and product names but no internal IDs", () => {
    const values = buildSupplierSubmissionValues(validDraft(), products)!;
    const msg = buildSupplierSubmissionMessage("form-123", values, ["Dalda Oil 5L"]);
    expect(msg).toContain("Form ID (Idempotency Key): form-123");
    expect(msg).toContain("Form Type: supplier_form");
    expect(msg).toContain("owner has already confirmed");
    expect(msg).toContain("Proceed with creating the supplier now");
    expect(msg).not.toContain("wait for my explicit confirmation");
    expect(msg).toContain("Products: Dalda Oil 5L");
    expect(msg).not.toContain("65f000000000000000000001");
    expect(msg).not.toContain("productIds");
    expect(msg).toContain("Payment Terms: Net 15");
    expect(msg).toContain("Opening Balance (PKR): 0");
  });
});
