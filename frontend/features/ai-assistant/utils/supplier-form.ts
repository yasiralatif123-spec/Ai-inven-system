import type { Product } from "../../../app/products/types";
import type {
  SupplierFormSubmissionValues,
  SupplierGraceDays,
  SupplierHubKey,
  SupplierPaymentTerm,
} from "../types";

export const SUPPLIER_PAYMENT_TERMS: Array<{ value: SupplierPaymentTerm; label: string }> = [
  { value: "net-7", label: "Net 7" },
  { value: "net-15", label: "Net 15" },
  { value: "net-30", label: "Net 30" },
  { value: "cod", label: "Cash on Delivery" },
  { value: "advance", label: "Advance" },
];

export const SUPPLIER_HUB_OPTIONS: Array<{ value: SupplierHubKey; label: string }> = [
  { value: "karachi", label: "Karachi" },
  { value: "tandoallahyar", label: "Tando Allahyar" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "rawalpindi", label: "Rawalpindi" },
  { value: "lahore", label: "Lahore" },
  { value: "quetta", label: "Quetta" },
  { value: "kashmir", label: "Kashmir" },
];

export const SUPPLIER_GRACE_DAYS: SupplierGraceDays[] = [0, 5, 10, 15];

export type SupplierFormDraftValues = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  productIds: string[];
  paymentTerms: SupplierPaymentTerm | "";
  openingBalance: string;
  hub: SupplierHubKey | "";
  ntn: string;
  graceDays: "" | "0" | "5" | "10" | "15";
  notes: string;
};

export const DEFAULT_SUPPLIER_FORM_DRAFT: SupplierFormDraftValues = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  productIds: [],
  paymentTerms: "",
  openingBalance: "0",
  hub: "",
  ntn: "",
  graceDays: "",
  notes: "",
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : value == null ? "" : String(value).trim();
}

function isPaymentTerm(value: unknown): value is SupplierPaymentTerm {
  return value === "net-7" || value === "net-15" || value === "net-30" || value === "cod" || value === "advance";
}

function isHub(value: unknown): value is SupplierHubKey {
  return value === "karachi" || value === "tandoallahyar" || value === "hyderabad" || value === "rawalpindi" || value === "lahore" || value === "quetta" || value === "kashmir";
}

function isGraceDays(value: unknown): value is SupplierGraceDays {
  return value === 0 || value === 5 || value === 10 || value === 15;
}

export function normalizeOpeningBalance(value: unknown): number {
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

function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, "");
}

function isValidPhone(phone: string): boolean {
  return /^\+?\d{10,15}$/.test(normalizePhone(phone));
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function resolveProductNamesToIds(productNames: unknown, products: Product[]): { ids: string[]; unresolved: string[] } {
  const names = Array.isArray(productNames)
    ? productNames.map((n) => asTrimmedString(n)).filter(Boolean)
    : [];
  const ids: string[] = [];
  const unresolved: string[] = [];
  for (const name of names) {
    const lowered = name.toLowerCase();
    const matches = products.filter((p) => asTrimmedString(p.title).toLowerCase() === lowered);
    if (matches.length === 1) {
      if (!ids.includes(matches[0]._id)) ids.push(matches[0]._id);
    } else {
      unresolved.push(name);
    }
  }
  return { ids, unresolved };
}

export function createSupplierDraftFromInitialValues(
  initial?: Partial<Record<string, unknown>> | null,
  products: Product[] = []
): SupplierFormDraftValues {
  const raw = initial && typeof initial === "object" ? initial : {};
  const fromNames = resolveProductNamesToIds(raw.productNames, products).ids;
  const opening = raw.openingBalance;
  const openingBalance =
    opening === undefined || opening === null || String(opening).trim() === "" ? "0" : String(opening);
  const graceRaw = raw.graceDays;
  const graceDays =
    graceRaw === 0 || graceRaw === "0" ? "0" :
    graceRaw === 5 || graceRaw === "5" ? "5" :
    graceRaw === 10 || graceRaw === "10" ? "10" :
    graceRaw === 15 || graceRaw === "15" ? "15" : "";

  return {
    name: asTrimmedString(raw.name),
    contactPerson: asTrimmedString(raw.contactPerson),
    phone: asTrimmedString(raw.phone),
    email: asTrimmedString(raw.email),
    address: asTrimmedString(raw.address),
    productIds: fromNames,
    paymentTerms: isPaymentTerm(raw.paymentTerms) ? raw.paymentTerms : "",
    openingBalance,
    hub: isHub(raw.hub) ? raw.hub : "",
    ntn: asTrimmedString(raw.ntn),
    graceDays,
    notes: asTrimmedString(raw.notes),
  };
}

export function validateSupplierFormDraft(
  draft: SupplierFormDraftValues,
  products: Product[],
  unresolvedProductNames: string[] = []
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!draft.name.trim()) errors.name = "Supplier name is required.";
  if (!draft.contactPerson.trim()) errors.contactPerson = "Contact person is required.";
  if (!draft.phone.trim()) errors.phone = "Phone number is required.";
  else if (!isValidPhone(draft.phone)) errors.phone = "Enter a valid phone number.";
  if (!draft.email.trim()) errors.email = "Email address is required.";
  else if (!isValidEmail(draft.email)) errors.email = "Enter a valid email address.";
  if (!draft.address.trim()) errors.address = "Warehouse address is required.";

  if (unresolvedProductNames.length > 0) {
    errors.productIds = `Some prefilled product names could not be matched: ${unresolvedProductNames.join(", ")}. Select products from the list.`;
  } else if (draft.productIds.length === 0) {
    errors.productIds = "Select at least one product.";
  } else {
    const available = new Set(products.map((p) => p._id));
    const invalid = draft.productIds.some((id) => !available.has(id));
    if (invalid) errors.productIds = "One or more selected products are no longer available. Re-select products.";
  }

  if (!draft.paymentTerms) errors.paymentTerms = "Payment terms are required.";
  else if (!isPaymentTerm(draft.paymentTerms)) errors.paymentTerms = "Select valid payment terms.";

  const openingBalance = normalizeOpeningBalance(draft.openingBalance);
  if (!Number.isFinite(openingBalance) || openingBalance < 0) {
    errors.openingBalance = "Opening balance must be a non-negative number.";
  }

  if (draft.hub && !isHub(draft.hub)) errors.hub = "Select a valid hub.";
  if (draft.graceDays) {
    const g = Number(draft.graceDays);
    if (!isGraceDays(g)) errors.graceDays = "Select valid grace days.";
  }
  if (draft.notes.trim().length > 500) errors.notes = "Notes must be 500 characters or fewer.";
  return errors;
}

