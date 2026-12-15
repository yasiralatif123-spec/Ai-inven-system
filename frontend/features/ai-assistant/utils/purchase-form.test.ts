import { describe, expect, test } from "vitest";
import type { Product } from "../../../app/products/types";
import type { Supplier } from "../../suppliers/types";
import {
  applyManualLinePrice,
  buildPurchaseSubmissionMessage,
  buildPurchaseSubmissionValues,
  createDraftFromInitialValues,
  getSupplierCatalogProducts,
  recalculateLineForUnit,
  resetLineToCatalogPrice,
  searchSupplierProducts,
  validatePurchaseDraft,
} from "./purchase-form";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    _id: "p1",
    title: "Cooking Oil 5L",
    sku: "OIL-5L",
    category: "Grocery",
    brand: "Dalda",
    stockPieces: 24,
    reorderThreshold: 0,
    priceUnit: "Piece",
    purchasePrice: 100,
    wholesalePrice: 120,
    retailPrice: 130,
    ...overrides,
  } as Product;
}

function makeSupplier(overrides: Partial<Supplier> = {}): Supplier {
  return {
    id: "s1",
    name: "Supplier A",
    productIds: ["p1", "p2"],
    ...overrides,
  } as unknown as Supplier;
}

const products: Product[] = [
  makeProduct({ _id: "p1", title: "Cooking Oil 5L", sku: "OIL-5L", purchasePrice: 100, uom: "Carton" }),
  makeProduct({ _id: "p2", title: "Sugar 1kg", sku: "SUG-1", purchasePrice: 50, uom: "Piece" }),
  makeProduct({ _id: "p3", title: "Rice 5kg", sku: "RIC-5", purchasePrice: 200, uom: "Box" }),
  makeProduct({ _id: "p4", title: "Tea 200g", sku: "TEA-2", purchasePrice: 30, uom: "Piece" }),
  makeProduct({ _id: "p5", title: "Salt 1kg", sku: "SAL-1", purchasePrice: 10, uom: "Piece" }),
  makeProduct({ _id: "p6", title: "Flour 10kg", sku: "FLR-10", purchasePrice: 80, uom: "Piece" }),
  makeProduct({ _id: "p7", title: "Milk 1L", sku: "MLK-1", purchasePrice: 40, uom: "Piece" }),
  makeProduct({ _id: "p8", title: "Butter 200g", sku: "BUT-2", purchasePrice: 60, uom: "Piece" }),
  makeProduct({ _id: "p9", title: "Eggs Dozen", sku: "EGG-12", purchasePrice: 20, uom: "Piece" }),
];

