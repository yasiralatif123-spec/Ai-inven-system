const express = require("express");
const { enforceTenantAuth } = require("../middlewares/enforcement.middleware");
const { validate } = require("../middlewares/validate.middleware");
const { aiAssistantLimiter } = require("../middlewares/rate-limit.middleware");
const { aiAssistantChatSchema } = require("../validators/ai-assistant.validator");
const { chatWithAssistant } = require("../controllers/ai-assistant.controller");

const router = express.Router();

router.use(enforceTenantAuth);
router.post("/chat", aiAssistantLimiter, validate(aiAssistantChatSchema), chatWithAssistant);

module.exports = router;
