import { formatNumber } from "../../../app/inventory/utils";
import { formatRsTwo } from "../utils";
import type { SaleSummaryTopProduct } from "../types";

type TopProductsPanelProps = {
  products: SaleSummaryTopProduct[];
};

export function TopProductsPanel({ products }: TopProductsPanelProps) {
  return (
    <section className="flex flex-col rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-panel">
      <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Top Products</span>
        </div>
        <span className="rounded-lg border border-outline-variant bg-surface-container px-2.5 py-1 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
          Top {products.length}
        </span>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 px-5 py-12 text-center">
          <span className="material-symbols-outlined text-[26px] text-primary">inventory_2</span>
          <p className="font-body-medium text-body-medium font-semibold text-on-surface">No top products in this range</p>
          <p className="font-body-dense text-body-dense text-on-surface-variant">
            The top five products by sales value will appear once sales are recorded.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border font-body-default text-body-default">
          {products.map((product, index) => (
            <div key={`${product.productId ?? "manual"}-${product.sku}-${product.name}-${index}`} className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-surface-container-low">
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono-data-sm text-mono-data-sm font-medium text-on-surface-variant">
                    #{index + 1}
                  </span>
                  <span className="min-w-0 truncate font-body-medium text-body-medium text-on-surface">
                    {product.name}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
                  <span className="font-medium text-on-surface">{product.sku}</span>
                  <span>-</span>
                  <span>{formatNumber(product.quantity)} Pieces (pcs)</span>
                </div>
              </div>
              <div className="shrink-0 font-mono-data text-mono-data font-medium text-on-surface">
                {formatRsTwo(product.salesValue)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
