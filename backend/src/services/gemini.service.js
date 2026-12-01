const { GoogleGenAI } = require("@google/genai");

const GEMINI_MODEL = "gemini-3.6-flash";

let client = null;

function isPlaceholder(value) {
  return /replace_with|change_this|your_|placeholder|^api\s*key$/i.test(value);
}

function isGeminiConfigured() {
  const apiKey = process.env.GEMINI_KEY;
  return Boolean(apiKey) && !isPlaceholder(apiKey);
}

function getGeminiClient() {
  if (!isGeminiConfigured()) {
    const err = new Error(
      "Gemini is not configured. Please set GEMINI_KEY in backend/.env."
    );
    err.statusCode = 500;
    throw err;
  }

  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.GEMINI_KEY });
  }

  return client;
}

module.exports = { GEMINI_MODEL, getGeminiClient, isGeminiConfigured };
