const mongoose = require("mongoose");
const SaleOrder = require("../models/SaleOrder");
const Business = require("../models/Business");
const { roundMoney } = require("../utils/units");

const TOP_PRODUCT_LIMIT = 5;

function toObjectId(value) {
  const id = String(value || "");
  return mongoose.isValidObjectId(id) ? new mongoose.Types.ObjectId(id) : null;
}

/** Timezone comes from the authenticated business only, never from the caller. */
async function getSaleSummaryTimeZone(businessId) {
  const id = toObjectId(businessId);
  if (!id) return null;
  const business = await Business.findById(id).select("timezone").lean();
  return business?.timezone ?? null;
}

// "complete" is written only with numeric cost/profit, but legacy or malformed
// records must never turn an unknown value into a silent zero.
function profitEligible() {
  return {
    $and: [
      { $eq: ["$financials.profitStatus", "complete"] },
      { $isNumber: "$financials.cost" },
      { $isNumber: "$financials.profit" },
    ],
  };
}

function netSalesExpression() {
  return {
    $sum: {
      $subtract: [
        { $ifNull: ["$financials.subtotal", 0] },
        { $ifNull: ["$financials.discount", 0] },
      ],
    },
  };
}

function money(value) {
  return roundMoney(value);
}

function buildRangePipeline({ businessId, startUtc, endUtcExclusive, timezone }) {
  const eligible = profitEligible();
  const nonCancelled = { $match: { status: { $ne: "Cancelled" } } };

  return [
    {
      $match: {
        businessId,
        createdAt: { $gte: startUtc, $lt: endUtcExclusive },
      },
    },
    {
      $project: {
        status: 1,
        createdAt: 1,
        "financials.subtotal": 1,
        "financials.discount": 1,
        "financials.total": 1,
        "financials.cost": 1,
        "financials.profit": 1,
        "financials.profitStatus": 1,
        items: {
          $map: {
            input: { $ifNull: ["$items", []] },
            as: "item",
            in: {
              name: "$$item.name",
              sku: "$$item.sku",
              productId: "$$item.productId",
              quantity: "$$item.quantity",
              baseQuantity: "$$item.baseQuantity",
              lineTotal: "$$item.lineTotal",
            },
          },
        },
      },
    },
    {
      $facet: {
        summary: [
          nonCancelled,
          {
            $group: {
              _id: null,
              totalSales: { $sum: { $ifNull: ["$financials.total", 0] } },
              netSales: netSalesExpression(),
              totalOrders: { $sum: 1 },
              profitEligibleOrders: { $sum: { $cond: [eligible, 1, 0] } },
              totalCost: {
                $sum: {
                  $cond: [eligible, { $ifNull: ["$financials.cost", 0] }, 0],
                },
              },
              totalProfit: {
                $sum: {
                  $cond: [eligible, { $ifNull: ["$financials.profit", 0] }, 0],
                },
              },
            },
          },
        ],
        cancelled: [
          { $match: { status: "Cancelled" } },
          { $count: "count" },
        ],
        trend: [
          nonCancelled,
          {
            $group: {
              _id: {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$createdAt",
                  timezone,
                },
              },
              totalSales: { $sum: { $ifNull: ["$financials.total", 0] } },
              netSales: netSalesExpression(),
              totalOrders: { $sum: 1 },
              profitEligibleOrders: { $sum: { $cond: [eligible, 1, 0] } },
              totalCost: {
                $sum: {
                  $cond: [eligible, { $ifNull: ["$financials.cost", 0] }, 0],
                },
              },
              totalProfit: {
                $sum: {
                  $cond: [eligible, { $ifNull: ["$financials.profit", 0] }, 0],
                },
              },
            },
          },
          { $sort: { _id: 1 } },
        ],
        topProducts: [
          nonCancelled,
          // itemIndex is required so manual/legacy lines with duplicate SKU or
          // name are never merged across different orders.
          { $unwind: { path: "$items", includeArrayIndex: "itemIndex" } },
          {
            $group: {
              _id: {
                $cond: [
                  // $ifNull also treats a *missing* productId (raw legacy rows)
                  // as manual; plain $ne would classify it as a catalog line.
                  { $ne: [{ $ifNull: ["$items.productId", null] }, null] },
                  { kind: "catalog", id: "$items.productId" },
                  { kind: "manual", orderId: "$_id", index: "$itemIndex" },
                ],
              },
              productId: { $first: "$items.productId" },
              sku: { $first: "$items.sku" },
              name: { $first: "$items.name" },
              quantity: {
                $sum: {
                  $cond: [
                    { $gt: ["$items.baseQuantity", 0] },
                    "$items.baseQuantity",
                    { $ifNull: ["$items.quantity", 0] },
                  ],
                },
              },
              salesValue: { $sum: { $ifNull: ["$items.lineTotal", 0] } },
            },
          },
          { $sort: { salesValue: -1, quantity: -1, name: 1, _id: 1 } },
          { $limit: TOP_PRODUCT_LIMIT },
        ],
      },
    },
  ];
}

