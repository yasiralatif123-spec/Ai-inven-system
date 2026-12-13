import type { Product } from "@/app/products/types";
import type { Supplier } from "@/features/suppliers/types";
import type { AiAssistantPurchaseFormUi } from "../types";

/**
 * LOCAL DEV FIXTURES ONLY.
 * - Fake MongoDB-style IDs are local fixture identifiers.
 * - No database lookup or API request may be made using them.
 * - This module must not be imported by production runtime code.
 */

const FIXTURE_SUPPLIER_A_ID = "65f0000000000000000000a1";
const FIXTURE_SUPPLIER_B_ID = "65f0000000000000000000b1";

function fp(id: string, title: string, sku: string, purchasePrice: number, uom: "Piece" | "Box" | "Carton", brand = "FixtureBrand"): Product {
  return {
    _id: id,
    title,
    sku,
    category: "Fixtures",
    brand,
    stockPieces: 240,
    reorderThreshold: 10,
    priceUnit: "Piece",
    purchasePrice, // canonical per-piece price
    wholesalePrice: purchasePrice * 1.2,
    retailPrice: purchasePrice * 1.4,
    uom,
  } as Product;
}

export const mockSuppliers: Supplier[] = [
  {
    id: FIXTURE_SUPPLIER_A_ID,
    name: "Fixture Supplier A",
    code: "SUP-MOCK-A",
    contact: "Ali",
    phone: "0300-0000000",
    email: "fixture-a@example.local",
    address: "Fixture Address A",
    productIds: [
      "65f000000000000000001001",
      "65f000000000000000001002",
      "65f000000000000000001003",
      "65f000000000000000001004",
      "65f000000000000000001005",
      "65f000000000000000001006",
      "65f000000000000000001007",
      "65f000000000000000001008",
      "65f000000000000000001009",
      "65f000000000000000001010",
      "65f000000000000000001011",
      "65f000000000000000001012",
      "65f000000000000000001013",
      "65f000000000000000001014",
      "65f000000000000000001015",
      "65f000000000000000001016",
      "65f000000000000000001017",
      "65f000000000000000001018",
      "65f000000000000000001019",
      "65f000000000000000001020",
      "65f000000000000000001021",
      "65f000000000000000001022",
    ],
    outstanding: 0,
    totalPurchases: 0,
    paymentTerms: "net-30",
  } as unknown as Supplier,
  {
    id: FIXTURE_SUPPLIER_B_ID,
    name: "Fixture Supplier B",
    code: "SUP-MOCK-B",
    contact: "Sara",
    phone: "0300-0000001",
    email: "fixture-b@example.local",
    address: "Fixture Address B",
    productIds: [
      "65f000000000000000001003",
      "65f000000000000000001023",
      "65f000000000000000001024",
      "65f000000000000000001025",
    ],
    outstanding: 0,
    totalPurchases: 0,
    paymentTerms: "cod",
  } as unknown as Supplier,
];

