const crypto = require("crypto");
const RefreshSession = require("../models/RefreshSession");
const User = require("../models/User");
const { verifyAccessToken } = require("./token.service");

// Single-process in-memory hub. Multi-process deployments require shared
// coordination (for example Redis pub/sub and a distributed lock); this module
// intentionally has no external infrastructure dependency.

const LEGACY_KEY = "legacy";
const PUBLISHED = Symbol.for("alerts.invalidation.published");
const INSTANCE_ID = crypto.randomBytes(12).toString("hex");
const HEARTBEAT_MS = 15_000;
const REVALIDATE_MS = 60_000;
const REVOKED_SID_TTL_MS = 5 * 60_000;
const MAX_BACKOFF_MS = 15_000;

const tenantVersions = new Map();
const tenantStreams = new Map();
const streamsBySid = new Map();
const streamsByUser = new Map();
const userLocks = new Map();
const revokedSids = new Map();
const legacyStreams = new Set();

let heartbeatTimer = null;
let revalidationTimer = null;
let dayTimer = null;
let started = false;
let lastUtcDay = null;

function isEnabled(value) {
  return String(value ?? "").toLowerCase() === "true";
}

function normalizeReason(reason) {
  const value = typeof reason === "string" ? reason.trim() : "mutation";
  return /^[a-z][a-z-]{0,63}$/.test(value) ? value : "mutation";
}

function tenantKeyForRequest(req) {
  // Identity is taken only from authenticated server-side context. Query
  // parameters, client headers, and event payloads are never consulted.
  if (!isEnabled(process.env.AUTH_ENFORCEMENT)) return LEGACY_KEY;

  const businessId = req?.auth?.businessId;
  if (!businessId) return null;

  const normalized = String(businessId).toLowerCase();
  if (!normalized || normalized === "null" || normalized === "undefined") return null;
  return `tenant:${String(businessId)}`;
}

function ensureVersion(key) {
  if (!tenantVersions.has(key)) tenantVersions.set(key, 0);
  return tenantVersions.get(key);
}

function getVersion(key) {
  return tenantVersions.get(key) || 0;
}

function getAccessTokenFromRequest(req) {
  const cookieName = process.env.ACCESS_COOKIE_NAME || "accessToken";
  if (req.cookies?.[cookieName]) return req.cookies[cookieName];

  const authorization = req.headers?.authorization;
  if (typeof authorization === "string" && authorization.startsWith("Bearer ")) {
    return authorization.slice(7).trim();
  }
  return null;
}

