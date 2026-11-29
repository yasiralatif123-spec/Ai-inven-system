/** Deterministic Phase 6B alert ID. No random UUID and no persistence. */
function alertId({ category, type, entityType, entityId }) {
  return `${category}:${type}:${entityType}:${String(entityId)}`;
}

module.exports = { alertId };
