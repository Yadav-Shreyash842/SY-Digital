const User = require("../models/User");
const hashPassword = require("../utils/hashPassword");
const comparePassword = require("../utils/comparePassword");
const generateToken = require("../utils/generateToken");
const ApiError = require("../utils/ApiError");
const crypto = require("crypto");

const { sendEmail } = require("./email.service");
const welcomeEmail = require("../emails/welcomeEmail");
const passwordResetEmail = require("../emails/passwordReset");
const passwordResetSuccessEmail = require("../emails/passwordResetSuccess");
const emailVerificationEmail = require("../emails/emailVerification");
const logger = require("../middlewares/logger");
const { emitToAdmins } = require("../socket/socketEmitter");

/**
 * Resolve the primary frontend base URL without trailing slashes.
 */
const getClientUrl = () => {
    const primary = (process.env.CLIENT_URL || "")
        .split(",")
        .map((url) => url.trim())
        .find(Boolean);
    return (primary || "http://localhost:5173").replace(/\/+$/, "");
};

// ==============================
// Register User
// ==============================
const registerUser = async (userData) => {
    const {
        firstName,
        lastName,
        email,
        password,
    } = userData;

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Check existing user
    const existingUser = await User.findOne({
        email: normalizedEmail,
    })
        .select("_id")
        .lean();

    if (existingUser) {
        throw new ApiError(409, "Email already exists");
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Generate email verification token upfront so saving the user is atomic
    const verifyToken = crypto.randomBytes(32).toString("hex");
    const hashedVerifyToken = crypto.createHash("sha256").update(verifyToken).digest("hex");

    // Create user
    const user = await User.create({
        firstName,
        lastName,
        email: normalizedEmail,
        password: hashedPassword,
        emailVerificationToken: hashedVerifyToken,
        emailVerificationExpires: Date.now() + 24 * 60 * 60 * 1000,
    });

    const clientUrl = getClientUrl();
    const verifyUrl = `${clientUrl}/verify-email?token=${verifyToken}&email=${encodeURIComponent(user.email)}`;

    // Send welcome email (fire-and-forget — don't block registration)
    sendEmail({
        to: user.email,
        subject: "Welcome to SY Digital",
        html: welcomeEmail(`${user.firstName} ${user.lastName}`),
    }).catch((error) => logger.error(`Welcome email failed: ${error.message}`));

    // Send verification email (fire-and-forget)
    sendEmail({
        to: user.email,
        subject: "Verify Your Email - SY Digital",
        html: emailVerificationEmail(`${user.firstName} ${user.lastName}`, verifyUrl),
    }).catch((error) => logger.error(`Verification email failed: ${error.message}`));

    // Notify admins (fire-and-forget)
    emitToAdmins("newUser", { user: user.toJSON() });

    return user.toJSON();
};

// ==============================
// Login User
// ==============================
const loginUser = async ({ email, password }) => {

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Find user
    const user = await User.findOne({
        email: normalizedEmail,
    }).select(
        "+password firstName lastName email role isVerified avatar googleId createdAt updatedAt"
    );

    if (!user) {
        throw new ApiError(401, "Invalid email or password");
    }

    // Compare password
    const isPasswordMatch = await comparePassword(
        password,
        user.password
    );

    if (!isPasswordMatch) {
        throw new ApiError(401, "Invalid email or password");
    }

    // Generate JWT
    const token = generateToken(user._id);

    // Convert document using schema transform
    const userResponse = user.toJSON();

    return {
        user: userResponse,
        token,
    };
};

// ==============================
// Forgot Password - Generate Reset Token
// ==============================
const forgotPassword = async (email) => {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
        // Don't reveal whether user exists
        return { message: "If an account exists with this email, a reset link has been sent." };
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save({ validateModifiedOnly: true });

    // Build reset URL
    const clientUrl = getClientUrl();
    const resetUrl = `${clientUrl}/reset-password?token=${resetToken}`;

    // Send email
    try {
        await sendEmail({
            to: user.email,
            subject: "Password Reset Request - SY Digital",
            html: passwordResetEmail(`${user.firstName} ${user.lastName}`, resetUrl),
        });
    } catch (error) {
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save({ validateModifiedOnly: true }).catch(() => {});
        logger.error(`Password reset email failed: ${error.message}`);
        throw new ApiError(502, "Failed to send reset email. Please verify email server credentials.");
    }

    return { message: "If an account exists with this email, a reset link has been sent." };
};

// ==============================
// Reset Password
// ==============================
const resetPassword = async (token, newPassword) => {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
        throw new ApiError(400, "Invalid or expired reset token");
    }

    // Hash new password
    user.password = await hashPassword(newPassword);
    user.passwordChangedAt = new Date();
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateModifiedOnly: true });

    // Send confirmation email
    try {
        await sendEmail({
            to: user.email,
            subject: "Password Updated - SY Digital",
            html: passwordResetSuccessEmail(`${user.firstName} ${user.lastName}`),
        });
    } catch (error) {
        logger.error(`Password reset success email failed: ${error.message}`);
    }

    return { message: "Password updated successfully" };
};

// ==============================
// Update Profile
// ==============================
const updateProfile = async (userId, updateData) => {
    const allowedFields = ["firstName", "lastName", "phone", "avatar", "notificationPrefs"];
    const updates = {};

    for (const field of allowedFields) {
        if (updateData[field] !== undefined) {
            updates[field] = updateData[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        throw new ApiError(400, "No valid fields to update");
    }

    const user = await User.findByIdAndUpdate(
        userId,
        { $set: updates },
        { new: true, runValidators: true }
    );

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return user.toJSON();
};

// ==============================
// Change Password
// ==============================
const changePassword = async (userId, currentPassword, newPassword) => {
    const user = await User.findById(userId).select("+password");
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
        throw new ApiError(400, "Current password is incorrect");
    }

    user.password = await hashPassword(newPassword);
    user.passwordChangedAt = new Date();
    await user.save({ validateModifiedOnly: true });

    return { message: "Password changed successfully" };
};

// ==============================
// Send Verification Email
// ==============================
const sendVerificationEmail = async (user) => {
    const token = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    user.emailVerificationToken = hashedToken;
    user.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    await user.save({ validateModifiedOnly: true });

    const clientUrl = getClientUrl();
    const verifyUrl = `${clientUrl}/verify-email?token=${token}&email=${encodeURIComponent(user.email)}`;

    try {
        await sendEmail({
            to: user.email,
            subject: "Verify Your Email - SY Digital",
            html: emailVerificationEmail(`${user.firstName} ${user.lastName}`, verifyUrl),
        });
    } catch (error) {
        logger.error(`Verification email failed for ${user.email}: ${error.message}`);
        throw new ApiError(502, "Failed to send verification email. Please check email server configuration.");
    }

    return { message: "Verification email sent successfully" };
};

// ==============================
// Resend Verification Email
// ==============================
const resendVerificationEmail = async (email) => {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
        throw new ApiError(404, "No account found with this email");
    }

    if (user.isVerified) {
        throw new ApiError(400, "Email is already verified");
    }

    return await sendVerificationEmail(user);
};

// ==============================
// Verify Email
// ==============================
const verifyEmail = async (token) => {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
        emailVerificationToken: hashedToken,
        emailVerificationExpires: { $gt: Date.now() },
    });

    if (!user) {
        throw new ApiError(400, "Invalid or expired verification token");
    }

    user.isVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save({ validateModifiedOnly: true });

    return { message: "Email verified successfully" };
};

module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    updateProfile,
    changePassword,
    sendVerificationEmail,
    resendVerificationEmail,
    verifyEmail,
};