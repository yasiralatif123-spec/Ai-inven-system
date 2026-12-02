const { z } = require("zod");

const historyItemSchema = z
  .object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(4000),
  })
  .strict();

const aiAssistantChatSchema = z
  .object({
    message: z.string().trim().min(1).max(4000),
    history: z.array(historyItemSchema).max(12).optional().default([]),
  })
  .strict();

module.exports = { aiAssistantChatSchema };
