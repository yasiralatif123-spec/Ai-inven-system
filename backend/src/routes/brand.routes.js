const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  listBrands,
  getBrandById,
  createBrand,
  updateBrand,
  updateBrandStatus,
} = require("../controllers/brand.controller");

const router = express.Router();

router.get("/", enforceTenantAuthOrN8n, listBrands);
router.post("/", enforceTenantAuth, createBrand);
router.patch("/:id/status", enforceTenantAuth, updateBrandStatus);
router.get("/:id", enforceTenantAuth, getBrandById);
router.put("/:id", enforceTenantAuth, updateBrand);

module.exports = router;
