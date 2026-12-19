import { describe, expect, test } from "vitest";
import {
  DEFAULT_CUSTOMER_FORM_DRAFT,
  buildCustomerSubmissionMessage,
  buildCustomerSubmissionValues,
  createCustomerDraftFromInitialValues,
  normalizeMoney,
  validateCustomerFormDraft,
} from "./customer-form";

function validDraft() {
  return {
    ...DEFAULT_CUSTOMER_FORM_DRAFT,
    name: "Ahmed Khan",
    businessName: "Khan Store",
    phone: "03001234567",
    address: "Main Road",
    city: "Karachi" as const,
    customerType: "Retailer" as const,
    paymentTerms: "cod" as const,
    openingBalance: "0",
  };
}

describe("customer-form utils", () => {
  test("normalizeMoney defaults blank to 0, preserves decimals, and rejects invalid values", () => {
    expect(normalizeMoney("")).toBe(0);
    expect(normalizeMoney(undefined)).toBe(0);
    expect(normalizeMoney("0")).toBe(0);
    expect(normalizeMoney("1500")).toBe(1500);
    expect(normalizeMoney("100.5")).toBe(100.5);
    expect(normalizeMoney(100.5)).toBe(100.5);
    expect(Number.isNaN(normalizeMoney("-1"))).toBe(true);
    expect(Number.isNaN(normalizeMoney("abc"))).toBe(true);
  });

  test("createCustomerDraftFromInitialValues keeps explicit valid selections and defaults openingBalance to 0", () => {
    const draft = createCustomerDraftFromInitialValues({ city: "Tando Allahyar", customerType: "Wholesale", paymentTerms: "30days", openingBalance: "" });
    expect(draft.city).toBe("Tando Allahyar");
    expect(draft.customerType).toBe("Wholesale");
    expect(draft.paymentTerms).toBe("30days");
    expect(draft.openingBalance).toBe("0");
  });

  test("requires explicit customerType and paymentTerms (no silent default)", () => {
    const errors = validateCustomerFormDraft({ ...validDraft(), customerType: "" as never, paymentTerms: "" as never });
    expect(errors.customerType).toMatch(/required/i);
    expect(errors.paymentTerms).toMatch(/required/i);
  });

  test("validates required fields and exact city/type/payment enums", () => {
    const errors = validateCustomerFormDraft({ ...DEFAULT_CUSTOMER_FORM_DRAFT, openingBalance: "0" });
    expect(errors.name).toBeTruthy();
    expect(errors.businessName).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.address).toBeTruthy();
    expect(errors.city).toBeTruthy();
    expect(errors.customerType).toBeTruthy();
    expect(errors.paymentTerms).toBeTruthy();

    const bad = validateCustomerFormDraft({ ...validDraft(), city: "Bad" as never, customerType: "Bad" as never, paymentTerms: "net-30" as never });
    expect(bad.city).toBeTruthy();
    expect(bad.customerType).toBeTruthy();
    expect(bad.paymentTerms).toBeTruthy();
  });

  test("buildCustomerSubmissionValues preserves decimals/default zero and omits empty optional fields", () => {
    const values = buildCustomerSubmissionValues({ ...validDraft(), openingBalance: "", email: "", creditLimit: "" });
    expect(values).not.toBeNull();
    expect(values?.openingBalance).toBe(0);
    expect(values?.email).toBeUndefined();
    expect(values?.creditLimit).toBeUndefined();

    const decimal = buildCustomerSubmissionValues({ ...validDraft(), openingBalance: "100.5", creditLimit: "250.75" });
    expect(decimal?.openingBalance).toBe(100.5);
    expect(decimal?.creditLimit).toBe(250.75);
  });

  test("buildCustomerSubmissionMessage includes formId, confirmed wording, and shows selected values", () => {
    const values = buildCustomerSubmissionValues({ ...validDraft(), email: "a@b.com", creditLimit: "5000" })!;
    const msg = buildCustomerSubmissionMessage("form-123", values);
    expect(msg).toContain("Form ID (Idempotency Key): form-123");
    expect(msg).toContain("Form Type: customer_form");
    expect(msg).toContain("owner has already confirmed");
    expect(msg).toContain("Proceed with creating the customer now");
    expect(msg).not.toContain("wait for my explicit confirmation");
    expect(msg).toContain("Commercial Hub / City: Karachi");
    expect(msg).toContain("Customer Type: Retailer");
    expect(msg).toContain("Payment Terms: Cash on Delivery");
    expect(msg).not.toContain("_id");
    expect(msg).not.toContain("businessId");
  });
});
