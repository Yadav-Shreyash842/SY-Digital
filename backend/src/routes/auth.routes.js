const express = require("express");
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/authorize");
const ROLES = require("../constants/roles");
const { authLimiter } = require("../middlewares/rateLimiter");

const router = express.Router();

const {
    register,
    login,
    getProfile,
    forgotPassword,
    resetPassword,
    updateProfile,
    changePassword,
    sendVerification,
    verifyEmail,
} = require("../controllers/auth.controller");

const {
    registerValidator,
    loginValidator,
    forgotPasswordValidator,
    resetPasswordValidator,
    updateProfileValidator,
    changePasswordValidator,
    sendVerificationValidator,
    verifyEmailValidator,
} = require("../validators/auth.validator");

const validate = require("../middlewares/validate");

// Register (rate limited to prevent mass account creation)
router.post(
    "/register",
    authLimiter,
    registerValidator,
    validate,
    register
);

// Login (rate limited to prevent brute force & credential stuffing)
router.post(
    "/login",
    authLimiter,
    loginValidator,
    validate,
    login
);

// Profile
router.get(
    "/profile",
    auth,
    getProfile
);

// Update profile
router.patch(
    "/profile",
    auth,
    updateProfileValidator,
    validate,
    updateProfile
);

// Change password
router.patch(
    "/change-password",
    auth,
    changePasswordValidator,
    validate,
    changePassword
);

// Forgot password (rate limited to prevent email bombing)
router.post(
    "/forgot-password",
    authLimiter,
    forgotPasswordValidator,
    validate,
    forgotPassword
);

// Reset password
router.post(
    "/reset-password",
    authLimiter,
    resetPasswordValidator,
    validate,
    resetPassword
);

// Send verification email
router.post(
    "/send-verification",
    authLimiter,
    sendVerificationValidator,
    validate,
    sendVerification
);

// Verify email
router.post(
    "/verify-email",
    verifyEmailValidator,
    validate,
    verifyEmail
);

// Admin verification test
router.get(
    "/admin-test",
    auth,
    authorize(ROLES.ADMIN),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome Admin"
        });
    }
);

module.exports = router;