"use client";

import { useState } from "react";
import { validateCustomRange } from "../utils";
import type { SaleSummaryRange } from "../types";

const RANGE_OPTIONS: Array<{ key: SaleSummaryRange; label: string }> = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "last7", label: "Last 7 Days" },
  { key: "thisMonth", label: "This Month" },
  { key: "custom", label: "Custom" },
];

type SalesSummaryFiltersProps = {
  range: SaleSummaryRange;
  timezone: string | null;
  customStartDate: string;
  customEndDate: string;
  onRangeChange: (range: SaleSummaryRange) => void;
  onCustomDatesChange: (startDate: string, endDate: string) => void;
  onApplyCustomDates: (startDate: string, endDate: string) => void;
};

export function SalesSummaryFilters({
  range,
  timezone,
  customStartDate,
  customEndDate,
  onRangeChange,
  onCustomDatesChange,
  onApplyCustomDates,
}: SalesSummaryFiltersProps) {
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleRangeSelect = (next: SaleSummaryRange) => {
    setValidationError(null);
    onRangeChange(next);
  };

  const handleStartDateChange = (value: string) => {
    setValidationError(null);
    onCustomDatesChange(value, customEndDate);
  };

  const handleEndDateChange = (value: string) => {
    setValidationError(null);
    onCustomDatesChange(customStartDate, value);
  };

  const handleApply = () => {
    const result = validateCustomRange(customStartDate, customEndDate);
    if (!result.valid) {
      setValidationError(result.error ?? "Invalid date range.");
      return;
    }
    setValidationError(null);
    onApplyCustomDates(customStartDate, customEndDate);
  };

  const canApply = customStartDate !== "" && customEndDate !== "";

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
        <div>
          <div className="font-headline-sm text-headline-sm tracking-tight text-on-surface">Sales Summary</div>
          <div className="mt-0.5 font-body-dense text-body-dense text-on-surface-variant">
            Business timezone: {timezone ?? "Asia/Karachi"}
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-outline-variant bg-surface-container p-1">
          {RANGE_OPTIONS.map((option) => {
            const active = range === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => handleRangeSelect(option.key)}
                className={`rounded-md px-3 py-1.5 font-mono-data-sm text-mono-data-sm transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? "border border-outline-variant bg-surface-container-lowest font-medium text-primary shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-lowest/70 hover:text-on-surface"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {range === "custom" ? (
        <div className="flex flex-wrap items-end gap-3 pt-1">
          <label className="flex flex-col gap-1.5">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              Start date
            </span>
            <input
              type="date"
              value={customStartDate}
              onChange={(event) => handleStartDateChange(event.target.value)}
              className="h-9 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-body-medium text-body-medium text-on-surface transition duration-200 hover:border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              End date
            </span>
            <input
              type="date"
              value={customEndDate}
              onChange={(event) => handleEndDateChange(event.target.value)}
              className="h-9 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-body-medium text-body-medium text-on-surface transition duration-200 hover:border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
          <button
            type="button"
            disabled={!canApply}
            onClick={handleApply}
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 font-body-medium text-body-medium text-on-primary transition duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Apply
          </button>
        </div>
      ) : null}

      {validationError ? (
        <div className="font-body-medium text-body-medium text-error" role="alert">
          {validationError}
        </div>
      ) : null}
    </section>
  );
}
