"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { fetchAlerts } from "../services/alert.service";
import type { AlertItem } from "../types";

export type AlertsContextValue = {
  alerts: AlertItem[];
  total: number;
  hasMore: boolean;
  generatedAt: string | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
};

export const AlertsContext = createContext<AlertsContextValue | undefined>(undefined);

/**
 * One shared read for the AppShell badge and the notifications page. Sitting in
 * the root layout keeps a single context instance for every consumer. The
 * backend recomputes alerts on every request, so there is no local read state
 * to synchronize here.
 */
export function AlertsProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const shouldFetch = !authLoading && Boolean(user);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refresh = useCallback(() => {
    setLoading(true);
    setReloadToken((token) => token + 1);
  }, []);

  useEffect(() => {
    if (!shouldFetch) return;

    let active = true;

    async function load() {
      try {
        const result = await fetchAlerts();
        if (!active) return;

        setAlerts(result.alerts);
        setTotal(result.total);
        setHasMore(result.hasMore);
        setGeneratedAt(result.generatedAt || null);
        setError(null);
      } catch (loadError) {
        if (!active) return;

        setAlerts([]);
        setTotal(0);
        setHasMore(false);
        setGeneratedAt(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load alerts. Please try again."
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [shouldFetch, reloadToken]);

  const value = useMemo<AlertsContextValue>(
    () => ({
      alerts: shouldFetch ? alerts : [],
      total: shouldFetch ? total : 0,
      hasMore: shouldFetch ? hasMore : false,
      generatedAt: shouldFetch ? generatedAt : null,
      loading: authLoading || (shouldFetch && loading),
      error: shouldFetch ? error : null,
      refresh,
    }),
    [
      alerts,
      total,
      hasMore,
      generatedAt,
      loading,
      error,
      refresh,
      shouldFetch,
      authLoading,
    ]
  );

  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>;
}
