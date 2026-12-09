const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  getNextSupplierCode,
  getSuppliers,
  getSupplierById,
  getSupplierByCode,
  createSupplier,
  updateSupplier,
  recordSupplierOpeningBalancePayment,
  reverseSupplierOpeningBalancePayment,
  deleteSupplier,
} = require("../controllers/supplier.controller");

const router = express.Router();

router.get("/next-code", enforceTenantAuth, getNextSupplierCode);
router.get("/", enforceTenantAuthOrN8n, getSuppliers);
router.get("/code/:supplierCode", enforceTenantAuth, getSupplierByCode);
router.get("/:id", enforceTenantAuth, getSupplierById);
router.post("/", enforceTenantAuthOrN8n, createSupplier);
router.put("/:id", enforceTenantAuth, updateSupplier);
router.post("/:id/opening-balance-payments", enforceTenantAuth, recordSupplierOpeningBalancePayment);
router.post("/:id/opening-balance-payments/:paymentId/reversal", enforceTenantAuth, reverseSupplierOpeningBalancePayment);
router.delete("/:id", enforceTenantAuth, deleteSupplier);

module.exports = router;
