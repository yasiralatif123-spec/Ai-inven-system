const crypto = require("crypto");
const mongoose = require("mongoose");
const ApiIdempotencyRecord = require("../models/ApiIdempotencyRecord");

const IDEMPOTENCY_KEY_HEADER = "idempotency-key";
const IDEMPOTENCY_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const IN_PROGRESS_LEASE_MS = 2 * 60 * 1000;
const STALE_IN_PROGRESS_MS = 5 * 60 * 1000;

class IdempotencyConflictError extends Error {
  constructor(message, statusCode = 409, code = "IDEMPOTENCY_CONFLICT") {
    super(message);
    this.name = "IdempotencyConflictError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

class IdempotencyValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "IdempotencyValidationError";
    this.statusCode = 400;
  }
}

function cleanString(value) {
  return value === undefined || value === null ? "" : String(value).trim();
}

function getIdempotencyKey(req) {
  const headerValue = req.get ? req.get(IDEMPOTENCY_KEY_HEADER) : req.headers?.[IDEMPOTENCY_KEY_HEADER];
  const raw = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  const key = cleanString(raw);
  if (!key) return "";
  if (key.length > 200) {
    throw new IdempotencyValidationError("Idempotency-Key must be 200 characters or fewer");
  }
  return key;
}

function isN8nRequest(req) {
  return req?.serviceAuth?.provider === "n8n" || req?.auth?.source === "n8n-service";
}

function requireIdempotencyKeyIfNeeded(req) {
  const key = getIdempotencyKey(req);
  if (isN8nRequest(req) && !key) {
    throw new IdempotencyValidationError("Idempotency-Key header is required");
  }
  return key;
}

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .reduce((acc, key) => {
        acc[key] = canonicalize(value[key]);
        return acc;
      }, {});
  }
  return value;
}

