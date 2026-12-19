import type {
  CustomerCity,
  CustomerFormSubmissionValues,
  CustomerPaymentTerm,
  CustomerType,
} from "../types";

export const CUSTOMER_CITIES: CustomerCity[] = [
  "Karachi",
  "Tando Allahyar",
  "Hyderabad",
  "Rawalpindi",
  "Lahore",
  "Quetta",
  "Kashmir",
];

export const CUSTOMER_TYPES: CustomerType[] = ["Wholesale", "Retailer", "Distributor", "Other"];

export const CUSTOMER_PAYMENT_TERMS: Array<{ value: CustomerPaymentTerm; label: string }> = [
  { value: "cod", label: "Cash on Delivery" },
  { value: "7days", label: "7 Days" },
  { value: "15days", label: "15 Days" },
  { value: "30days", label: "30 Days" },
  { value: "45days", label: "45 Days" },
];

export type CustomerFormDraftValues = {
  name: string;
  businessName: string;
  phone: string;
  address: string;
  city: CustomerCity | "";
  customerType: CustomerType | "";
  paymentTerms: CustomerPaymentTerm | "";
  email: string;
  openingBalance: string;
  creditLimit: string;
};

export const DEFAULT_CUSTOMER_FORM_DRAFT: CustomerFormDraftValues = {
  name: "",
  businessName: "",
  phone: "",
  address: "",
  city: "",
  customerType: "",
  paymentTerms: "",
  email: "",
  openingBalance: "0",
  creditLimit: "",
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : value == null ? "" : String(value).trim();
}

function isCity(value: unknown): value is CustomerCity {
  return CUSTOMER_CITIES.includes(value as CustomerCity);
}

function isCustomerType(value: unknown): value is CustomerType {
  return CUSTOMER_TYPES.includes(value as CustomerType);
}

function isPaymentTerm(value: unknown): value is CustomerPaymentTerm {
  return value === "cod" || value === "7days" || value === "15days" || value === "30days" || value === "45days";
}

export function normalizeMoney(value: unknown): number {
  if (typeof value === "number") {
    if (Number.isFinite(value) && value >= 0) return value;
    return NaN;
  }
  const text = asTrimmedString(value);
  if (!text) return 0;
  if (!/^\d+(\.\d+)?$/.test(text)) return NaN;
  const n = Number(text);
  if (!Number.isFinite(n) || n < 0) return NaN;
  return n;
}

export function normalizeOptionalMoney(value: unknown): number | undefined {
  const text = asTrimmedString(value);
  if (!text) return undefined;
  const n = normalizeMoney(text);
  if (!Number.isFinite(n) || n < 0) return NaN;
  return n;
}

function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, "");
}

function isValidPhone(phone: string): boolean {
  return /^\+?\d{10,15}$/.test(normalizePhone(phone));
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function createCustomerDraftFromInitialValues(
  initial?: Partial<Record<string, unknown>> | null
): CustomerFormDraftValues {
  const raw = initial && typeof initial === "object" ? initial : {};
  const opening = raw.openingBalance;
  const credit = raw.creditLimit;
  return {
    name: asTrimmedString(raw.name),
    businessName: asTrimmedString(raw.businessName),
    phone: asTrimmedString(raw.phone),
    address: asTrimmedString(raw.address),
    city: isCity(raw.city) ? raw.city : "",
    customerType: isCustomerType(raw.customerType) ? raw.customerType : "",
    paymentTerms: isPaymentTerm(raw.paymentTerms) ? raw.paymentTerms : "",
    email: asTrimmedString(raw.email),
    openingBalance: opening === undefined || opening === null || String(opening).trim() === "" ? "0" : String(opening),
    creditLimit: credit === undefined || credit === null ? "" : String(credit),
  };
}

export function validateCustomerFormDraft(draft: CustomerFormDraftValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!draft.name.trim()) errors.name = "Full name is required.";
  if (!draft.businessName.trim()) errors.businessName = "Business / trade title is required.";
  if (!draft.phone.trim()) errors.phone = "Phone number is required.";
  else if (!isValidPhone(draft.phone)) errors.phone = "Enter a valid phone number.";
  if (!draft.address.trim()) errors.address = "Billing / delivery address is required.";
  if (!draft.city) errors.city = "Commercial hub / city is required.";
  else if (!isCity(draft.city)) errors.city = "Select a valid city.";
  if (!draft.customerType) errors.customerType = "Customer type is required.";
  else if (!isCustomerType(draft.customerType)) errors.customerType = "Select a valid customer type.";
  if (!draft.paymentTerms) errors.paymentTerms = "Payment terms are required.";
  else if (!isPaymentTerm(draft.paymentTerms)) errors.paymentTerms = "Select valid payment terms.";

  const email = draft.email.trim();
  if (email && !isValidEmail(email)) errors.email = "Enter a valid email address.";

  const openingBalance = normalizeMoney(draft.openingBalance);
  if (!Number.isFinite(openingBalance) || openingBalance < 0) {
    errors.openingBalance = "Opening balance must be a non-negative number.";
  }

  const creditLimit = normalizeOptionalMoney(draft.creditLimit);
  if (creditLimit !== undefined && (!Number.isFinite(creditLimit) || creditLimit < 0)) {
    errors.creditLimit = "Credit limit must be a non-negative number.";
  }
  return errors;
}

export function buildCustomerSubmissionValues(
  draft: CustomerFormDraftValues
): CustomerFormSubmissionValues | null {
  const errors = validateCustomerFormDraft(draft);
  if (Object.keys(errors).length > 0) return null;
  if (!isCity(draft.city) || !isCustomerType(draft.customerType) || !isPaymentTerm(draft.paymentTerms)) return null;
  const openingBalance = normalizeMoney(draft.openingBalance);
  if (!Number.isFinite(openingBalance) || openingBalance < 0) return null;
  const creditLimit = normalizeOptionalMoney(draft.creditLimit);
  if (creditLimit !== undefined && (!Number.isFinite(creditLimit) || creditLimit < 0)) return null;

  const values: CustomerFormSubmissionValues = {
    name: draft.name.trim(),
    businessName: draft.businessName.trim(),
    phone: draft.phone.trim(),
    address: draft.address.trim(),
    city: draft.city,
    customerType: draft.customerType,
    paymentTerms: draft.paymentTerms,
    openingBalance,
  };
  const email = draft.email.trim();
  if (email) values.email = email;
  if (creditLimit !== undefined) values.creditLimit = creditLimit;
  return values;
}

export function buildCustomerSubmissionMessage(formId: string, values: CustomerFormSubmissionValues): string {
  const paymentLabel = CUSTOMER_PAYMENT_TERMS.find((t) => t.value === values.paymentTerms)?.label ?? values.paymentTerms;
  return [
    "The owner has already confirmed this customer creation in the StockFlow frontend confirmation popup. Proceed with creating the customer now using the confirmed structured submission values below. Do not ask for another confirmation.",
    "",
    `Form Type: customer_form`,
    `Form ID (Idempotency Key): ${formId}`,
    `Full Name: ${values.name}`,
    `Business / Trade Title: ${values.businessName}`,
    `Phone: ${values.phone}`,
    `Address: ${values.address}`,
    `Commercial Hub / City: ${values.city}`,
    `Customer Type: ${values.customerType}`,
    `Payment Terms: ${paymentLabel}`,
    `Email: ${values.email || "(none)"}`,
    `Opening Balance (PKR): ${values.openingBalance}`,
    `Credit Limit (PKR): ${values.creditLimit ?? "(none)"}`,
  ].join("\n");
}
