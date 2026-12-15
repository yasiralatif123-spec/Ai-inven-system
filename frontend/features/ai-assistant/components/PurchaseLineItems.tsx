"use client";

import type { Product } from "@/app/products/types";
import { UNIT_OPTIONS } from "@/features/purchases/constants";
import { normalizeUnit, parseMoneyInput, formatStockWithPieces, toBasePieces } from "@/app/lib/units";
import type { PurchaseFormErrors, PurchaseLineDraft } from "../utils/purchase-form";
import { applyManualLinePrice, recalculateLineForUnit, resetLineToCatalogPrice } from "../utils/purchase-form";

type Props = {
  items: PurchaseLineDraft[];
  productsById: Map<string, Product>;
  disabled?: boolean;
  stockLocked?: boolean;
  errors?: PurchaseFormErrors["lineErrors"];
  onChange: (items: PurchaseLineDraft[]) => void;
};

function toMoney(value: string): number {
  const n = parseMoneyInput(value);
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

export function PurchaseLineItems({ items, productsById, disabled, stockLocked = false, errors, onChange }: Props) {
  const locked = disabled || stockLocked;

  function updateLine(lineKey: string, updater: (line: PurchaseLineDraft) => PurchaseLineDraft) {
    onChange(items.map((line) => (line.key === lineKey ? updater(line) : line)));
  }

  function removeLine(lineKey: string) {
    onChange(items.filter((line) => line.key !== lineKey));
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium text-secondary">Line items</p>
        <p className="text-[10px] text-secondary">{items.length}/20</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-md border border-dashed border-outline-variant px-3 py-4 text-center text-[12px] text-secondary">
          No products added yet. Select a supplier, then add products from the catalog.
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((line, index) => {
            const product = productsById.get(line.productId);
            const lineError = errors?.[line.key];
            const qty = Number(line.quantity);
            const unitPrice = toMoney(line.unitPrice);
            const discount = toMoney(line.discount);
            const subtotal = (Number.isFinite(qty) ? qty : 0) * unitPrice;
            const lineTotal = Math.max(0, subtotal - Math.min(Math.max(0, discount), subtotal));
            const isManual = line.priceBasis === "manual";
            const availableStock = line.availableStock ?? (product ? Math.max(Number(product.openingStock) || 0, 0) : undefined);
            const lowStock = line.lowStock ?? false;
            const receivedQty = Math.max(0, Number(line.receivedQuantity) || 0);

            return (
              <div key={line.key} className="rounded-md border border-outline-variant bg-surface-container-lowest p-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-on-surface">
                      {index + 1}. {line.name}
                    </p>
                    <p className="truncate text-[10px] text-secondary">SKU: {line.sku || "—"}</p>
                    {availableStock !== undefined && line.productId ? (
                      <p className={`mt-0.5 text-[10px] ${lowStock ? "font-medium text-error" : "text-on-surface-variant"}`}>
                        Available {formatStockWithPieces(availableStock)}
                        {lowStock ? " · Low stock" : ""}
                        {" · "}Ordered {Math.max(Number(line.quantity) || 0, 0)} {line.unit}
                        {" · "}Received {receivedQty} {line.unit}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-medium ${
                        isManual ? "bg-amber-100 text-amber-800" : "bg-surface-container text-secondary"
                      }`}
                      title={isManual ? "Owner-edited price (preview only until backend support is enabled)" : "Catalog price"}
                    >
                      {isManual ? "Owner price" : "Catalog price"}
                    </span>
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => removeLine(line.key)}
                      className="rounded p-1 text-secondary hover:bg-surface-container hover:text-error disabled:opacity-50"
                      aria-label={`Remove ${line.name}`}
                      title={stockLocked ? "Products are locked after goods have been received." : "Remove"}
                    >
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-secondary">Qty</span>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      inputMode="numeric"
                      value={line.quantity}
                      disabled={locked}
                      onChange={(e) => updateLine(line.key, (cur) => ({ ...cur, quantity: e.target.value }))}
                      className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
                    />
                    <span className="mt-1 block text-[10px] text-on-surface-variant">
                      {toBasePieces(Math.max(Number(line.quantity) || 0, 0), line.unit)} pcs
                    </span>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-secondary">Unit</span>
                    <select
                      value={line.unit}
                      disabled={locked}
                      onChange={(e) => {
                        const nextUnit = normalizeUnit(e.target.value) as PurchaseLineDraft["unit"];
                        updateLine(line.key, (cur) => {
                          if (!product) return { ...cur, unit: nextUnit };
                          return recalculateLineForUnit(cur, product, nextUnit);
                        });
                      }}
                      className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
                    >
                      {UNIT_OPTIONS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                    <span className="mt-1 block text-[10px] text-on-surface-variant">
                      1 {line.unit} = {toBasePieces(1, line.unit)} pcs
                    </span>
                  </label>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-secondary">Unit price (Rs.)</span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      inputMode="decimal"
                      value={line.unitPrice}
                      disabled={locked}
                      onChange={(e) => updateLine(line.key, (cur) => applyManualLinePrice(cur, e.target.value))}
                      className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-secondary">Discount (Rs.)</span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      inputMode="decimal"
                      value={line.discount}
                      disabled={locked}
                      onChange={(e) => updateLine(line.key, (cur) => ({ ...cur, discount: e.target.value }))}
                      className="h-8 w-full rounded border border-input-border bg-input px-2 text-[12px] text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
                    />
                  </label>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="text-[10px] text-secondary">
                    Line total: <span className="font-medium text-on-surface">Rs. {lineTotal.toLocaleString("en-PK")}</span>
                  </div>
                  {isManual && product ? (
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => updateLine(line.key, (cur) => resetLineToCatalogPrice(cur))}
                      className="text-[10px] font-medium text-primary hover:underline disabled:opacity-50"
                    >
                      Reset to catalog price
                    </button>
                  ) : (
                    <span className="text-[10px] text-secondary">
                      Catalog: Rs. {Number(line.catalogUnitPrice || 0).toLocaleString("en-PK")}
                    </span>
                  )}
                </div>

                {lineError ? (
                  <div className="mt-2 space-y-0.5 text-[10px] text-error">
                    {lineError.product ? <p>{lineError.product}</p> : null}
                    {lineError.quantity ? <p>{lineError.quantity}</p> : null}
                    {lineError.unitPrice ? <p>{lineError.unitPrice}</p> : null}
                    {lineError.discount ? <p>{lineError.discount}</p> : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      {stockLocked ? (
        <p className="text-[10px] text-on-surface-variant">
          Products, quantities, prices, and discounts are locked after goods have been received.
        </p>
      ) : null}
    </div>
  );
}
