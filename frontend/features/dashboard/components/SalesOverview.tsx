"use client";

import { useMemo } from "react";
import { formatCompactRs } from "../../../app/inventory/utils";
import { formatNullableMoney, formatRsTwo, toSummaryTrendBuckets } from "../utils";
import type { SaleSummaryResponse } from "../types";

type SalesOverviewProps = {
  summary: SaleSummaryResponse;
};

const CHART_WIDTH = 800;
const CHART_BOTTOM = 180;
const CHART_MAX_RENDERED_LABELS = 30;

function niceMaxFor(values: number[]): number {
  const maxValue = Math.max(...values, 0);
  const magnitude = maxValue > 0 ? Math.pow(10, Math.floor(Math.log10(maxValue))) : 10;
  return maxValue > 0 ? Math.ceil(maxValue / magnitude) * magnitude : magnitude;
}

function toPath(source: Array<{ x: number; y: number }>): string {
  return source.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
}

export function SalesOverview({ summary }: SalesOverviewProps) {
  const buckets = useMemo(() => toSummaryTrendBuckets(summary.trend, summary.endDate), [summary]);
  const hasData = useMemo(
    () => buckets.some((bucket) => bucket.totalSales > 0 || bucket.netSales > 0),
    [buckets]
  );

  const geometry = useMemo(() => {
    const maxValue = niceMaxFor(buckets.flatMap((bucket) => [bucket.totalSales, bucket.netSales]));
    const totalPoints = buckets.map((bucket, index) => ({
      x: 50 + (index * (CHART_WIDTH - 100)) / Math.max(buckets.length - 1, 1),
      y: CHART_BOTTOM - (bucket.totalSales / maxValue) * 160,
    }));
    const netPoints = buckets.map((bucket, index) => ({
      x: 50 + (index * (CHART_WIDTH - 100)) / Math.max(buckets.length - 1, 1),
      y: CHART_BOTTOM - (bucket.netSales / maxValue) * 160,
    }));
    return {
      totalPath: toPath(totalPoints),
      netPath: toPath(netPoints),
      niceMax: maxValue,
      totalPoints,
      netPoints,
      gridValues: [1, 0.75, 0.5, 0.25, 0].map((ratio) => maxValue * ratio),
    };
  }, [buckets]);

  const currentIndex = Math.max(0, buckets.length - 1);
  const currentBucket = buckets[currentIndex];
  const totalSalesSeries = buckets.reduce((sum, bucket) => sum + bucket.totalSales, 0);
  const netSalesSeries = buckets.reduce((sum, bucket) => sum + bucket.netSales, 0);
  const labelStep = Math.max(1, Math.ceil(buckets.length / 8));

  if (!summary || !hasData) {
    return (
      <section className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
          <div>
            <div className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Sales Trend</div>
            <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
              Daily sales and net sales for the selected range
            </div>
          </div>
        </div>
        <div className="flex min-h-[240px] items-center justify-center rounded-lg border border-outline-variant/60 bg-surface-container-low px-4 py-10">
          <div className="text-center">
            <div className="font-body-medium text-body-medium text-on-surface">No sales recorded in this period yet.</div>
            <div className="mt-1 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
              Sales trend will appear once orders are recorded.
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
        <div>
          <div className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Sales Trend</div>
          <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
            {summary.startDate} to {summary.endDate} · {summary.timezone} · {formatRsTwo(totalSalesSeries)} total sales
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-primary-container"></span>
            <span className="font-mono-data-sm text-mono-data-sm text-on-surface">Total Sales</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 border-t border-dashed border-outline-variant"></span>
            <span className="font-mono-data-sm text-mono-data-sm text-on-surface">Net Sales</span>
          </div>
        </div>
      </div>

      <div className="relative h-60 w-full pt-2">
        <div
          className="pointer-events-none absolute top-[10%] z-10 -translate-x-1/2 rounded-lg border border-border bg-inverse-surface px-3 py-2 text-left text-inverse-on-surface shadow-lg"
          style={{ left: `${Math.min(88, Math.max(12, (geometry.totalPoints[currentIndex].x / CHART_WIDTH) * 100))}%` }}
        >
          <div className="flex items-center justify-between gap-3 font-label-caps text-label-caps uppercase text-surface-variant">
            <span>{currentBucket?.label}</span>
            {currentBucket?.isCurrent ? <span className="text-primary-fixed">CURRENT</span> : null}
          </div>
          <div className="mt-0.5 font-mono-data text-mono-data font-semibold text-surface">
            Total Sales: {formatRsTwo(currentBucket?.totalSales ?? 0)}
          </div>
          <div className="mt-0.5 font-mono-data text-mono-data text-primary-fixed">
            Net Sales: {formatRsTwo(currentBucket?.netSales ?? 0)} · Orders: {currentBucket?.totalOrders ?? 0}
          </div>
          <div className="mt-0.5 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
            Cost: {formatNullableMoney(currentBucket?.totalCost)} · Profit: {formatNullableMoney(currentBucket?.totalProfit)}
          </div>
        </div>

        <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 200">
          <g stroke="var(--color-border)" strokeDasharray="2 2" strokeWidth="1">
            {geometry.gridValues.map((value) => (
              <line
                key={value}
                x1="45"
                x2="790"
                y1={180 - (value / geometry.niceMax) * 160}
                y2={180 - (value / geometry.niceMax) * 160}
                opacity={value === geometry.gridValues[geometry.gridValues.length - 1] ? 1 : 0.9}
              />
            ))}
          </g>
          <g className="text-[10px]" fill="var(--color-secondary)" textAnchor="end" dominantBaseline="middle">
            {geometry.gridValues.map((value) => (
              <text key={value} x="40" y={180 - (value / geometry.niceMax) * 160}>
                {formatCompactRs(value).replace("Rs. ", "")}
              </text>
            ))}
          </g>

          <path
            d={geometry.netPath}
            fill="none"
            stroke="var(--color-input-border)"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
          <path d={geometry.totalPath} fill="none" stroke="var(--color-primary)" strokeWidth="1.75" />

          {buckets.map((bucket, index) => {
            const isSampled = index % labelStep === 0 || index === buckets.length - 1;
            if (!isSampled) return null;
            return (
              <circle
                key={bucket.key}
                cx={geometry.totalPoints[index].x}
                cy={geometry.totalPoints[index].y}
                fill="var(--color-primary)"
                opacity={bucket.isCurrent ? 1 : 0.6}
                r={bucket.isCurrent ? 5 : 3}
                stroke={bucket.isCurrent ? "var(--color-card)" : "none"}
                strokeWidth={bucket.isCurrent ? 2 : 0}
              />
            );
          })}

          {currentBucket ? (
            <line
              opacity="0.4"
              stroke="var(--color-primary)"
              strokeDasharray="2 2"
              strokeWidth="1"
              x1={geometry.totalPoints[currentIndex].x}
              x2={geometry.totalPoints[currentIndex].x}
              y1="20"
              y2="180"
            />
          ) : null}
        </svg>
      </div>

      <div className="border-t border-outline-variant pt-3 font-mono-data-sm text-mono-data-sm text-on-surface-variant">
        {buckets.length > CHART_MAX_RENDERED_LABELS ? (
          <div className="flex flex-wrap items-center justify-end gap-4">
            <span>
              Total sales: <span className="font-medium text-on-surface">{formatRsTwo(totalSalesSeries)}</span>
            </span>
            <span>
              Net sales: <span className="font-medium text-on-surface">{formatRsTwo(netSalesSeries)}</span>
            </span>
            <span>
              Orders: <span className="font-medium text-on-surface">{buckets.reduce((sum, bucket) => sum + bucket.totalOrders, 0)}</span>
            </span>
          </div>
        ) : (
          <div className="grid text-center leading-relaxed" style={{ gridTemplateColumns: `repeat(${buckets.length}, minmax(0, 1fr))` }}>
            {buckets.map((bucket) => (
              <span key={bucket.key} className={bucket.isCurrent ? "font-semibold text-primary" : ""}>
                {bucket.shortLabel} ({formatCompactRs(bucket.totalSales).replace("Rs. ", "")})
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
