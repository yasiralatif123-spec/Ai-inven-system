const { sendChatToWebhook, AiAssistantServiceError } = require("../services/ai-assistant.service");

async function chatWithAssistant(req, res, next) {
  try {
    if (!req.auth) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const { message, history, submission } = req.body || {};
    const result = await sendChatToWebhook({
      message,
      history,
      submission,
      auth: req.auth,
      user: req.user,
    });

    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof AiAssistantServiceError) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    return next(error);
  }
}

module.exports = { chatWithAssistant };
