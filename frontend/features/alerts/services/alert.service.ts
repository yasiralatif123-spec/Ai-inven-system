import { apiFetch } from "../../../app/lib/api";
import type { AlertItem, AlertsResponse } from "../types";
import { toAlert } from "../utils";

type JsonObject = Record<string, unknown>;

const ALERT_LIMIT = 200;

async function readJson(response: Response): Promise<JsonObject> {
  const data = await response.json().catch(() => ({}));
  return data && typeof data === "object" && !Array.isArray(data)
    ? (data as JsonObject)
    : {};
}

function assertOk(response: Response, data: JsonObject, fallback: string) {
  if (!response.ok) {
    throw new Error(typeof data.message === "string" ? data.message : fallback);
  }
}

function numberOr(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

/**
 * Read-only Phase 6C request. `total` is the authoritative badge count and is
 * returned before the backend applies its 200-item response limit.
 */
export async function fetchAlerts(): Promise<AlertsResponse> {
  const response = await apiFetch(`/api/alerts?limit=${ALERT_LIMIT}`);
  const data = await readJson(response);
  assertOk(response, data, "Failed to load alerts");

  const alerts = Array.isArray(data.alerts)
    ? data.alerts.map(toAlert).filter((alert): alert is AlertItem => Boolean(alert))
    : [];

  return {
    alerts,
    total: numberOr(data.total, alerts.length),
    hasMore: data.hasMore === true,
    generatedAt: typeof data.generatedAt === "string" ? data.generatedAt : "",
  };
}
