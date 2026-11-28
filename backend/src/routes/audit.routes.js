const express = require("express");
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/authorize");
const ROLES = require("../constants/roles");
const { getAll, getStats, getById } = require("../controllers/audit.controller");

const router = express.Router();

// Append-only: Admin read-only access
router.use(auth, authorize(ROLES.ADMIN));

router.get("/stats", getStats);
router.get("/", getAll);
router.get("/:id", getById);

module.exports = router;
