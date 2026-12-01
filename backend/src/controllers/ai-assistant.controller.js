function chatWithAssistant(req, res) {
  return res.status(503).json({
    message: "AI assistant is temporarily unavailable. Please try again later.",
  });
}

module.exports = { chatWithAssistant };
