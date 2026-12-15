const { getDefinition } = require("./alert-catalog");
const { alertId } = require("./alert-id");

function isoDate(value, fallback) {
  if (value instanceof Date) {
    return Number.isFinite(value.getTime()) ? value.toISOString() : fallback;
  }
  if (value) {
    const parsed = new Date(value);
    if (Number.isFinite(parsed.getTime())) return parsed.toISOString();
  }
  return fallback;
}

/**
 * The single DTO shape for every dynamic alert. Deliberately read-only:
 * there is no isRead/readAt/isActive and no persisted notification record.
 * entityName is the saved entity label only; a raw id is never used as a name.
 */
function buildAlert({
  category,
  type,
  entityType,
  entityId,
  entityName = null,
  businessId = null,
  message = "",
  metadata = {},
  sourceUpdatedAt = null,
  generatedAt = new Date(),
}) {
  const definition = getDefinition(category, type);
  if (!definition) {
    throw new Error(`Unknown alert definition: ${category}:${type}`);
  }

  const generatedIso = isoDate(generatedAt, new Date().toISOString());
  return {
    id: alertId({ category, type, entityType, entityId }),
    businessId: businessId ? String(businessId) : null,
    category,
    type,
    severity: definition.severity,
    title: definition.title,
    message: message || definition.title,
    entityType,
    entityId: String(entityId),
    entityName: typeof entityName === "string" && entityName.length > 0 ? entityName : null,
    metadata: {
      ...metadata,
      sourceUpdatedAt: sourceUpdatedAt ? isoDate(sourceUpdatedAt, null) : null,
    },
    generatedAt: generatedIso,
  };
}

module.exports = { buildAlert };
