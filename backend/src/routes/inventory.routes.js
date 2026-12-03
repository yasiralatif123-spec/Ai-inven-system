const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  getMovements,
  deleteStockMovement,
} = require("../controllers/inventory.controller");

const router = express.Router();

router.get("/movements", enforceTenantAuthOrN8n, getMovements);
router.delete("/movements/:id", enforceTenantAuth, deleteStockMovement);

module.exports = router;
