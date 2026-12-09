const {
  normalizeUnit,
  parseWholeQuantity,
  toBasePiecesStrict,
} = require("./units");

/**
 * Shared receiving helpers. purchase.controller.js and Phase 6B alerts must
 * agree on what "received" means. Stored receivedBaseQuantity wins; legacy
 * documents fall back to receivedQuantity + unit conversion.
 */
function receivedBaseQuantityOf(item) {
  const storedBase = parseWholeQuantity(item?.receivedBaseQuantity, { allowZero: true });
  if (storedBase !== null) return storedBase;

  const received = parseWholeQuantity(item?.receivedQuantity, { allowZero: true });
  if (received === null || received === 0) return 0;
  return toBasePiecesStrict(received, normalizeUnit(item?.unit) || "Piece") ?? received;
}

function orderedBaseQuantityOf(item) {
  const storedBase = parseWholeQuantity(item?.baseQuantity, { allowZero: true });
  if (storedBase !== null) return storedBase;

  const quantity = parseWholeQuantity(item?.quantity, { allowZero: true });
  if (quantity === null || quantity === 0) return 0;
  return toBasePiecesStrict(quantity, normalizeUnit(item?.unit) || "Piece") ?? quantity;
}

function receivingProgress(purchase) {
  const items = Array.isArray(purchase?.items) ? purchase.items : [];
  const received = items.map(receivedBaseQuantityOf);
  const anyReceived = received.some((value) => value > 0);
  const allReceived =
    items.length > 0 &&
    items.every((item, index) => received[index] >= orderedBaseQuantityOf(item));

  return { items, anyReceived, allReceived };
}

module.exports = {
  orderedBaseQuantityOf,
  receivedBaseQuantityOf,
  receivingProgress,
};
