const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/authorize");
const ROLES = require("../constants/roles");
const { createPublic, getAll, getById, updateStatus } = require("../controllers/projectRequest.controller");
const { publicFormLimiter } = require("../middlewares/rateLimiter");

// Public route (rate limited to prevent spam)
router.post("/public", publicFormLimiter, createPublic);

// Admin routes
router.get("/", auth, authorize(ROLES.ADMIN), getAll);
router.get("/:id", auth, authorize(ROLES.ADMIN), getById);
router.patch("/:id/status", auth, authorize(ROLES.ADMIN), updateStatus);

module.exports = router;
