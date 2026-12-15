const Supplier = require("../models/Supplier");
const { buildAlert } = require("./alert-dto");
const { withAuthoritativeSupplierFinancials } = require("./financials");

async function buildSupplierAlerts({
  businessId = null,
  now = new Date(),
  generatedAt = now,
} = {}) {
  const filter = businessId ? { businessId } : {};
  const suppliers = await Supplier.find(filter).lean();
  if (suppliers.length === 0) return [];

  const authoritative = await withAuthoritativeSupplierFinancials(suppliers, {
    businessId: businessId || null,
  });
  const alerts = [];

  for (const supplier of authoritative) {
    const entityId = String(supplier?._id);
    const entityName = supplier?.name || null;
    const entityLabel = entityName || "This supplier";
    const sourceUpdatedAt = supplier?.updatedAt || supplier?.createdAt || null;
    const outstanding = supplier?.outstanding || 0;
    const remainingOpeningBalance = supplier?.remainingOpeningBalance || 0;
    const metadata = {
      outstanding,
      totalPayable: supplier?.totalPayable || outstanding,
      purchasePayable: supplier?.purchasePayable || 0,
      remainingOpeningBalance,
      openingBalancePaid: supplier?.openingBalancePaid || 0,
    };

    if (outstanding > 0) {
      alerts.push(
        buildAlert({
          category: "supplier",
          type: "outstanding-payable",
          entityType: "supplier",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} has an outstanding payable.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    if (remainingOpeningBalance > 0) {
      alerts.push(
        buildAlert({
          category: "supplier",
          type: "remaining-opening-balance",
          entityType: "supplier",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} still has a remaining opening balance.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }
  }

  return alerts;
}

module.exports = { buildSupplierAlerts };