function buildOutstandingPipeline(businessId) {
  return [
    { $match: { businessId, status: { $ne: "Cancelled" } } },
    {
      $group: {
        _id: null,
        outstanding: { $sum: { $ifNull: ["$financials.outstanding", 0] } },
      },
    },
  ];
}

function productIdString(value) {
  if (value === null || value === undefined) return null;
  return String(value);
}

async function buildSaleSummary({ businessId, resolvedRange }) {
  const id = toObjectId(businessId);
  if (!id) throw new Error("A valid business context is required");

  const [facetRows, outstandingRows] = await Promise.all([
    SaleOrder.aggregate(
      buildRangePipeline({
        businessId: id,
        startUtc: resolvedRange.startUtc,
        endUtcExclusive: resolvedRange.endUtcExclusive,
        timezone: resolvedRange.timezone,
      })
    ).allowDiskUse(true),
    SaleOrder.aggregate(buildOutstandingPipeline(id)).allowDiskUse(true),
  ]);

  const facet = facetRows[0] || {};
  const summaryRow = (facet.summary || [])[0] || null;
  const cancelledOrders = (facet.cancelled || [])[0]?.count || 0;
  const trendRows = new Map((facet.trend || []).map((row) => [row._id, row]));
  const topRows = facet.topProducts || [];

  const totalOrders = summaryRow?.totalOrders || 0;
  const profitEligibleOrders = summaryRow?.profitEligibleOrders || 0;
  const hasEligibleOrders = profitEligibleOrders > 0;

  const trend = resolvedRange.dates.map((date) => {
    const row = trendRows.get(date);
    const eligibleThatDay = row?.profitEligibleOrders || 0;
    return {
      date,
      totalSales: money(row?.totalSales),
      netSales: money(row?.netSales),
      totalOrders: row?.totalOrders || 0,
      totalCost: eligibleThatDay > 0 ? money(row.totalCost) : null,
      totalProfit: eligibleThatDay > 0 ? money(row.totalProfit) : null,
    };
  });

  return {
    range: resolvedRange.range,
    startDate: resolvedRange.startDate,
    endDate: resolvedRange.endDate,
    timezone: resolvedRange.timezone,
    totalSales: money(summaryRow?.totalSales),
    netSales: money(summaryRow?.netSales),
    totalCost: hasEligibleOrders ? money(summaryRow.totalCost) : null,
    totalProfit: hasEligibleOrders ? money(summaryRow.totalProfit) : null,
    totalOrders,
    cancelledOrders,
    outstanding: money(outstandingRows[0]?.outstanding),
    profitEligibleOrders,
    profitCoveragePct:
      totalOrders > 0
        ? Math.round((profitEligibleOrders / totalOrders) * 1000) / 10
        : 0,
    trend,
    topProducts: topRows.map((row) => ({
      productId: productIdString(row.productId),
      sku: String(row.sku ?? ""),
      name: String(row.name ?? ""),
      quantity: Number(row.quantity) || 0,
      salesValue: money(row.salesValue),
    })),
  };
}

module.exports = {
  TOP_PRODUCT_LIMIT,
  getSaleSummaryTimeZone,
  buildSaleSummary,
};
