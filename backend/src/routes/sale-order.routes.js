const express = require("express");
const {
  enforceTenantAuth,
  requireRoleWhenEnforced,
} = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  createSaleOrder,
  updateSaleOrder,
  getSaleOrders,
  getSaleOrderSummary,
  getSaleOrderById,
  getSaleOrderByNumber,
  updateSaleOrderStatus,
  recordSaleOrderPayment,
  deleteSaleOrder,
} = require("../controllers/sale-order.controller");

const router = express.Router();
const sensitive = requireRoleWhenEnforced("owner", "admin");

router.get("/", enforceTenantAuthOrN8n, getSaleOrders);
router.get("/summary", enforceTenantAuthOrN8n, getSaleOrderSummary);
router.get("/number/:orderNumber", enforceTenantAuth, getSaleOrderByNumber);
router.get("/:id", enforceTenantAuth, getSaleOrderById);
router.post("/", enforceTenantAuth, sensitive, createSaleOrder);
router.put("/:id", enforceTenantAuth, sensitive, updateSaleOrder);
router.patch("/:id/status", enforceTenantAuth, sensitive, updateSaleOrderStatus);
router.post("/:id/payment", enforceTenantAuth, sensitive, recordSaleOrderPayment);
router.delete("/:id", enforceTenantAuth, sensitive, deleteSaleOrder);

module.exports = router;
