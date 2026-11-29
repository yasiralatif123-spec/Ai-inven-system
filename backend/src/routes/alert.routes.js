const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { listAlertsHandler } = require("../controllers/alert.controller");

const router = express.Router();

router.use(enforceTenantAuth);

router.get("/", listAlertsHandler);

module.exports = router;
