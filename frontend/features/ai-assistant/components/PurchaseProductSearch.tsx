"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Product } from "@/app/products/types";
import { PURCHASE_FORM_INITIAL_RESULTS, PURCHASE_FORM_MIN_SEARCH_CHARS, PURCHASE_FORM_SEARCH_DEBOUNCE_MS } from "../constants";
import { searchSupplierProducts } from "../utils/purchase-form";

type Props = {
  products: Product[];
  disabled?: boolean;
  onSelect: (product: Product) => void;
  existingProductIds: Set<string>;
};

export function PurchaseProductSearch({ products, disabled, onSelect, existingProductIds }: Props) {
  const inputId = useId();
  const listboxId = `${inputId}-listbox`;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(query), PURCHASE_FORM_SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [query]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const trimmed = query.trim();
  const searching = trimmed !== debouncedQuery.trim();
  const minCharsHint = trimmed.length > 0 && trimmed.length < PURCHASE_FORM_MIN_SEARCH_CHARS;
  const results = useMemo(
    () => searchSupplierProducts(products, debouncedQuery, PURCHASE_FORM_INITIAL_RESULTS),
    [products, debouncedQuery]
  );

  function selectProduct(product: Product) {
    onSelect(product);
    setQuery("");
    setDebouncedQuery("");
    setOpen(false);
    setActiveIndex(0);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const product = results[activeIndex];
      if (product) selectProduct(product);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  }

  const activeOptionId = open && results[activeIndex] ? `${listboxId}-opt-${results[activeIndex]._id}` : undefined;

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor={inputId} className="mb-1 block text-[11px] font-medium text-secondary">
        Add product
      </label>
      <div className="relative">
        <span className="material-symbols-outlined pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[16px] text-secondary">
          search
        </span>
        <input
          id={inputId}
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          value={query}
          disabled={disabled}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search supplier products by name or SKU..."
          className="h-9 w-full rounded-md border border-input-border bg-input pl-8 pr-3 text-[12px] text-on-surface placeholder:text-secondary/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 disabled:opacity-60"
        />
      </div>
      <div className="mt-1 min-h-[16px] text-[10px] text-secondary">
        {disabled
          ? "Select a supplier to browse products."
          : searching
            ? "Searching..."
            : minCharsHint
              ? "Type at least 2 characters to search."
              : "Showing supplier catalog products."}
      </div>

      {open && !disabled ? (
        <div
          id={listboxId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-md border border-border bg-surface-container-lowest shadow-lg"
        >
          {results.length === 0 ? (
            <div className="px-3 py-2 text-[12px] text-secondary">No matching products found.</div>
          ) : (
            results.map((product, index) => {
              const alreadyAdded = existingProductIds.has(product._id);
              const active = index === activeIndex;
              return (
                <button
                  key={product._id}
                  id={`${listboxId}-opt-${product._id}`}
                  role="option"
                  aria-selected={active}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectProduct(product)}
                  className={`flex w-full items-start justify-between gap-2 px-3 py-2 text-left text-[12px] transition ${
                    active ? "bg-surface-container-low" : "hover:bg-surface-container-low/70"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-on-surface">{product.title || "Unnamed product"}</span>
                    <span className="block truncate text-[10px] text-secondary">
                      SKU: {product.sku || "—"}{product.brand ? ` · ${product.brand}` : ""}
                    </span>
                  </span>
                  {alreadyAdded ? (
                    <span className="shrink-0 rounded bg-surface-container px-1.5 py-0.5 text-[10px] text-secondary">
                      Added
                    </span>
                  ) : null}
                </button>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}