const suppliers: Supplier[] = [
  makeSupplier({ id: "s1", name: "Supplier A", productIds: ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9"] }),
  makeSupplier({ id: "s2", name: "Supplier B", productIds: ["p3"] }),
];

describe("purchase-form utils", () => {
  test("creates default draft with today and +3 day delivery", () => {
    const draft = createDraftFromInitialValues(undefined, suppliers, products, new Date(2026, 11, 13));
    expect(draft.draft.purchaseDate).toBe("2026-12-13");
    expect(draft.draft.expectedDelivery).toBe("2026-12-16");
    expect(draft.draft.status).toBe("Draft");
    expect(draft.draft.freight).toBe("0");
    expect(draft.draft.paymentAmount).toBe("0");
    expect(draft.draft.paymentMethod).toBe("Cash");
  });

  test("resolves supplier by id then name and filters catalog", () => {
    const byId = createDraftFromInitialValues({ supplierId: "s1" }, suppliers, products);
    expect(byId.draft.supplierId).toBe("s1");
    expect(getSupplierCatalogProducts(products, suppliers[0]).map((p) => p._id)).toContain("p1");

    const byName = createDraftFromInitialValues({ supplierName: "supplier a" }, suppliers, products);
    expect(byName.draft.supplierId).toBe("s1");

    const unknown = createDraftFromInitialValues({ supplierName: "Missing" }, suppliers, products);
    expect(unknown.draft.supplierId).toBe("");
    expect(unknown.warnings.length).toBeGreaterThan(0);
  });

  test("resolves initial items only from selected supplier catalog and enforces max 20", () => {
    const many = Array.from({ length: 22 }, (_, i) => ({ productId: `p${i + 1}`, name: `P${i + 1}`, quantity: 1 }));
    const manyProducts = Array.from({ length: 22 }, (_, i) =>
      makeProduct({ _id: `p${i + 1}`, title: `Product ${i + 1}`, sku: `SKU-${i + 1}`, purchasePrice: 10 })
    );
    const supplier = makeSupplier({ id: "sX", productIds: manyProducts.map((p) => p._id) } as Partial<Supplier>);
    const res = createDraftFromInitialValues(
      { supplierId: "sX", items: many },
      [supplier],
      manyProducts
    );
    expect(res.draft.items).toHaveLength(20);
    expect(res.warnings.some((w) => w.includes("first 20"))).toBe(true);

    const wrongCatalog = createDraftFromInitialValues(
      { supplierId: "s2", items: [{ productId: "p1", name: "Cooking Oil 5L" }] },
      suppliers,
      products
    );
    expect(wrongCatalog.draft.items).toHaveLength(0);
    expect(wrongCatalog.warnings.some((w) => w.toLowerCase().includes("catalog"))).toBe(true);
  });

  test("search returns first 8 by default and filters by name/SKU with min 2 chars", () => {
    const catalog = getSupplierCatalogProducts(products, suppliers[0]);
    expect(searchSupplierProducts(catalog, "")).toHaveLength(8);
    expect(searchSupplierProducts(catalog, "o")).toHaveLength(8); // <2 chars, no filter
    expect(searchSupplierProducts(catalog, "oi").map((p) => p._id)).toEqual(["p1"]);
    expect(searchSupplierProducts(catalog, "sug-1").map((p) => p._id)).toEqual(["p2"]);
  });

  test("manual price edit marks line manual and totals use edited price", () => {
    const draft = createDraftFromInitialValues({ supplierId: "s1" }, suppliers, products).draft;
    const product = products[0];
    const line = {
      key: "l1",
      productId: product._id,
      name: product.title,
      sku: product.sku,
      quantity: "2",
      unit: "Piece" as const,
      unitPrice: "100",
      discount: "0",
      priceBasis: "catalog" as const,
      catalogUnitPrice: "100",
    };
    const edited = applyManualLinePrice(line, "150");
    expect(edited.priceBasis).toBe("manual");
    expect(edited.unitPrice).toBe("150");

    const values = buildPurchaseSubmissionValues({ ...draft, items: [edited] });
    expect(values.items[0].unitPrice).toBe(150);
    expect(values.items[0].priceBasis).toBe("manual");
  });

  test("unit change recalculates catalog price and resets manual override", () => {
    const product = makeProduct({ _id: "p1", purchasePrice: 10, priceUnit: "Piece" }); // 10 per piece
    const line = {
      key: "l1",
      productId: "p1",
      name: "X",
      sku: "X",
      quantity: "1",
      unit: "Piece" as const,
      unitPrice: "15",
      discount: "0",
      priceBasis: "manual" as const,
      catalogUnitPrice: "10",
    };
    const changed = recalculateLineForUnit(line, product, "Box"); // box = 12 pieces
    expect(changed.unit).toBe("Box");
    expect(changed.priceBasis).toBe("catalog");
    expect(Number(changed.unitPrice)).toBe(120);
    expect(Number(changed.catalogUnitPrice)).toBe(120);
  });

  test("reset to catalog price restores catalog basis", () => {
    const line = {
      key: "l1",
      productId: "p1",
      name: "X",
      sku: "X",
      quantity: "1",
      unit: "Piece" as const,
      unitPrice: "999",
      discount: "0",
      priceBasis: "manual" as const,
      catalogUnitPrice: "100",
    };
    const reset = resetLineToCatalogPrice(line);
    expect(reset.unitPrice).toBe("100");
    expect(reset.priceBasis).toBe("catalog");
  });

  test("validation catches required fields, bad quantities, dates, totals, and payment", () => {
    const draft = createDraftFromInitialValues(undefined, suppliers, products).draft;
    const errors = validatePurchaseDraft(draft, suppliers, products);
    expect(errors.supplierId).toBeTruthy();
    expect(errors.items).toBeTruthy();

    const bad = {
      ...draft,
      supplierId: "s1",
      purchaseDate: "2026-12-10",
      expectedDelivery: "2026-12-01",
      paymentAmount: "999999",
      items: [
        {
          key: "l1",
          productId: "p1",
          name: "Cooking Oil 5L",
          sku: "OIL-5L",
          quantity: "0",
          unit: "Piece" as const,
          unitPrice: "100",
          discount: "0",
          priceBasis: "catalog" as const,
          catalogUnitPrice: "100",
        },
      ],
    };
    const badErrors = validatePurchaseDraft(bad, suppliers, products);
    expect(badErrors.expectedDelivery).toBeTruthy();
    expect(badErrors.paymentAmount).toBeTruthy();
    expect(badErrors.lineErrors?.l1?.quantity).toBeTruthy();
  });

  test("submission payload has productId, edited unitPrice, priceBasis and message contains approval/idempotency", () => {
    const draft = createDraftFromInitialValues({ supplierId: "s1" }, suppliers, products).draft;
    const values = buildPurchaseSubmissionValues({
      ...draft,
      supplierId: "s1",
      status: "Ordered",
      items: [
        {
          key: "l1",
          productId: "p1",
          name: "Cooking Oil 5L",
          sku: "OIL-5L",
          quantity: "2",
          unit: "Carton",
          unitPrice: "2500",
          discount: "100",
          priceBasis: "manual",
          catalogUnitPrice: "2400",
        },
      ],
    });
    expect(values.items[0]).toMatchObject({
      productId: "p1",
      unitPrice: 2500,
      priceBasis: "manual",
      quantity: 2,
      unit: "Carton",
    });

    const msg = buildPurchaseSubmissionMessage(values, "Supplier A", "form-123");
    expect(msg).toContain("owner has approved");
    expect(msg).toContain("Form ID (idempotency key): form-123");
    expect(msg).toContain("priceBasis=manual");
    expect(msg).toContain("productId: p1");
  });
});

