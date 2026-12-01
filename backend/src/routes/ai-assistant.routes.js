const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { chatWithAssistant } = require("../controllers/ai-assistant.controller");

const router = express.Router();

router.use(enforceTenantAuth);
router.post("/chat", chatWithAssistant);

module.exports = router;