function hashRequestPayload(payload) {
  const canonical = JSON.stringify(canonicalize(payload));
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

function sanitizeResponseBody(body) {
  if (body === null || body === undefined) return body;
  if (typeof body !== "object") return body;
  const json = JSON.parse(JSON.stringify(body));
  if (json && typeof json === "object" && !Array.isArray(json)) {
    delete json.stack;
    delete json.trace;
  }
  return json;
}

function replayResponse(record, res) {
  const status = Number(record.responseStatus) || 200;
  return res.status(status).json(record.responseBody);
}

async function findDomainResource(Model, resourceId, req) {
  const businessId = req?.auth?.businessId;
  const filter = { _id: resourceId };
  if (req?.tenantEnforced && businessId) filter.businessId = businessId;
  return Model.findOne(filter);
}

async function markCompleted(record, { responseStatus, responseBody }) {
  const updated = await ApiIdempotencyRecord.findOneAndUpdate(
    { _id: record._id, status: "in_progress", leaseToken: record.leaseToken },
    {
      $set: {
        status: "completed",
        responseStatus,
        responseBody: sanitizeResponseBody(responseBody),
        errorMessage: "",
        completedAt: new Date(),
        leaseToken: null,
        leaseExpiresAt: null,
      },
    },
    { new: true }
  );
  return updated || (await ApiIdempotencyRecord.findById(record._id));
}

async function markFailed(record, { responseStatus, responseBody, errorMessage }) {
  const updated = await ApiIdempotencyRecord.findOneAndUpdate(
    { _id: record._id, status: "in_progress", leaseToken: record.leaseToken },
    {
      $set: {
        status: "failed",
        responseStatus,
        responseBody: sanitizeResponseBody(responseBody),
        errorMessage: cleanString(errorMessage).slice(0, 500),
        completedAt: new Date(),
        leaseToken: null,
        leaseExpiresAt: null,
      },
    },
    { new: true }
  );
  return updated || (await ApiIdempotencyRecord.findById(record._id));
}

async function acquireRecoveryLease(record) {
  const now = new Date();
  const leaseToken = crypto.randomBytes(16).toString("hex");
  const leaseExpiresAt = new Date(now.getTime() + IN_PROGRESS_LEASE_MS);
  return ApiIdempotencyRecord.findOneAndUpdate(
    {
      _id: record._id,
      status: "in_progress",
      requestHash: record.requestHash,
      $or: [
        { leaseExpiresAt: { $lte: now } },
        { leaseExpiresAt: null },
        { startedAt: { $lte: new Date(now.getTime() - STALE_IN_PROGRESS_MS) } },
      ],
    },
    {
      $set: {
        leaseToken,
        leaseExpiresAt,
        updatedAt: now,
      },
    },
    { new: true }
  );
}

async function refreshLease(record, leaseToken) {
  const now = new Date();
  return ApiIdempotencyRecord.findOneAndUpdate(
    { _id: record._id, status: "in_progress", leaseToken },
    { $set: { leaseExpiresAt: new Date(now.getTime() + IN_PROGRESS_LEASE_MS), updatedAt: now } },
    { new: true }
  );
}

function inProgressConflict() {
  return new IdempotencyConflictError(
    "An identical request is already in progress",
    409,
    "IDEMPOTENCY_IN_PROGRESS"
  );
}

async function reconcileInProgressRecord({ record, req, Model, buildSuccessResponse }) {
  const existingResource = await findDomainResource(Model, record.resourceId, req);
  if (existingResource) {
    const response = await buildSuccessResponse(existingResource);
    const completed = await markCompleted(record, { responseStatus: 201, responseBody: response });
    return { type: "replay", record: completed };
  }
  return { type: "retry", record };
}

async function handleExistingRecord({ record, requestHash, req, res, Model, buildSuccessResponse }) {
  if (record.requestHash !== requestHash) {
    throw new IdempotencyConflictError("Idempotency key reused with different payload");
  }

  if (record.status === "completed") {
    return replayResponse(record, res);
  }

  if (record.status === "failed") {
    return replayResponse(record, res);
  }

  // in_progress
  const now = Date.now();
  const leaseExpired =
    !record.leaseExpiresAt || new Date(record.leaseExpiresAt).getTime() <= now;
  const staleStarted =
    record.startedAt && now - new Date(record.startedAt).getTime() >= STALE_IN_PROGRESS_MS;

  if (!leaseExpired && !staleStarted) {
    throw inProgressConflict();
  }

  const recoveryRecord = await acquireRecoveryLease(record);
  if (!recoveryRecord) {
    throw inProgressConflict();
  }

  const reconciled = await reconcileInProgressRecord({
    record: recoveryRecord,
    req,
    Model,
    buildSuccessResponse,
  });

  if (reconciled.type === "replay") {
    return replayResponse(reconciled.record, res);
  }

  return { recoveryRecord: reconciled.record };
}

async function executeIdempotentCreate({
  req,
  res,
  scope,
  requestPayload,
  Model,
  createResource,
  buildSuccessResponse,
}) {
  const key = requireIdempotencyKeyIfNeeded(req);
  if (!key) {
    const resource = await createResource(null);
    const response = await buildSuccessResponse(resource);
    return res.status(201).json(response);
  }

  const requestHash = hashRequestPayload(requestPayload);
  const businessId = req?.auth?.businessId;
  if (!businessId) {
    throw new IdempotencyValidationError("A valid business context is required");
  }

  const now = new Date();
  const leaseToken = crypto.randomBytes(16).toString("hex");
  const resourceId = new mongoose.Types.ObjectId();
  let record;

  try {
    record = await ApiIdempotencyRecord.create({
      businessId,
      scope,
      key,
      requestHash,
      resourceId,
      status: "in_progress",
      leaseToken,
      leaseExpiresAt: new Date(now.getTime() + IN_PROGRESS_LEASE_MS),
      startedAt: now,
      expiresAt: new Date(now.getTime() + IDEMPOTENCY_TTL_MS),
    });
  } catch (error) {
    if (error?.code !== 11000) throw error;
    const existing = await ApiIdempotencyRecord.findOne({ businessId, scope, key });
    if (!existing) throw error;
    const handled = await handleExistingRecord({
      record: existing,
      requestHash,
      req,
      res,
      Model,
      buildSuccessResponse,
    });
    if (handled && handled.recoveryRecord) {
      record = handled.recoveryRecord;
    } else {
      return handled;
    }
  }

  const activeLeaseToken = record.leaseToken;
  try {
    const resource = await createResource(record.resourceId, {
      refreshLease: () => refreshLease(record, activeLeaseToken),
    });
    const response = await buildSuccessResponse(resource);
    await markCompleted(record, { responseStatus: 201, responseBody: response });
    return res.status(201).json(response);
  } catch (error) {
    if (error?.code === 11000) {
      const existingResource = await findDomainResource(Model, record.resourceId, req);
      if (existingResource) {
        const response = await buildSuccessResponse(existingResource);
        await markCompleted(record, { responseStatus: 201, responseBody: response });
        return res.status(201).json(response);
      }
    }

    const statusCode = Number(error?.statusCode) || 500;
    if (statusCode >= 400 && statusCode < 500) {
      await markFailed(record, {
        responseStatus: statusCode,
        responseBody: { message: error.message || "Request failed" },
        errorMessage: error.message,
      }).catch(() => {});
    }
    throw error;
  }
}

module.exports = {
  IDEMPOTENCY_KEY_HEADER,
  IDEMPOTENCY_TTL_MS,
  IdempotencyConflictError,
  IdempotencyValidationError,
  getIdempotencyKey,
  isN8nRequest,
  requireIdempotencyKeyIfNeeded,
  hashRequestPayload,
  executeIdempotentCreate,
};
