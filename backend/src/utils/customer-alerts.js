const Customer = require("../models/Customer");
const { buildAlert } = require("./alert-dto");
const { withAuthoritativeCustomerFinancials } = require("./financials");
const { roundMoney } = require("./units");

async function buildCustomerAlerts({
  businessId = null,
  now = new Date(),
  generatedAt = now,
} = {}) {
  const filter = businessId ? { businessId } : {};
  const customers = await Customer.find(filter).lean();
  if (customers.length === 0) return [];

  const authoritative = await withAuthoritativeCustomerFinancials(customers, {
    businessId: businessId || null,
  });
  const alerts = [];

  for (const customer of authoritative) {
    const entityId = String(customer?._id);
    const entityName = customer?.name || customer?.businessName || null;
    const entityLabel = entityName || "This customer";
    const sourceUpdatedAt = customer?.updatedAt || customer?.createdAt || null;
    const outstanding = customer?.outstanding || 0;
    const remainingOpeningBalance = customer?.remainingOpeningBalance || 0;
    const creditLimit = customer?.creditLimit || 0;
    const utilizationPercentage = customer?.creditExposurePercent || 0;
    const exceededAmount = roundMoney(Math.max(outstanding - creditLimit, 0));
    const metadata = {
      outstanding,
      creditLimit,
      availableCredit: customer?.availableCredit || 0,
      exceededAmount,
      utilizationPercentage,
      // Compatibility alias for existing consumers.
      creditExposurePercent: utilizationPercentage,
      creditStatus: customer?.creditStatus || "no-limit",
      remainingOpeningBalance,
    };

    if (customer?.nearCreditLimit) {
      alerts.push(
        buildAlert({
          category: "customer",
          type: "near-credit-limit",
          entityType: "customer",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} has reached the 80% credit-limit threshold.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    if (customer?.creditLimitExceeded) {
      alerts.push(
        buildAlert({
          category: "customer",
          type: "credit-limit-exceeded",
          entityType: "customer",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} is over its credit limit. Sales are not blocked.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    if (outstanding > 0) {
      alerts.push(
        buildAlert({
          category: "customer",
          type: "outstanding-balance",
          entityType: "customer",
          entityId,
          entityName,
          businessId,
          message: `${entityLabel} has an outstanding balance.`,
          metadata,
          sourceUpdatedAt,
          generatedAt,
        })
      );
    }

    if (remainingOpeningBalance > 0) {
      alerts.push(
        buildAlert({
          category: "customer",
          type: "remaining-opening-balance",
          entityType: "customer",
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

module.exports = { buildCustomerAlerts };