export function buildSupplierSubmissionValues(
  draft: SupplierFormDraftValues,
  products: Product[],
  unresolvedProductNames: string[] = []
): SupplierFormSubmissionValues | null {
  const errors = validateSupplierFormDraft(draft, products, unresolvedProductNames);
  if (Object.keys(errors).length > 0) return null;
  const openingBalance = normalizeOpeningBalance(draft.openingBalance);
  if (!Number.isFinite(openingBalance) || openingBalance < 0) return null;
  if (!isPaymentTerm(draft.paymentTerms)) return null;

  const available = new Set(products.map((p) => p._id));
  const productIds = draft.productIds.filter((id) => available.has(id));
  if (productIds.length === 0) return null;

  const values: SupplierFormSubmissionValues = {
    name: draft.name.trim(),
    contactPerson: draft.contactPerson.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
    address: draft.address.trim(),
    productIds,
    paymentTerms: draft.paymentTerms,
    openingBalance,
  };
  if (draft.hub && isHub(draft.hub)) values.hub = draft.hub;
  const ntn = draft.ntn.trim();
  if (ntn) values.ntn = ntn;
  if (draft.graceDays) {
    const g = Number(draft.graceDays);
    if (isGraceDays(g)) values.graceDays = g;
  }
  const notes = draft.notes.trim();
  if (notes) values.notes = notes;
  return values;
}

export function buildSupplierSubmissionMessage(
  formId: string,
  values: SupplierFormSubmissionValues,
  productNames: string[]
): string {
  const paymentLabel = SUPPLIER_PAYMENT_TERMS.find((t) => t.value === values.paymentTerms)?.label ?? values.paymentTerms;
  const hubLabel = values.hub ? (SUPPLIER_HUB_OPTIONS.find((h) => h.value === values.hub)?.label ?? values.hub) : "(none)";
  return [
    "The owner has already confirmed this supplier creation in the StockFlow frontend confirmation popup. Proceed with creating the supplier now using the confirmed structured submission values below. Do not ask for another confirmation.",
    "",
    `Form Type: supplier_form`,
    `Form ID (Idempotency Key): ${formId}`,
    `Supplier Name: ${values.name}`,
    `Contact Person: ${values.contactPerson}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Warehouse Address: ${values.address}`,
    `Products: ${productNames.length > 0 ? productNames.join(", ") : "(none)"}`,
    `Payment Terms: ${paymentLabel}`,
    `Opening Balance (PKR): ${values.openingBalance}`,
    `Commercial Hub: ${hubLabel}`,
    `NTN / Tax ID: ${values.ntn || "(none)"}`,
    `Grace Days: ${values.graceDays ?? "(none)"}`,
    `Notes: ${values.notes || "(none)"}`,
  ].join("\n");
}
