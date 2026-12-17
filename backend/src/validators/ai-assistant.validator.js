const { z } = require("zod");

const historyItemSchema = z
  .object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(4000),
  })
  .strict();

const PRODUCT_WAREHOUSES = [
  "Karachi",
  "TandoAllayar",
  "TandoAdam",
  "Hydrabad",
  "Lahore",
  "Rawalpindi",
];

const productFormSubmissionValuesSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    sku: z.string().trim().min(1).max(120),
    barcode: z.string().trim().min(1).max(120),
    category: z.string().trim().min(1).max(120),
    brand: z.string().trim().min(1).max(120),
    brandId: z.string().trim().regex(/^[a-fA-F0-9]{24}$/),
    priceUnit: z.enum(["Piece", "Box", "Carton"]),
    purchasePrice: z.union([z.string().trim().min(1).max(50), z.number().nonnegative()]),
    wholesalePrice: z.union([z.string().trim().min(1).max(50), z.number().nonnegative()]),
    retailPrice: z.union([z.string().trim().min(1).max(50), z.number().nonnegative()]),
    uom: z.enum(["Piece", "Box", "Carton"]),
    reorderThreshold: z.union([z.string().trim().regex(/^\d+$/).max(20), z.number().int().nonnegative()]),
    warehouse: z.enum(PRODUCT_WAREHOUSES),
    rackBay: z.string().trim().min(1).max(120),
    expiryDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
    description: z.string().trim().max(2000).optional(),
    openingStock: z.number().int().nonnegative(),
    catalogStatus: z.literal("active"),
  })
  .strict();

const productFormSubmissionSchema = z
  .object({
    formId: z.string().trim().min(1).max(100),
    type: z.literal("product_form"),
    values: productFormSubmissionValuesSchema,
  })
  .strict();

const supplierFormSubmissionValuesSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    contactPerson: z.string().trim().min(1).max(120),
    phone: z.string().trim().min(10).max(40),
    email: z.string().trim().email().max(200),
    address: z.string().trim().min(1).max(300),
    productIds: z.array(z.string().trim().regex(/^[a-fA-F0-9]{24}$/)).min(1).max(200),
    paymentTerms: z.enum(["net-7", "net-15", "net-30", "cod", "advance"]),
    openingBalance: z.number().nonnegative(),
    hub: z.enum(["karachi", "tandoallahyar", "hyderabad", "rawalpindi", "lahore", "quetta", "kashmir"]).optional(),
    ntn: z.string().trim().max(60).optional(),
    graceDays: z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)]).optional(),
    notes: z.string().trim().max(500).optional(),
  })
  .strict();

const supplierFormSubmissionSchema = z
  .object({
    formId: z.string().trim().min(1).max(100),
    type: z.literal("supplier_form"),
    values: supplierFormSubmissionValuesSchema,
  })
  .strict();

const customerFormSubmissionValuesSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    businessName: z.string().trim().min(1).max(160),
    phone: z.string().trim().min(10).max(40),
    address: z.string().trim().min(1).max(300),
    city: z.enum(["Karachi", "Tando Allahyar", "Hyderabad", "Rawalpindi", "Lahore", "Quetta", "Kashmir"]),
    customerType: z.enum(["Wholesale", "Retailer", "Distributor", "Other"]),
    paymentTerms: z.enum(["cod", "7days", "15days", "30days", "45days"]),
    email: z.string().trim().email().max(200).optional(),
    openingBalance: z.number().nonnegative(),
    creditLimit: z.number().nonnegative().optional(),
  })
  .strict();

const customerFormSubmissionSchema = z
  .object({
    formId: z.string().trim().min(1).max(100),
    type: z.literal("customer_form"),
    values: customerFormSubmissionValuesSchema,
  })
  .strict();

const purchaseFormSubmissionItemSchema = z
  .object({
    productId: z.string().trim().min(1).max(100),
    name: z.string().trim().min(1).max(200),
    sku: z.string().trim().max(120),
    quantity: z.number().int().positive(),
    unit: z.enum(["Piece", "Box", "Carton"]),
    unitPrice: z.number().nonnegative(),
    discount: z.number().nonnegative(),
    priceBasis: z.enum(["catalog", "manual"]),
  })
  .strict();

const purchaseFormSubmissionValuesSchema = z
  .object({
    supplierId: z.string().trim().min(1).max(100),
    purchaseDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
    expectedDelivery: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
    invoiceNumber: z.string().trim().max(100),
    status: z.enum(["Draft", "Ordered", "Received"]),
    freight: z.number().nonnegative(),
    notes: z.string().trim().max(2000),
    paymentAmount: z.number().nonnegative(),
    paymentMethod: z.enum(["Cash", "Bank Transfer", "Cheque", "Online Transfer"]),
    items: z.array(purchaseFormSubmissionItemSchema).min(1).max(20),
  })
  .strict();

const purchaseFormSubmissionSchema = z
  .object({
    formId: z.string().trim().min(1).max(100),
    type: z.literal("purchase_form"),
    values: purchaseFormSubmissionValuesSchema,
  })
  .strict();

const formSubmissionSchema = z.discriminatedUnion("type", [
  productFormSubmissionSchema,
  supplierFormSubmissionSchema,
  customerFormSubmissionSchema,
  purchaseFormSubmissionSchema,
]);

const aiAssistantChatSchema = z
  .object({
    message: z.string().trim().min(1).max(4000),
    history: z.array(historyItemSchema).max(20).optional().default([]),
    submission: formSubmissionSchema.optional(),
  })
  .strict();

module.exports = {
  aiAssistantChatSchema,
};
