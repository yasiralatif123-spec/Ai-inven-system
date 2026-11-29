const { z } = require("zod");
const { listAlerts } = require("../services/alert.service");
const { ALERT_TYPES, CATEGORIES, ENTITY_TYPES, SEVERITIES } = require("../utils/alert-catalog");

const alertQuerySchema = z
  .object({
    category: z.enum(CATEGORIES).optional(),
    severity: z.enum(SEVERITIES).optional(),
    type: z.enum(ALERT_TYPES).optional(),
    entityType: z.enum(ENTITY_TYPES).optional(),
    entityId: z.string().trim().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
  })
  .strict();

async function listAlertsHandler(req, res, next) {
  const parsed = alertQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid request",
      errors: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  try {
    const result = await listAlerts(parsed.data, req);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = { listAlertsHandler, alertQuerySchema };
