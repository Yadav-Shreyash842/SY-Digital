const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate");
const { aiChatValidator } = require("../validators/ai.validator");
const { chat } = require("../controllers/ai.controller");
const { aiChatLimiter } = require("../middlewares/rateLimiter");

// Rate-limited AI chat endpoint to protect Groq quota
router.post("/chat", aiChatLimiter, aiChatValidator, validate, chat);

module.exports = router;
