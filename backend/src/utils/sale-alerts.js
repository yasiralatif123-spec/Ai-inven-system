const SaleOrder = require("../models/SaleOrder");
const { buildAlert } = require("./alert-dto");

const STATUS_ALERTS = {
  "Pending Approval": "pending-approval",
  Processing: "processing",
  "Credit Hold": "credit-hold",
};

async function buildSaleAlerts({
  businessId = null,
  now = new Date(),
  generatedAt = now,
} = {}) {
  const filter = {
    status: { $in: Object.keys(STATUS_ALERTS) },
    ...(businessId ? { businessId } : {}),
  };
  const orders = await SaleOrder.find(filter).lean();
  const alerts = [];

  for (const order of orders) {
    const type = STATUS_ALERTS[order.status];
    const entityId = String(order?.orderNumber || order?._id);
    const entityName = order?.orderNumber || null;
    const sourceUpdatedAt = order?.updatedAt || order?.createdAt || null;
    alerts.push(
      buildAlert({
        category: "sales",
        type,
        entityType: "sale-order",
        entityId,
        entityName,
        businessId,
        message: `Sale order ${entityId} is currently ${order.status}.`,
        metadata: {
          status: order.status,
          paymentStatus: order?.paymentStatus || "unpaid",
          outstanding: order?.financials?.outstanding || 0,
          customerName: order?.customer?.name || null,
        },
        sourceUpdatedAt,
        generatedAt,
      })
    );
  }

  return alerts;
}

module.exports = { buildSaleAlerts, STATUS_ALERTS };
