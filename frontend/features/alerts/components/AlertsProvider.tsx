"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { fetchAlerts, subscribeAlertsStream } from "../services/alert.service";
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

const ALERT_REFRESH_DEBOUNCE_MS = 250;

type StreamState = {
  instanceId: string | null;
  lastSeenVersion: number;
  lastAppliedVersion: number;
};

function emptyStreamState(): StreamState {
  return { instanceId: null, lastSeenVersion: 0, lastAppliedVersion: 0 };
}

function instanceFromEventId(eventId: string | null): string | null {
  if (!eventId) return null;
  const separator = eventId.lastIndexOf(":");
  return separator > 0 ? eventId.slice(0, separator) : null;
}

/**
 * One shared read for the AppShell badge and the notifications page. Sitting in
 * the root layout keeps a single context instance for every consumer. SSE
 * signals are metadata-only invalidations; this provider reuses the existing
 * authoritative GET request for all alert content.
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
  const inFlightRef = useRef(false);
  const pendingRefreshRef = useRef(false);
  const hasLoadedRef = useRef(false);
  const loadRef = useRef<((options?: { showLoading?: boolean }) => void) | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const streamStateRef = useRef<StreamState>(emptyStreamState());

  const clearDebounce = useCallback(() => {
    if (debounceTimerRef.current === null) return;
    clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = null;
  }, []);

  const requestBackgroundLoad = useCallback(() => {
    if (!shouldFetch) return;
    clearDebounce();
    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      loadRef.current?.();
    }, ALERT_REFRESH_DEBOUNCE_MS);
  }, [clearDebounce, shouldFetch]);

  const refresh = useCallback(() => {
    if (!shouldFetch) return;

    if (inFlightRef.current) {
      pendingRefreshRef.current = true;
      return;
    }

    setLoading(true);
    setReloadToken((token) => token + 1);
  }, [shouldFetch]);

  useEffect(() => {
    if (!shouldFetch) {
      hasLoadedRef.current = false;
      pendingRefreshRef.current = false;
      streamStateRef.current = emptyStreamState();
      clearDebounce();
      return;
    }

    let active = true;

    async function load({ showLoading = false }: { showLoading?: boolean } = {}) {
      if (!active) return;

      // An invalidation arriving during an active fetch must cause exactly one
      // follow-up read after the current one settles.
      if (inFlightRef.current) {
        pendingRefreshRef.current = true;
        return;
      }

      inFlightRef.current = true;

      // A new authenticated session must never display the previous tenant's
      // alerts while its first request is in flight.
      if (showLoading && !hasLoadedRef.current) {
        setAlerts([]);
        setTotal(0);
        setHasMore(false);
        setGeneratedAt(null);
        setError(null);
      }

      try {
        const result = await fetchAlerts();
        if (!active) return;

        setAlerts(result.alerts);
        setTotal(result.total);
        setHasMore(result.hasMore);
        setGeneratedAt(result.generatedAt || null);
        setError(null);
        hasLoadedRef.current = true;

        const state = streamStateRef.current;
        state.lastAppliedVersion = Math.max(state.lastAppliedVersion, state.lastSeenVersion);
      } catch (loadError) {
        if (!active) return;

        // Keep the last successful snapshot visible on refresh/stream failures.
        // Initial failures still surface the error because no snapshot exists.
        if (!hasLoadedRef.current) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load alerts. Please try again."
          );
        }
      } finally {
        inFlightRef.current = false;
        if (!active) return;

        if (pendingRefreshRef.current) {
          pendingRefreshRef.current = false;
          setLoading(true);
          setReloadToken((token) => token + 1);
          return;
        }

        if (showLoading) setLoading(false);
      }
    }

    loadRef.current = load;

    // Defer the first read by a tick so StrictMode's mount/unmount/mount cycle
    // cannot create two overlapping requests or two stream subscriptions.
    const initialTimer = window.setTimeout(() => {
      void load({ showLoading: true });
    }, 0);

    return () => {
      active = false;
      if (loadRef.current === load) loadRef.current = null;
      window.clearTimeout(initialTimer);
    };
  }, [shouldFetch, reloadToken, clearDebounce]);

  useEffect(() => {
    if (!shouldFetch || !user?.id) return;

    streamStateRef.current = emptyStreamState();

    const subscription = subscribeAlertsStream({
      onHello: (event) => {
        const state = streamStateRef.current;
        const firstHello = state.instanceId === null;
        const instanceChanged = !firstHello && state.instanceId !== event.instanceId;
        const versionChanged = event.version > state.lastAppliedVersion;

        if (instanceChanged) state.lastAppliedVersion = 0;
        state.instanceId = event.instanceId;
        state.lastSeenVersion = Math.max(state.lastSeenVersion, event.version);

        // The initial load already covers the first hello. Reconnects and
        // backend restarts must resync immediately.
        if (!firstHello && (instanceChanged || versionChanged)) {
          requestBackgroundLoad();
        }
      },
      onChanged: (event) => {
        const state = streamStateRef.current;
        const eventInstance = instanceFromEventId(event.eventId);

        if (eventInstance && state.instanceId && eventInstance !== state.instanceId) {
          state.instanceId = eventInstance;
          state.lastSeenVersion = event.version;
          state.lastAppliedVersion = 0;
          requestBackgroundLoad();
          return;
        }

        if (event.version <= state.lastSeenVersion) return;
        state.lastSeenVersion = event.version;
        requestBackgroundLoad();
      },
    });

    return () => {
      subscription.close();
      clearDebounce();
    };
  }, [shouldFetch, user?.id, user?.businessId, requestBackgroundLoad, clearDebounce]);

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
