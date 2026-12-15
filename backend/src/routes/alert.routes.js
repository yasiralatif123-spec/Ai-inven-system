const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const {
  listAlertsHandler,
  alertsStreamHandler,
} = require("../controllers/alert.controller");

const router = express.Router();

router.use(enforceTenantAuth);

router.get("/stream", alertsStreamHandler);
router.get("/", listAlertsHandler);

module.exports = router;
