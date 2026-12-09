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

const aiAssistantChatSchema = z
  .object({
    message: z.string().trim().min(1).max(4000),
    history: z.array(historyItemSchema).max(12).optional().default([]),
    submission: productFormSubmissionSchema.optional(),
  })
  .strict();

module.exports = { aiAssistantChatSchema, productFormSubmissionSchema };
