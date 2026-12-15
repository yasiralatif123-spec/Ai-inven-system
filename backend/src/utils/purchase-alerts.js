const Purchase = require("../models/Purchase");
const { buildAlert } = require("./alert-dto");
const { utcDayBounds, toUtcMs } = require("./alert-catalog");
const { receivingProgress } = require("./purchase-receiving");

/**
 * Receiving alerts are based on authoritative received quantities, not on the
 * stored status alone. expectedDelivery is used only for delivery/receiving
 * delay, never for a financial overdue calculation.
 */
async function buildPurchaseAlerts({
  businessId = null,
  now = new Date(),
  generatedAt = now,
} = {}) {
  const filter = {
    status: { $ne: "Cancelled" },
    ...(businessId ? { businessId } : {}),
  };
  const purchases = await Purchase.find(filter).lean();
  const { todayUtc } = utcDayBounds(now);
  const alerts = [];

  for (const purchase of purchases) {
    const entityId = String(purchase?.purchaseNumber || purchase?._id);
    const entityName = purchase?.purchaseNumber || null;
    const sourceUpdatedAt = purchase?.updatedAt || purchase?.createdAt || null;
    const { items, anyReceived, allReceived } = receivingProgress(purchase);

    if (allReceived) continue; // Fully received: exclude.

    const metadata = {
      status: purchase.status,
      itemCount: items.length,
      expectedDelivery: purchase?.expectedDelivery || null,
      supplierName: purchase?.supplier?.name || null,
    };

    if (purchase.status === "Ordered" && !anyReceived) {
      alerts.push(
        buildAlert({
          category: "purchase",
          type: "pending-receiving",
          entityType: "purchase",
          entityId,
          entityName,
          businessId,
          message: `Purchase ${entityId} is ordered but has not been received yet.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    if (anyReceived) {
      alerts.push(
        buildAlert({
          category: "purchase",
          type: "partially-received",
          entityType: "purchase",
          entityId,
          entityName,
          businessId,
          message: `Purchase ${entityId} has only been partially received.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    const expectedMs = toUtcMs(purchase?.expectedDelivery);
    if (expectedMs !== null && expectedMs < todayUtc) {
      alerts.push(
        buildAlert({
          category: "purchase",
          type: "delayed-order",
          entityType: "purchase",
          entityId,
          entityName,
          businessId,
          message: `Purchase ${entityId} is past its expected delivery date and receiving is incomplete.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }
  }

  return alerts;
}

module.exports = { buildPurchaseAlerts };
