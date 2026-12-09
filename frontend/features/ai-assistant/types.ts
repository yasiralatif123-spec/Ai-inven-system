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

export type AiAssistantUi = AiAssistantProductFormUi;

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

export type AiAssistantFormSubmission = {
  formId: string;
  type: "product_form";
  values: ProductFormSubmissionValues;
};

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
