const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  getNextCustomerCode,
  getCustomers,
  getCustomerById,
  getCustomerByCode,
  createCustomer,
  updateCustomer,
  recordCustomerOpeningBalancePayment,
  reverseCustomerOpeningBalancePayment,
  deleteCustomer,
} = require("../controllers/customer.controller");

const router = express.Router();

router.get("/next-code", enforceTenantAuth, getNextCustomerCode);
router.get("/", enforceTenantAuthOrN8n, getCustomers);
router.get("/code/:ledgerCode", enforceTenantAuth, getCustomerByCode);
router.get("/:id", enforceTenantAuth, getCustomerById);
router.post("/", enforceTenantAuthOrN8n, createCustomer);
router.put("/:id", enforceTenantAuth, updateCustomer);
router.post("/:id/opening-balance-payments", enforceTenantAuth, recordCustomerOpeningBalancePayment);
router.post("/:id/opening-balance-payments/:paymentId/reversal", enforceTenantAuth, reverseCustomerOpeningBalancePayment);
router.delete("/:id", enforceTenantAuth, deleteCustomer);

module.exports = router;
