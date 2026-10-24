const rateLimit = require("express-rate-limit");

// General global rate limiter (browsing / read endpoints)
const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500,                 // 500 requests per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// Admin dashboard actions
const adminLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000,                // 1000 requests per IP for admin
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// Strict limiter for authentication endpoints (login, register, reset password)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10,                  // 10 attempts per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many authentication attempts. Please try again in 15 minutes."
    }
});

// Public form submissions (contact form, meeting booking, project requests)
const publicFormLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 15,                  // 15 submissions per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many submissions from this IP. Please try again in 15 minutes."
    }
});

// Public AI chat endpoint
const aiChatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 25,                  // 25 messages per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "AI message limit reached. Please wait a few minutes before chatting again."
    }
});

module.exports = rateLimiter;
module.exports.rateLimiter = rateLimiter;
module.exports.adminLimiter = adminLimiter;
module.exports.authLimiter = authLimiter;
module.exports.publicFormLimiter = publicFormLimiter;
module.exports.aiChatLimiter = aiChatLimiter;