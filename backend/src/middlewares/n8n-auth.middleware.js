const crypto = require("crypto");
const Business = require("../models/Business");
const { enforceTenantAuth, isEnabled } = require("./enforcement.middleware");

const N8N_SECRET_HEADER = "x-n8n-secret";

function getProvidedSecret(req) {
  const value = req.headers?.[N8N_SECRET_HEADER];
  if (Array.isArray(value)) return value[0];
  return typeof value === "string" ? value : "";
}

function isN8nSecretConfigured() {
  const expected = process.env.N8N_SECRET_KEY;
  return typeof expected === "string" && expected.trim().length > 0;
}

function safeSecretEquals(provided, expected) {
  const providedBuffer = Buffer.from(String(provided), "utf8");
  const expectedBuffer = Buffer.from(String(expected), "utf8");
  if (providedBuffer.length !== expectedBuffer.length) return false;
  return crypto.timingSafeEqual(providedBuffer, expectedBuffer);
}

function authenticateN8nService(req, res, next) {
  const expected = process.env.N8N_SECRET_KEY;
  const provided = getProvidedSecret(req);

  if (!isN8nSecretConfigured() || !provided) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (!safeSecretEquals(provided, expected)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.serviceAuth = { provider: "n8n" };
  return next();
}

async function resolveN8nBusinessContext(req, res, next) {
  try {
    if (req.serviceAuth?.provider !== "n8n") {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const businesses = await Business.find({ isActive: true }).select("_id").limit(2).lean();
    if (businesses.length !== 1) {
      return res.status(503).json({ message: "Service integration is not configured." });
    }

    req.auth = {
      businessId: String(businesses[0]._id),
      source: "n8n-service",
      id: null,
    };
    req.tenantEnforced = isEnabled(process.env.TENANT_ENFORCEMENT);
    return next();
  } catch (error) {
    return next(error);
  }
}

function enforceTenantAuthOrN8n(req, res, next) {
  const hasN8nHeader = Object.prototype.hasOwnProperty.call(req.headers || {}, N8N_SECRET_HEADER);
  if (!hasN8nHeader) {
    return enforceTenantAuth(req, res, next);
  }

  return authenticateN8nService(req, res, (err) => {
    if (err) return next(err);
    return resolveN8nBusinessContext(req, res, next);
  });
}

module.exports = {
  N8N_SECRET_HEADER,
  authenticateN8nService,
  resolveN8nBusinessContext,
  enforceTenantAuthOrN8n,
  safeSecretEquals,
  isN8nSecretConfigured,
};