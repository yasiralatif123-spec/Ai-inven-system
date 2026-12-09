const Product = require("../models/Product");
const { buildAlert } = require("./alert-dto");
const { utcDayBounds, toUtcMs } = require("./alert-catalog");

function normalizeCount(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  return Math.max(0, Math.trunc(numeric));
}

/**
 * Product-level inventory alerts. Stock comes from Product.openingStock,
 * which is the authoritative current-stock field in this codebase. The
 * StockMovement collection is an audit ledger and is intentionally not summed.
 */
async function buildInventoryAlerts({
  businessId = null,
  now = new Date(),
  generatedAt = now,
} = {}) {
  const filter = businessId ? { businessId } : {};
  const products = await Product.find(filter).lean();
  const { todayUtc, warningEndUtc } = utcDayBounds(now);
  const alerts = [];

  for (const product of products) {
    const stock = normalizeCount(product?.openingStock);
    const threshold = normalizeCount(product?.reorderThreshold);
    const entityId = String(product?._id);
    const entityName = product?.title || null;
    const entityLabel = entityName || "This product";
    const sourceUpdatedAt = product?.updatedAt || product?.createdAt || null;
    const baseMeta = {
      currentStock: stock,
      reorderThreshold: threshold,
      unit: product?.uom || "Piece",
    };

    // Explicit priority keeps one product from receiving conflicting stock
    // alerts. Expiry is an independent dimension and is still evaluated below.
    if (stock === 0) {
      alerts.push(
        buildAlert({
          category: "inventory",
          type: "out-of-stock",
          entityType: "product",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} has no stock available.`,
          metadata: baseMeta,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    } else if (threshold > 0 && stock < threshold * 0.5) {
      alerts.push(
        buildAlert({
          category: "inventory",
          type: "critical-stock",
          entityType: "product",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} is below 50% of its reorder threshold.`,
          metadata: baseMeta,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    } else if (threshold > 0 && stock >= threshold * 0.5 && stock <= threshold) {
      alerts.push(
        buildAlert({
          category: "inventory",
          type: "low-stock",
          entityType: "product",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} is within its reorder threshold.`,
          metadata: baseMeta,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    const expiryMs = toUtcMs(product?.expiryDate);
    if (expiryMs === null) continue; // Missing expiry date: no alert.

    if (expiryMs < todayUtc) {
      alerts.push(
        buildAlert({
          category: "inventory",
          type: "expired",
          entityType: "product",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} has an expiry date before today (product-level expiry alert).`,
          metadata: { ...baseMeta, expiryDate: product.expiryDate },
          sourceUpdatedAt,
          generatedAt,
        })
      );
    } else if (expiryMs <= warningEndUtc) {
      alerts.push(
        buildAlert({
          category: "inventory",
          type: "expiring-soon",
          entityType: "product",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} expires today or within 30 days (product-level expiry alert).`,
          metadata: { ...baseMeta, expiryDate: product.expiryDate },
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }
  }

  return alerts;
}

module.exports = { buildInventoryAlerts, normalizeCount };
