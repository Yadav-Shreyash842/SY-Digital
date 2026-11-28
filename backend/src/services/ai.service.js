const { buildSystemPrompt } = require("../prompts/systemPrompt");
const ApiError = require("../utils/ApiError");
const logger = require("../middlewares/logger");

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "qwen/qwen3.8-27b";

function getConfig() {
    const apiKey = (process.env.GROQ_API_KEY || "").trim();
    if (!apiKey) {
        throw new ApiError(500, "AI service is not configured");
    }
    return {
        apiKey,
        model: (process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL).trim() || DEFAULT_GROQ_MODEL,
        temperature: parseFloat(process.env.AI_TEMPERATURE) || 0.7,
        maxTokens: parseInt(process.env.AI_MAX_TOKENS, 10) || 300,
    };
}

async function chatWithAI(message, history = []) {
    const config = getConfig();

    const cleanMessage = String(message || "").trim();
    if (!cleanMessage) {
        throw new ApiError(400, "Message cannot be empty");
    }

    // Sanitize conversation history:
    // 1. Only allow 'user' and 'assistant' roles (prevents system prompt injection)
    // 2. Limit to the last 10 turns to prevent token drainage
    // 3. Limit message content length to 1000 chars per turn
    const sanitizedHistory = (Array.isArray(history) ? history : [])
        .filter((item) =>
            item &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.content === "string" &&
            item.content.trim().length > 0
        )
        .slice(-10)
        .map((item) => ({
            role: item.role,
            content: item.content.trim().slice(0, 1000),
        }));

    const messages = [
        { role: "system", content: buildSystemPrompt() },
        ...sanitizedHistory,
        { role: "user", content: cleanMessage },
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
        const res = await fetch(GROQ_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${config.apiKey}`,
            },
            body: JSON.stringify({
                model: config.model,
                messages,
                temperature: config.temperature,
                max_tokens: config.maxTokens,
            }),
            signal: controller.signal,
        });

        if (!res.ok) {
            const errBody = await res.text().catch(() => "");
            logger.error(`[AI] Groq API error ${res.status} (model: ${config.model}): ${errBody}`);
            if (res.status === 429) {
                throw new ApiError(429, "AI service is temporarily busy. Please try again.");
            }
            if (res.status === 401) {
                throw new ApiError(500, "AI service authentication failed.");
            }
            throw new ApiError(502, "AI service is currently unavailable.");
        }

        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content?.trim();
        if (!content) {
            logger.error(`[AI] Empty response from Groq (model: ${config.model})`);
            throw new ApiError(502, "AI service returned an empty response.");
        }
        return content;
    } catch (err) {
        if (err.name === "AbortError") {
            throw new ApiError(504, "AI request timed out. Please try again.");
        }
        if (err instanceof ApiError) throw err;
        logger.error(`[AI] Unexpected error: ${err.message}`);
        throw new ApiError(502, "AI service is currently unavailable.");
    } finally {
        clearTimeout(timeout);
    }
}

module.exports = { chatWithAI };