export const mockProducts: Product[] = [
  fp("65f000000000000000001001", "Cooking Oil 5L", "OIL-5L", 100, "Carton"),
  fp("65f000000000000000001002", "Sugar 1kg", "SUG-1", 50, "Piece"),
  fp("65f000000000000000001003", "Rice 5kg", "RIC-5", 200, "Box"),
  fp("65f000000000000000001004", "Tea 200g", "TEA-2", 30, "Piece"),
  fp("65f000000000000000001005", "Salt 1kg", "SAL-1", 10, "Piece"),
  fp("65f000000000000000001006", "Flour 10kg", "FLR-10", 80, "Piece"),
  fp("65f000000000000000001007", "Milk 1L", "MLK-1", 40, "Piece"),
  fp("65f000000000000000001008", "Butter 200g", "BUT-2", 60, "Piece"),
  fp("65f000000000000000001009", "Eggs Dozen", "EGG-12", 20, "Piece"),
  fp("65f000000000000000001010", "Detergent 2kg", "DET-2", 90, "Box"),
  fp("65f000000000000000001011", "Soap Bar", "SOAP-1", 15, "Piece"),
  fp("65f000000000000000001012", "Shampoo 500ml", "SHP-5", 120, "Piece"),
  fp("65f000000000000000001013", "Ketchup 1kg", "KCH-1", 70, "Piece"),
  fp("65f000000000000000001014", "Biscuits Pack", "BIS-1", 25, "Piece"),
  fp("65f000000000000000001015", "Juice 1L", "JUC-1", 55, "Piece"),
  fp("65f000000000000000001016", "Water 1.5L", "WTR-15", 18, "Piece"),
  fp("65f000000000000000001017", "Coffee 100g", "COF-1", 150, "Piece"),
  fp("65f000000000000000001018", "Honey 250g", "HON-2", 180, "Piece"),
  fp("65f000000000000000001019", "Vinegar 500ml", "VIN-5", 35, "Piece"),
  fp("65f000000000000000001020", "Pasta 500g", "PAS-5", 45, "Piece"),
  fp("65f000000000000000001021", "Noodles Pack", "NDL-1", 22, "Piece"),
  fp("65f000000000000000001022", "Cereal 400g", "CER-4", 95, "Piece"),
  // Supplier B only / unlinked examples
  fp("65f000000000000000001023", "Supplier B Beans 1kg", "BEAN-1", 75, "Piece"),
  fp("65f000000000000000001024", "Supplier B Lentils 1kg", "LNT-1", 65, "Piece"),
  fp("65f000000000000000001025", "Supplier B Spices 100g", "SPC-1", 35, "Piece"),
  // Not linked to Supplier A
  fp("65f000000000000000001026", "Unlinked Product X", "UNL-X", 10, "Piece"),
  fp("65f000000000000000001027", "Unlinked Product Y", "UNL-Y", 12, "Piece"),
];

export const mockPurchaseScenarios: { label: string; ui: AiAssistantPurchaseFormUi }[] = [
  {
    label: "Empty (new purchase)",
    ui: { type: "purchase_form", formId: "mock-form-empty" },
  },
  {
    label: "Valid catalog prefill",
    ui: {
      type: "purchase_form",
      formId: "mock-form-valid",
      initialValues: {
        supplierId: FIXTURE_SUPPLIER_A_ID,
        status: "Draft",
        items: [
          { productId: "65f000000000000000001001", quantity: 2, unit: "Carton", discount: 0 },
          { productId: "65f000000000000000001002", quantity: 5, unit: "Piece", discount: 0 },
        ],
      },
    },
  },
  {
    label: "Owner-edited price (preview)",
    ui: {
      type: "purchase_form",
      formId: "mock-form-edited-price",
      initialValues: {
        supplierId: FIXTURE_SUPPLIER_A_ID,
        status: "Ordered",
        items: [
          { productId: "65f000000000000000001001", quantity: 1, unit: "Carton", unitPrice: 999, discount: 0 },
        ],
      },
    },
  },
  {
    label: "Invalid values (validation demo)",
    ui: {
      type: "purchase_form",
      formId: "mock-form-invalid",
      initialValues: {
        supplierId: FIXTURE_SUPPLIER_A_ID,
        purchaseDate: "2026-12-10",
        expectedDelivery: "2026-12-01",
        paymentAmount: 999999,
        items: [
          { productId: "65f000000000000000001001", quantity: 0, unit: "Carton", unitPrice: -1, discount: -5 },
        ],
      },
    },
  },
  {
    label: "Unresolved supplier/product",
    ui: {
      type: "purchase_form",
      formId: "mock-form-unresolved",
      initialValues: {
        supplierName: "Unknown Supplier",
        items: [{ name: "Missing Product", sku: "NOPE", quantity: 1 }],
      },
    },
  },
  {
    label: "Max 20 items",
    ui: {
      type: "purchase_form",
      formId: "mock-form-max",
      initialValues: {
        supplierId: FIXTURE_SUPPLIER_A_ID,
        items: [
          "65f000000000000000001001",
          "65f000000000000000001002",
          "65f000000000000000001003",
          "65f000000000000000001004",
          "65f000000000000000001005",
          "65f000000000000000001006",
          "65f000000000000000001007",
          "65f000000000000000001008",
          "65f000000000000000001009",
          "65f000000000000000001010",
          "65f000000000000000001011",
          "65f000000000000000001012",
          "65f000000000000000001013",
          "65f000000000000000001014",
          "65f000000000000000001015",
          "65f000000000000000001016",
          "65f000000000000000001017",
          "65f000000000000000001018",
          "65f000000000000000001019",
          "65f000000000000000001020",
        ].map((productId) => ({ productId, quantity: 1, unit: "Piece" as const })),
      },
    },
  },
];

