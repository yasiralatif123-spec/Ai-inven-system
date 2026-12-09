import { apiFetch } from "../../../app/lib/api";
import type {
  AlertItem,
  AlertsChangedEvent,
  AlertsResponse,
  AlertsStreamCallbacks,
  AlertsStreamHello,
  AlertsStreamSubscription,
} from "../types";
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

const ALERTS_STREAM_PATH = "/api/alerts/stream";
const RECONNECT_BASE_MS = 1_000;
const RECONNECT_MAX_MS = 15_000;

function integerOr(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

type ParsedFrame = {
  eventName: string;
  data: Record<string, unknown> | null;
  id: string | null;
};

function parseFrame(frame: string, previousId: string | null): ParsedFrame {
  let eventName = "message";
  let id = previousId;
  const dataLines: string[] = [];

  for (const line of frame.split("\n")) {
    if (!line || line.startsWith(":")) continue;
    const separator = line.indexOf(":");
    const field = separator === -1 ? line : line.slice(0, separator);
    let value = separator === -1 ? "" : line.slice(separator + 1);
    if (value.startsWith(" ")) value = value.slice(1);

    if (field === "event") eventName = value;
    else if (field === "id") id = value;
    else if (field === "data") dataLines.push(value);
  }

  if (dataLines.length === 0) return { eventName, data: null, id };
  try {
    const parsed: unknown = JSON.parse(dataLines.join("\n"));
    return {
      eventName,
      data:
        parsed && typeof parsed === "object" && !Array.isArray(parsed)
          ? (parsed as Record<string, unknown>)
          : null,
      id,
    };
  } catch {
    return { eventName, data: null, id };
  }
}

/**
 * SSE subscription built on apiFetch so cookies and the existing 401 refresh
 * flow are preserved. The response body is intentionally left unconsumed by
 * apiFetch; this function owns the ReadableStream reader.
 *
 * Only invalidation metadata crosses this channel. Callers must reuse
 * `fetchAlerts()` to load authoritative alert content.
 */
export function subscribeAlertsStream(
  callbacks: AlertsStreamCallbacks = {}
): AlertsStreamSubscription {
  const controller = new AbortController();
  let closed = false;
  let closeNotified = false;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let lastEventId: string | null = null;
  let attempt = 0;

  function clearReconnect() {
    if (reconnectTimer === null) return;
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }

  function notifyClose() {
    if (closeNotified) return;
    closeNotified = true;
    callbacks.onClose?.();
  }

  function scheduleReconnect() {
    if (closed || controller.signal.aborted) return;
    const base = Math.min(RECONNECT_MAX_MS, RECONNECT_BASE_MS * 2 ** attempt);
    attempt += 1;
    const delay = base + Math.floor(Math.random() * 500);
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      void connect();
    }, delay);
  }

  function processFrame(frame: string) {
    const parsed = parseFrame(frame, lastEventId);
    if (parsed.id !== null) lastEventId = parsed.id;
    if (!parsed.data) return;

    if (parsed.eventName === "hello") {
      const event: AlertsStreamHello = {
        kind: "hello",
        instanceId:
          typeof parsed.data.instanceId === "string" ? parsed.data.instanceId : "",
        version: integerOr(parsed.data.version),
        eventId: parsed.id,
      };
      callbacks.onHello?.(event);
      return;
    }

    if (parsed.eventName === "alerts-changed") {
      const event: AlertsChangedEvent = {
        kind: "alerts-changed",
        version: integerOr(parsed.data.version),
        reason: typeof parsed.data.reason === "string" ? parsed.data.reason : "mutation",
        timestamp:
          typeof parsed.data.timestamp === "string" ? parsed.data.timestamp : "",
        eventId: parsed.id,
      };
      callbacks.onChanged?.(event);
    }
  }

  async function connect() {
    if (closed || controller.signal.aborted) return;
    let shouldReconnect = true;

    try {
      const headers: Record<string, string> = { Accept: "text/event-stream" };
      if (lastEventId) headers["Last-Event-ID"] = lastEventId;

      const response = await apiFetch(ALERTS_STREAM_PATH, {
        headers,
        signal: controller.signal,
        cache: "no-store",
      });

      // apiFetch has already attempted the refresh flow for this 401. Stop here
      // so the existing session-expiry redirect stays in control.
      if (response.status === 401) {
        shouldReconnect = false;
        throw new Error("Session expired");
      }
      if (!response.ok) {
        throw new Error(`Alerts stream failed (${response.status})`);
      }
      if (!response.body) {
        throw new Error("Streaming responses are not supported");
      }

      attempt = 0;
      callbacks.onOpen?.();

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (!closed && !controller.signal.aborted) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
        let boundary = buffer.indexOf("\n\n");
        while (boundary >= 0) {
          const frame = buffer.slice(0, boundary);
          buffer = buffer.slice(boundary + 2);
          processFrame(frame);
          boundary = buffer.indexOf("\n\n");
        }
      }
    } catch (error) {
      if (closed || controller.signal.aborted) return;
      callbacks.onError?.(error instanceof Error ? error : new Error(String(error)));
    } finally {
      if (!closed && !controller.signal.aborted && shouldReconnect) {
        scheduleReconnect();
      } else {
        notifyClose();
      }
    }
  }

  void connect();

  return {
    close() {
      if (closed) return;
      closed = true;
      clearReconnect();
      controller.abort();
      notifyClose();
    },
  };
}
