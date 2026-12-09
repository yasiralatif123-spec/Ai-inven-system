const express = require("express");
const {
  enforceTenantAuth,
  requireRoleWhenEnforced,
} = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  getNextPurchaseCode,
  getPurchases,
  getPurchaseById,
  getPurchaseByNumber,
  createPurchase,
  updatePurchase,
  updatePurchaseStatus,
  receivePurchase,
  recordPurchasePayment,
  deletePurchase,
} = require("../controllers/purchase.controller");

const router = express.Router();
const sensitive = requireRoleWhenEnforced("owner", "admin");

router.get("/next-code", enforceTenantAuth, getNextPurchaseCode);
router.get("/", enforceTenantAuthOrN8n, getPurchases);
router.get("/number/:purchaseNumber", enforceTenantAuth, getPurchaseByNumber);
router.get("/:id", enforceTenantAuth, getPurchaseById);
router.post("/", enforceTenantAuth, sensitive, createPurchase);
router.put("/:id", enforceTenantAuth, sensitive, updatePurchase);
router.patch("/:id/status", enforceTenantAuth, sensitive, updatePurchaseStatus);
router.post("/:id/receive", enforceTenantAuth, sensitive, receivePurchase);
router.post("/:id/payment", enforceTenantAuth, sensitive, recordPurchasePayment);
router.delete("/:id", enforceTenantAuth, sensitive, deletePurchase);

module.exports = router;
