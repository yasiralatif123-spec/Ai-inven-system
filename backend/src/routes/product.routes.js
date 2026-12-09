const express = require("express");
const upload = require("../middlewares/upload.middleware");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { enforceTenantAuthOrN8n } = require("../middlewares/n8n-auth.middleware");
const {
  createProduct,
  getProducts,
  getProductById,
  getProductBySku,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");
const { adjustStock } = require("../controllers/inventory.controller");

const router = express.Router();

router.get("/", enforceTenantAuthOrN8n, getProducts);
router.get("/sku/:sku", enforceTenantAuth, getProductBySku);
router.get("/:id", enforceTenantAuth, getProductById);
router.post("/", enforceTenantAuthOrN8n, upload.single("image"), createProduct);
router.post("/:id/adjust-stock", enforceTenantAuth, adjustStock);
router.put("/:id", enforceTenantAuth, upload.single("image"), updateProduct);
router.delete("/:id", enforceTenantAuth, deleteProduct);

module.exports = router;