function accessTokenExpiresAtMs(req) {
  const token = getAccessTokenFromRequest(req);
  if (!token) return null;
  try {
    const payload = verifyAccessToken(token);
    return typeof payload.exp === "number" ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

function isSidRevoked(sid) {
  if (!sid) return false;
  const entry = revokedSids.get(sid);
  if (!entry) return false;
  if (entry.expiresAt <= Date.now()) {
    revokedSids.delete(sid);
    return false;
  }
  return true;
}

function markSidRevoked(sid) {
  if (!sid) return;
  revokedSids.set(sid, { expiresAt: Date.now() + REVOKED_SID_TTL_MS });
}

async function validateStreamContext({ sid, userId, tokenVersion }) {
  const now = new Date();
  const session = await RefreshSession.findOne({
    sid,
    revokedAt: null,
    expiresAt: { $gt: now },
  }).lean();
  if (!session || String(session.userId) !== String(userId)) return false;

  const user = await User.findById(userId).lean();
  if (!user || user.isActive === false) return false;
  if ((user.tokenVersion || 0) !== (tokenVersion || 0)) return false;
  return true;
}

function withUserLock(userId, fn) {
  if (!userId) return fn();

  const previous = userLocks.get(userId) || Promise.resolve();
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const chained = previous.then(() => gate);
  userLocks.set(userId, chained);

  return previous.then(async () => {
    try {
      return await fn();
    } finally {
      release();
      if (userLocks.get(userId) === chained) userLocks.delete(userId);
    }
  });
}

function addToRegistry(stream) {
  if (stream.key === LEGACY_KEY) {
    legacyStreams.add(stream);
  } else {
    if (!tenantStreams.has(stream.key)) tenantStreams.set(stream.key, new Set());
    tenantStreams.get(stream.key).add(stream);
  }

  if (stream.sid) {
    if (!streamsBySid.has(stream.sid)) streamsBySid.set(stream.sid, new Set());
    streamsBySid.get(stream.sid).add(stream);
  }

  if (stream.userId) {
    if (!streamsByUser.has(stream.userId)) streamsByUser.set(stream.userId, new Set());
    streamsByUser.get(stream.userId).add(stream);
  }
}

function cleanupStream(stream) {
  if (!stream || stream.cleaned) return;
  stream.cleaned = true;
  stream.closed = true;

  if (stream.timer) {
    clearTimeout(stream.timer);
    stream.timer = null;
  }

  if (stream.key === LEGACY_KEY) {
    legacyStreams.delete(stream);
  } else {
    const tenantSet = tenantStreams.get(stream.key);
    tenantSet?.delete(stream);
    if (tenantSet && tenantSet.size === 0) tenantStreams.delete(stream.key);
  }

  if (stream.sid) {
    const sidSet = streamsBySid.get(stream.sid);
    sidSet?.delete(stream);
    if (sidSet && sidSet.size === 0) streamsBySid.delete(stream.sid);
  }

  if (stream.userId) {
    const userSet = streamsByUser.get(stream.userId);
    userSet?.delete(stream);
    if (userSet && userSet.size === 0) streamsByUser.delete(stream.userId);
  }

  const res = stream.res;
  if (typeof res?.removeListener === "function") {
    if (stream.onClose) res.removeListener("close", stream.onClose);
    if (stream.onError) res.removeListener("error", stream.onError);
  }
}

function closeStream(stream) {
  if (!stream || stream.cleaned) return;
  cleanupStream(stream);
  try {
    stream.res?.end?.();
  } catch {
    // The response may already be gone; cleanup above is authoritative.
  }
}

function writeRaw(stream, frame) {
  if (!stream || stream.cleaned || stream.closed) return false;

  if (stream.expiresAtMs !== Infinity && Date.now() >= stream.expiresAtMs) {
    closeStream(stream);
    return false;
  }
  if (isSidRevoked(stream.sid)) {
    closeStream(stream);
    return false;
  }

  try {
    stream.res.write(frame);
    return true;
  } catch {
    cleanupStream(stream);
    return false;
  }
}

function writeEvent(stream, event, data, id) {
  let frame = "";
  if (id) frame += `id: ${id}\n`;
  frame += `event: ${event}\n`;
  frame += `data: ${JSON.stringify(data)}\n\n`;
  return writeRaw(stream, frame);
}

function incrementAndBroadcast(key, reason) {
  const version = ensureVersion(key) + 1;
  tenantVersions.set(key, version);

  const payload = {
    version,
    reason: normalizeReason(reason),
    timestamp: new Date().toISOString(),
  };
  const id = `${INSTANCE_ID}:${version}`;

  const targets = key === LEGACY_KEY ? legacyStreams : tenantStreams.get(key);
  for (const stream of Array.from(targets || [])) {
    writeEvent(stream, "alerts-changed", payload, id);
  }
  return version;
}

function publishAlertsChanged(req, reason) {
  if (req && req[PUBLISHED]) return false;

  const key = tenantKeyForRequest(req);
  if (!key) return false;

  if (req) {
    Object.defineProperty(req, PUBLISHED, { value: true, configurable: true });
  }

  try {
    incrementAndBroadcast(key, reason);
    return true;
  } catch (error) {
    console.error("Failed to publish alerts invalidation:", error?.message || error);
    return false;
  }
}

function scheduleExpiry(stream) {
  if (!stream.expiresAtMs || stream.expiresAtMs === Infinity) return;
  const delay = Math.max(0, stream.expiresAtMs - Date.now() + 1_000);
  stream.timer = setTimeout(() => {
    if (stream.cleaned) return;
    closeStream(stream);
  }, delay);
  stream.timer.unref?.();
}

function openStream({ req, res, key, sid, userId, tokenVersion, expiresAtMs }) {
  const stream = {
    res,
    key,
    sid: sid || null,
    userId: userId || null,
    tokenVersion: tokenVersion || 0,
    expiresAtMs: expiresAtMs ?? Infinity,
    cleaned: false,
    closed: false,
    timer: null,
    onClose: null,
    onError: null,
  };

  res.status(200);
  res.set({
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  });
  res.socket?.setNoDelay?.(true);
  res.flushHeaders?.();

  addToRegistry(stream);

  stream.onClose = () => cleanupStream(stream);
  stream.onError = () => cleanupStream(stream);
  res.once("close", stream.onClose);
  res.once("error", stream.onError);
  req.once?.("aborted", stream.onClose);

  scheduleExpiry(stream);

  const version = ensureVersion(key);
  writeRaw(stream, "retry: 5000\n\n");
  writeEvent(stream, "hello", { instanceId: INSTANCE_ID, version }, `${INSTANCE_ID}:${version}`);
  return stream;
}

async function subscribeAlertsStream({ req, res }) {
  const key = tenantKeyForRequest(req);
  if (!key) {
    return res.status(401).json({ message: "Authentication required" });
  }

  if (key === LEGACY_KEY) {
    openStream({ req, res, key });
    return;
  }

  const sid = req.auth?.sid;
  const userId = req.auth?.id;
  const tokenVersion = req.auth?.tokenVersion || 0;
  if (!sid || !userId) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const expiresAtMs = accessTokenExpiresAtMs(req);
  if (isSidRevoked(sid) || (expiresAtMs !== null && expiresAtMs <= Date.now())) {
    return res.status(401).json({ message: "Invalid or expired session" });
  }

  return withUserLock(userId, async () => {
    if (isSidRevoked(sid)) {
      return res.status(401).json({ message: "Invalid or expired session" });
    }

    const valid = await validateStreamContext({ sid, userId, tokenVersion });
    if (!valid) {
      markSidRevoked(sid);
      return res.status(401).json({ message: "Invalid or expired session" });
    }

    return openStream({
      req,
      res,
      key,
      sid,
      userId,
      tokenVersion,
      expiresAtMs: expiresAtMs ?? Infinity,
    });
  });
}

async function closeSessionStreams(sid, reason = "session-revoked") {
  if (!sid) return;
  markSidRevoked(sid);

  const streams = Array.from(streamsBySid.get(sid) || []);
  const userId = streams.find((stream) => stream.userId)?.userId || null;
  await withUserLock(userId, () => {
    for (const stream of streams) closeStream(stream, reason);
  });
}

async function closeSessionsForUser(userId, reason = "sessions-revoked") {
  if (!userId) return;

  const userKey = String(userId);
  await withUserLock(userKey, () => {
    const streams = Array.from(streamsByUser.get(userKey) || []);
    for (const stream of streams) {
      if (stream.sid) markSidRevoked(stream.sid);
      closeStream(stream, reason);
    }
  });
}

async function revalidateStreams() {
  const now = Date.now();

  for (const [sid, streamSet] of Array.from(streamsBySid.entries())) {
    const streams = Array.from(streamSet).filter(
      (stream) => !stream.cleaned && !isSidRevoked(sid) && now < stream.expiresAtMs
    );
    if (streams.length === 0) continue;

    try {
      const session = await RefreshSession.findOne({
        sid,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      }).lean();
      if (!session) {
        await closeSessionStreams(sid, "session-revoked");
        continue;
      }
      for (const stream of streams) {
        if (String(session.userId) !== String(stream.userId)) {
          closeStream(stream);
        }
      }
    } catch (error) {
      console.error("Alert stream session revalidation failed:", error?.message || error);
    }
  }

  for (const [userId, streamSet] of Array.from(streamsByUser.entries())) {
    const streams = Array.from(streamSet).filter((stream) => !stream.cleaned);
    if (streams.length === 0) continue;

    try {
      const user = await User.findById(userId).lean();
      if (!user || user.isActive === false) {
        await closeSessionsForUser(userId, "user-inactive");
        continue;
      }
      for (const stream of streams) {
        if ((user.tokenVersion || 0) !== (stream.tokenVersion || 0)) {
          closeStream(stream);
        }
      }
    } catch (error) {
      console.error("Alert stream user revalidation failed:", error?.message || error);
    }
  }
}

function runAlertDayTickOnce(now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  if (lastUtcDay === null) {
    lastUtcDay = day;
    return false;
  }
  if (day === lastUtcDay) return false;

  lastUtcDay = day;
  const keys = new Set([...tenantVersions.keys(), ...tenantStreams.keys(), LEGACY_KEY]);
  for (const key of keys) incrementAndBroadcast(key, "time-tick");
  return true;
}

function startAlertEvents() {
  if (started) return;
  started = true;
  lastUtcDay = new Date().toISOString().slice(0, 10);

  heartbeatTimer = setInterval(() => {
    for (const stream of Array.from(legacyStreams)) writeRaw(stream, ": keep-alive\n\n");
    for (const streamSet of Array.from(tenantStreams.values())) {
      for (const stream of Array.from(streamSet)) writeRaw(stream, ": keep-alive\n\n");
    }
  }, HEARTBEAT_MS);

  revalidationTimer = setInterval(() => {
    revalidateStreams().catch((error) => {
      console.error("Alert stream revalidation failed:", error?.message || error);
    });
  }, REVALIDATE_MS);

  dayTimer = setInterval(() => {
    try {
      runAlertDayTickOnce();
    } catch (error) {
      console.error("Alert day tick failed:", error?.message || error);
    }
  }, 60_000);

  heartbeatTimer.unref?.();
  revalidationTimer.unref?.();
  dayTimer.unref?.();
}

function stopAlertEvents() {
  if (heartbeatTimer) clearInterval(heartbeatTimer);
  if (revalidationTimer) clearInterval(revalidationTimer);
  if (dayTimer) clearInterval(dayTimer);
  heartbeatTimer = null;
  revalidationTimer = null;
  dayTimer = null;
  started = false;
}

function getRegistrySnapshot() {
  return {
    instanceId: INSTANCE_ID,
    versions: Object.fromEntries(tenantVersions),
    legacyStreams: legacyStreams.size,
    tenantStreams: Object.fromEntries(
      Array.from(tenantStreams.entries()).map(([key, streams]) => [key, streams.size])
    ),
    sidStreams: Object.fromEntries(
      Array.from(streamsBySid.entries()).map(([sid, streams]) => [sid, streams.size])
    ),
    userStreams: Object.fromEntries(
      Array.from(streamsByUser.entries()).map(([userId, streams]) => [userId, streams.size])
    ),
    revokedSids: Array.from(revokedSids.keys()),
    locks: userLocks.size,
    activeTimers: Array.from(legacyStreams).filter((stream) => stream.timer).length +
      Array.from(tenantStreams.values()).reduce(
        (count, streams) => count + Array.from(streams).filter((stream) => stream.timer).length,
        0
      ),
  };
}

function resetForTests() {
  stopAlertEvents();
  for (const stream of [
    ...Array.from(legacyStreams),
    ...Array.from(tenantStreams.values()).flatMap((streams) => Array.from(streams)),
  ]) {
    cleanupStream(stream);
  }
  tenantVersions.clear();
  tenantStreams.clear();
  streamsBySid.clear();
  streamsByUser.clear();
  userLocks.clear();
  revokedSids.clear();
  lastUtcDay = null;
}

module.exports = {
  INSTANCE_ID,
  MAX_BACKOFF_MS,
  publishAlertsChanged,
  subscribeAlertsStream,
  closeSessionStreams,
  closeSessionsForUser,
  revalidateStreams,
  runAlertDayTickOnce,
  startAlertEvents,
  stopAlertEvents,
  getRegistrySnapshot,
  resetForTests,
};
