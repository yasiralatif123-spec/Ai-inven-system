export type AiAssistantRole = "user" | "assistant";

export type ProductFormFieldKey =
  | "title"
  | "sku"
  | "barcode"
  | "category"
  | "brand"
  | "priceUnit"
  | "purchasePrice"
  | "wholesalePrice"
  | "retailPrice"
  | "uom"
  | "reorderThreshold"
  | "warehouse"
  | "rackBay"
  | "expiryDate"
  | "description"
  | "openingStock"
  | "catalogStatus";


export type BrandOption = {
  id: string;
  name: string;
};

export type ProductFormInitialValues = {
  title?: string;
  sku?: string;
  barcode?: string;
  category?: string;
  brand?: string;
  priceUnit?: "Piece" | "Box" | "Carton";
  purchasePrice?: string | number;
  wholesalePrice?: string | number;
  retailPrice?: string | number;
  uom?: "Piece" | "Box" | "Carton";
  reorderThreshold?: string | number;
  warehouse?: string;
  rackBay?: string;
  expiryDate?: string;
  description?: string;
  openingStock?: string | number;
  catalogStatus?: "active";
};

export type AiAssistantProductFormUi = {
  type: "product_form";
  formId: string;
  brandOptions: BrandOption[];
  initialValues?: ProductFormInitialValues;
};

export type SupplierFormProductOption = {
  id: string;
  name: string;
  sku?: string;
  brand?: string;
};

export type SupplierPaymentTerm = "net-7" | "net-15" | "net-30" | "cod" | "advance";
export type SupplierHubKey =
  | "karachi"
  | "tandoallahyar"
  | "hyderabad"
  | "rawalpindi"
  | "lahore"
  | "quetta"
  | "kashmir";
export type SupplierGraceDays = 0 | 5 | 10 | 15;

export type SupplierFormInitialValues = {
  name?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  address?: string;
  productNames?: string[];
  paymentTerms?: SupplierPaymentTerm | "";
  openingBalance?: string | number;
  hub?: SupplierHubKey | "";
  ntn?: string;
  graceDays?: SupplierGraceDays | number | "";
  notes?: string;
};

export type AiAssistantSupplierFormUi = {
  type: "supplier_form";
  formId: string;
  productOptions: SupplierFormProductOption[];
  initialValues?: SupplierFormInitialValues;
};

export type CustomerCity =
  | "Karachi"
  | "Tando Allahyar"
  | "Hyderabad"
  | "Rawalpindi"
  | "Lahore"
  | "Quetta"
  | "Kashmir";
export type CustomerType = "Wholesale" | "Retailer" | "Distributor" | "Other";
export type CustomerPaymentTerm = "cod" | "7days" | "15days" | "30days" | "45days";

export type CustomerFormInitialValues = {
  name?: string;
  businessName?: string;
  phone?: string;
  address?: string;
  city?: CustomerCity | "";
  customerType?: CustomerType | "";
  paymentTerms?: CustomerPaymentTerm | "";
  email?: string;
  openingBalance?: string | number;
  creditLimit?: string | number;
};

export type AiAssistantCustomerFormUi = {
  type: "customer_form";
  formId: string;
  initialValues?: CustomerFormInitialValues;
};

export type PurchaseFormInitialItem = {
  productId?: string;
  name?: string;
  sku?: string;
  quantity?: string | number;
  unit?: "Piece" | "Box" | "Carton";
  unitPrice?: string | number;
  discount?: string | number;
  availableStock?: number;
  receivedQuantity?: number;
  lowStock?: boolean;
};

export type PurchaseFormInitialValues = {
  supplierId?: string;
  supplierName?: string;
  purchaseDate?: string;
  expectedDelivery?: string;
  invoiceNumber?: string;
  status?: "Draft" | "Ordered" | "Received";
  freight?: string | number;
  notes?: string;
  paymentAmount?: string | number;
  paymentMethod?: string;
  /** Edit-mode support: existing purchase code displayed in header. */
  purchaseCode?: string;
  /** Edit-mode support: lock item/supplier fields after goods received. */
  stockLocked?: boolean;
  /** URL/prefill support. */
  prefillProductId?: string;
  prefillQuantity?: string | number;
  items?: PurchaseFormInitialItem[];
};

export type AiAssistantPurchaseFormUi = {
  type: "purchase_form";
  formId: string;
  initialValues?: PurchaseFormInitialValues;
  /** Optional edit mode metadata (frontend-only; does not enable submission). */
  mode?: "create" | "edit";
};

export type AiAssistantUi =
  | AiAssistantProductFormUi
  | AiAssistantSupplierFormUi
  | AiAssistantCustomerFormUi
  | AiAssistantPurchaseFormUi;

export type AiAssistantMessage = {
  id: string;
  role: AiAssistantRole;
  content: string;
  createdAt: string;
  ui?: AiAssistantUi;
};

export type ProductFormSubmissionValues = {
  title: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  brandId: string;
  priceUnit: "Piece" | "Box" | "Carton";
  purchasePrice: string | number;
  wholesalePrice: string | number;
  retailPrice: string | number;
  uom: "Piece" | "Box" | "Carton";
  reorderThreshold: string | number;
  warehouse: string;
  rackBay: string;
  expiryDate: string;
  description?: string;
  openingStock: number;
  catalogStatus: "active";
};

export type SupplierFormSubmissionValues = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  productIds: string[];
  paymentTerms: SupplierPaymentTerm;
  openingBalance: number;
  hub?: SupplierHubKey;
  ntn?: string;
  graceDays?: SupplierGraceDays;
  notes?: string;
};

export type CustomerFormSubmissionValues = {
  name: string;
  businessName: string;
  phone: string;
  address: string;
  city: CustomerCity;
  customerType: CustomerType;
  paymentTerms: CustomerPaymentTerm;
  email?: string;
  openingBalance: number;
  creditLimit?: number;
};

export type PurchaseFormSubmissionItem = {
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  unit: "Piece" | "Box" | "Carton";
  unitPrice: number;
  discount: number;
  priceBasis: "catalog" | "manual";
};

export type PurchaseFormSubmissionValues = {
  supplierId: string;
  purchaseDate: string;
  expectedDelivery: string;
  invoiceNumber: string;
  status: "Draft" | "Ordered" | "Received";
  freight: number;
  notes: string;
  paymentAmount: number;
  paymentMethod: string;
  items: PurchaseFormSubmissionItem[];
};

export type AiAssistantProductFormSubmission = {
  formId: string;
  type: "product_form";
  values: ProductFormSubmissionValues;
};

export type AiAssistantSupplierFormSubmission = {
  formId: string;
  type: "supplier_form";
  values: SupplierFormSubmissionValues;
};

export type AiAssistantCustomerFormSubmission = {
  formId: string;
  type: "customer_form";
  values: CustomerFormSubmissionValues;
};

export type AiAssistantPurchaseFormSubmission = {
  formId: string;
  type: "purchase_form";
  values: PurchaseFormSubmissionValues;
};

export type AiAssistantFormSubmission =
  | AiAssistantProductFormSubmission
  | AiAssistantSupplierFormSubmission
  | AiAssistantCustomerFormSubmission
  | AiAssistantPurchaseFormSubmission;

export type AiAssistantChatRequest = {
  message: string;
  history: Array<Pick<AiAssistantMessage, "role" | "content">>;
  submission?: AiAssistantFormSubmission;
};

export type AiAssistantToolUsed = { name: string; ok: boolean; statusCode?: number };

export type AiAssistantChatResponse = {
  reply: string;
  toolsUsed?: AiAssistantToolUsed[];
  ui?: AiAssistantUi;
};
