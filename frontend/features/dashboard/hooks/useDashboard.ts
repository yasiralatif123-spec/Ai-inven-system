"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchDashboardSnapshot, fetchSaleOrderSummary } from "../services/dashboard.service";
import type { DashboardSnapshot, SaleSummaryRange, SaleSummaryResponse } from "../types";

export function useDashboard() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [summary, setSummary] = useState<SaleSummaryResponse | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [summaryRange, setSummaryRange] = useState<SaleSummaryRange>("today");
  const [summaryCustomStartDate, setSummaryCustomStartDate] = useState("");
  const [summaryCustomEndDate, setSummaryCustomEndDate] = useState("");
  const [appliedCustomStartDate, setAppliedCustomStartDate] = useState("");
  const [appliedCustomEndDate, setAppliedCustomEndDate] = useState("");
  const summaryRequestIdRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchDashboardSnapshot();
        if (!cancelled) setSnapshot(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load dashboard data. Please try again."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    // Custom ranges only fetch once valid start/end dates have been applied.
    // Selecting "Custom" without dates must never trigger a summary request.
    if (summaryRange === "custom" && (!appliedCustomStartDate || !appliedCustomEndDate)) {
      return;
    }

    let cancelled = false;
    const requestId = summaryRequestIdRef.current + 1;
    summaryRequestIdRef.current = requestId;

    async function loadSummary() {
      setSummaryLoading(true);
      setSummaryError(null);
      try {
        const data = await fetchSaleOrderSummary(
          summaryRange,
          summaryRange === "custom" ? (appliedCustomStartDate || undefined) : undefined,
          summaryRange === "custom" ? (appliedCustomEndDate || undefined) : undefined
        );
        if (cancelled || requestId !== summaryRequestIdRef.current) return;
        setSummary(data);
      } catch (loadError) {
        if (cancelled || requestId !== summaryRequestIdRef.current) return;
        setSummaryError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load sales summary. Please try again."
        );
      } finally {
        if (cancelled || requestId !== summaryRequestIdRef.current) return;
        setSummaryLoading(false);
      }
    }

    loadSummary();
    return () => {
      cancelled = true;
    };
  }, [summaryRange, appliedCustomStartDate, appliedCustomEndDate, reloadKey]);

  const lastDateRef = useRef("");
  useEffect(() => {
    // Keep chart date buckets current when the dashboard stays open past midnight.
    lastDateRef.current = new Date().toDateString();
    const timer = window.setInterval(() => {
      const today = new Date().toDateString();
      if (today === lastDateRef.current) return;
      lastDateRef.current = today;
      reload();
    }, 60_000);

    return () => window.clearInterval(timer);
  }, [reload]);

  const handleRangeChange = useCallback((range: SaleSummaryRange) => {
    setSummaryRange(range);
    if (range === "custom") {
      // Opening Custom clears the applied custom dates so no stale summary is shown.
      setSummaryCustomStartDate("");
      setSummaryCustomEndDate("");
      setAppliedCustomStartDate("");
      setAppliedCustomEndDate("");
      setSummary(null);
      setSummaryError(null);
    } else {
      setAppliedCustomStartDate("");
      setAppliedCustomEndDate("");
    }
  }, []);

  const handleCustomDatesChange = useCallback((startDate: string, endDate: string) => {
    // Editing dates is local until the user clicks Apply.
    setSummaryCustomStartDate(startDate);
    setSummaryCustomEndDate(endDate);
  }, []);

  const handleApplyCustomDates = useCallback((startDate: string, endDate: string) => {
    setSummaryCustomStartDate(startDate);
    setSummaryCustomEndDate(endDate);
    setAppliedCustomStartDate(startDate);
    setAppliedCustomEndDate(endDate);
  }, []);

  return {
    snapshot,
    loading,
    error,
    reload,
    summary,
    summaryLoading,
    summaryError,
    summaryRange,
    summaryCustomStartDate,
    summaryCustomEndDate,
    handleRangeChange,
    handleCustomDatesChange,
    handleApplyCustomDates,
  };
}
