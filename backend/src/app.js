const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const rateLimiter = require("./middlewares/rateLimiter");
const { adminLimiter } = require("./middlewares/rateLimiter");
const hpp = require("hpp");
const cookieParser = require("cookie-parser");
const mongoSanitize = require("express-mongo-sanitize");
const errorHandler = require("./middlewares/errorHandler");
const authRoutes = require("./routes/auth.routes");
const uploadRoutes = require("./routes/upload.routes");
const serviceRoutes = require("./routes/service.routes");
const projectRoutes = require("./routes/project.routes");
const blogRoutes = require("./routes/blog.routes");
const meetingRoutes = require("./routes/meeting.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const paymentRoutes = require("./routes/payment.routes");
const reviewRoutes = require("./routes/review.routes");
const messageRoutes = require("./routes/message.routes");
const notificationRoutes = require("./routes/notification.routes");
const userRoutes = require("./routes/user.routes");
const clientRoutes = require("./routes/client.routes");
const projectRequestRoutes = require("./routes/projectRequest.routes");
const aiRoutes = require("./routes/ai.routes");
const ApiError = require("./utils/ApiError");
const trackRoutes = require("./routes/track.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const settingRoutes = require("./routes/setting.routes");
const mediaRoutes = require("./routes/media.routes");
const roleRoutes = require("./routes/role.routes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const app = express();

// Trust reverse proxy (Render / Vercel / Nginx) so rate limiting uses client IP
app.set("trust proxy", 1);

// Security Headers
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        crossOriginEmbedderPolicy: false,
        contentSecurityPolicy: false,
    })
);

// Compression
app.use(compression());

// Cookie Parser
app.use(cookieParser());

// CORS Configuration
const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

if (process.env.NODE_ENV !== "production") {
    allowedOrigins.push(
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000"
    );
}

const isOriginAllowed = (origin) => {
    if (!origin) return true;
    if (allowedOrigins.includes(origin)) return true;
    // Allow project-specific Vercel preview & production deployments
    if (/^https:\/\/([a-z0-9-]+\.)?sy-digital[a-z0-9-]*\.vercel\.app$/.test(origin)) {
        return true;
    }
    // Allow local LAN IPs in development mode
    if (process.env.NODE_ENV !== "production" && /^https?:\/\/(\d{1,3}\.){3}\d{1,3}(:\d+)?$/.test(origin)) {
        return true;
    }
    return false;
};

app.use(cors({
    origin: (origin, callback) => {
        if (isOriginAllowed(origin)) {
            return callback(null, true);
        }
        callback(null, false);
    },
    credentials: true,
}));

// Global Rate Limiter
app.use(rateLimiter);

// Body Parsers
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// NoSQL Query Injection Sanitization (must run after body parsers)
app.use(mongoSanitize());

// HTTP Parameter Pollution Protection (must run after body parsers)
app.use(hpp());

// Logging
app.use(morgan("dev"));

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SY Digital Backend is running successfully",
    });
});

// Swagger Docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/track", trackRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/admin/dashboard", adminLimiter, dashboardRoutes);
app.use("/api/admin/analytics", adminLimiter, analyticsRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/payments", adminLimiter, paymentRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/notifications", adminLimiter, notificationRoutes);
app.use("/api/users", adminLimiter, userRoutes);
app.use("/api/project-requests", projectRequestRoutes);
app.use("/api/reviews", adminLimiter, reviewRoutes);
app.use("/api/settings", adminLimiter, settingRoutes);
app.use("/api/media", adminLimiter, mediaRoutes);
app.use("/api/roles", adminLimiter, roleRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/ai", aiRoutes);

// 404 Handler
app.use((req, res, next) => {
    next(new ApiError(404, "Route not found"));
});

app.use(errorHandler);

module.exports = app;