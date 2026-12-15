"use client";

import { useMemo, useState } from "react";
import { formatCompactRs } from "../../../app/inventory/utils";
import { formatRsTwo, toSummaryTrendBuckets } from "../utils";
import type { SaleSummaryResponse } from "../types";

type SalesOverviewProps = {
  summary: SaleSummaryResponse;
};

const CHART_WIDTH = 800;
const CHART_BOTTOM = 180;
const CHART_MAX_RENDERED_LABELS = 30;

/** Catmull-Rom to cubic Bezier conversion (tension 0.5). */
function catmullRomToBezierPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return "";
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? points[i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function niceMaxFor(values: number[]): number {
  const maxValue = Math.max(...values, 0);
  const magnitude = maxValue > 0 ? Math.pow(10, Math.floor(Math.log10(maxValue))) : 10;
  return maxValue > 0 ? Math.ceil(maxValue / magnitude) * magnitude : magnitude;
}

export function SalesOverview({ summary }: SalesOverviewProps) {
  const buckets = useMemo(() => toSummaryTrendBuckets(summary.trend, summary.endDate), [summary]);
  const hasData = useMemo(() => buckets.some((bucket) => bucket.totalSales > 0), [buckets]);

  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const geometry = useMemo(() => {
    const maxValue = niceMaxFor(buckets.map((bucket) => bucket.totalSales));
    const safeMax = maxValue > 0 ? maxValue : 1;
    const totalPoints = buckets.map((bucket, index) => ({
      x: 50 + (index * (CHART_WIDTH - 100)) / Math.max(buckets.length - 1, 1),
      y: CHART_BOTTOM - (bucket.totalSales / safeMax) * 160,
    }));
    const linePath = catmullRomToBezierPath(totalPoints);
    const areaPath =
      totalPoints.length >= 2
        ? `${linePath} L ${totalPoints[totalPoints.length - 1].x} ${CHART_BOTTOM} L ${totalPoints[0].x} ${CHART_BOTTOM} Z`
        : totalPoints.length === 1
          ? `M ${totalPoints[0].x} ${totalPoints[0].y} L ${totalPoints[0].x} ${CHART_BOTTOM} L ${totalPoints[0].x} ${CHART_BOTTOM} Z`
          : "";
    return {
      linePath,
      areaPath,
      niceMax: safeMax,
      totalPoints,
      gridValues: [1, 0.75, 0.5, 0.25, 0].map((ratio) => safeMax * ratio),
    };
  }, [buckets]);

  const resolvedActiveIndex = useMemo(() => {
    if (buckets.length === 0) return 0;
    if (activeIndex < 0 || activeIndex >= buckets.length) return buckets.length - 1;
    return activeIndex;
  }, [activeIndex, buckets.length]);

  const currentBucket = buckets[resolvedActiveIndex];
  const totalSalesSeries = buckets.reduce((sum, bucket) => sum + bucket.totalSales, 0);
  const labelStep = Math.max(1, Math.ceil(buckets.length / 8));

  const handleChartMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    if (buckets.length === 0) return;
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * CHART_WIDTH;
    let closest = 0;
    let minDist = Number.POSITIVE_INFINITY;
    geometry.totalPoints.forEach((point, index) => {
      const dist = Math.abs(point.x - x);
      if (dist < minDist) {
        minDist = dist;
        closest = index;
      }
    });
    setActiveIndex(closest);
  };

  const handleChartMouseLeave = () => {
    setActiveIndex(-1);
  };

  const handlePointSelect = (index: number) => {
    setActiveIndex(index);
  };

  if (!summary || !hasData) {
    return (
      <section className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
          <div>
            <div className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Sales Overview</div>
            <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
              {summary ? `${summary.startDate} to ${summary.endDate} · ${summary.timezone}` : "Daily Total Sales for the selected range"}
            </div>
          </div>
          {summary ? (
            <div className="text-right">
              <div className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">Total Sales</div>
              <div className="font-metric-display text-metric-display font-semibold tracking-tight text-on-surface">
                {formatRsTwo(totalSalesSeries)}
              </div>
            </div>
          ) : null}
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
          <div className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Sales Overview</div>
          <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
            {summary.startDate} to {summary.endDate} · {summary.timezone}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 bg-primary"></span>
            <span className="font-mono-data-sm text-mono-data-sm text-on-surface">Total Sales</span>
          </div>
          <div className="text-right">
            <div className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">Total Sales</div>
            <div className="font-metric-display text-metric-display font-semibold tracking-tight text-on-surface">
              {formatRsTwo(totalSalesSeries)}
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-60 w-full pt-2">
        {currentBucket ? (
          <div
            className="pointer-events-none absolute top-[10%] z-10 -translate-x-1/2 rounded-lg border border-border bg-inverse-surface px-3 py-2 text-left text-inverse-on-surface shadow-lg"
            style={{
              left: `${Math.min(88, Math.max(12, (geometry.totalPoints[resolvedActiveIndex]?.x ?? 50) / CHART_WIDTH * 100))}%`,
            }}
          >
            <div className="font-label-caps text-label-caps uppercase text-surface-variant">
              {currentBucket.label}
            </div>
            <div className="mt-0.5 font-mono-data text-mono-data font-semibold text-surface">
              {formatRsTwo(currentBucket.totalSales)}
            </div>
          </div>
        ) : null}

        <svg
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 800 200"
          style={{ touchAction: "none" }}
          onMouseMove={handleChartMouseMove}
          onMouseLeave={handleChartMouseLeave}
          onTouchStart={(event) => {
            if (buckets.length === 0 || geometry.totalPoints.length === 0) return;
            const touch = event.touches[0];
            if (!touch) return;
            const svg = event.currentTarget;
            const rect = svg.getBoundingClientRect();
            if (rect.width <= 0) return;
            const x = ((touch.clientX - rect.left) / rect.width) * CHART_WIDTH;
            let closest = 0;
            let minDist = Number.POSITIVE_INFINITY;
            geometry.totalPoints.forEach((point, index) => {
              const dist = Math.abs(point.x - x);
              if (dist < minDist) {
                minDist = dist;
                closest = index;
              }
            });
            setActiveIndex(closest);
          }}
          onTouchMove={(event) => {
            if (buckets.length === 0 || geometry.totalPoints.length === 0) return;
            const touch = event.touches[0];
            if (!touch) return;
            const svg = event.currentTarget;
            const rect = svg.getBoundingClientRect();
            if (rect.width <= 0) return;
            const x = ((touch.clientX - rect.left) / rect.width) * CHART_WIDTH;
            let closest = 0;
            let minDist = Number.POSITIVE_INFINITY;
            geometry.totalPoints.forEach((point, index) => {
              const dist = Math.abs(point.x - x);
              if (dist < minDist) {
                minDist = dist;
                closest = index;
              }
            });
            setActiveIndex(closest);
          }}
          onTouchEnd={() => setActiveIndex(-1)}
        >
          <defs>
            <linearGradient id="salesTotalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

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

          {geometry.areaPath ? (
            <path d={geometry.areaPath} fill="url(#salesTotalFill)" stroke="none" />
          ) : null}
          {geometry.linePath ? (
            <path d={geometry.linePath} fill="none" stroke="var(--color-primary)" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
          ) : null}

          {buckets.map((bucket, index) => {
            const isSampled = index % labelStep === 0 || index === buckets.length - 1;
            const isActive = index === resolvedActiveIndex;
            if (!isSampled && !isActive) return null;
            const point = geometry.totalPoints[index];
            if (!point) return null;
            return (
              <circle
                key={bucket.key}
                cx={point.x}
                cy={point.y}
                r={isActive ? 5 : 3}
                fill="var(--color-primary)"
                opacity={isActive || bucket.isCurrent ? 1 : 0.6}
                stroke={isActive ? "var(--color-card)" : "none"}
                strokeWidth={isActive ? 2 : 0}
                onMouseEnter={() => handlePointSelect(index)}
                onClick={() => handlePointSelect(index)}
              />
            );
          })}

          {currentBucket && geometry.totalPoints[resolvedActiveIndex] ? (
            <line
              opacity="0.35"
              stroke="var(--color-primary)"
              strokeDasharray="2 2"
              strokeWidth="1"
              x1={geometry.totalPoints[resolvedActiveIndex].x}
              x2={geometry.totalPoints[resolvedActiveIndex].x}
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
