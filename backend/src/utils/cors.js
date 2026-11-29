const getAllowedOrigins = () => {
    const allowedOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);

    // Always allow the primary custom domain
    allowedOrigins.push("https://sy-digital.dev", "https://www.sy-digital.dev");

    if (process.env.NODE_ENV !== "production") {
        allowedOrigins.push(
            "http://localhost:5173",
            "http://localhost:3000",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:3000"
        );
    }

    return allowedOrigins;
};

/**
 * Validate whether a request or socket Origin header is permitted by CORS.
 */
const isOriginAllowed = (origin, allowedOrigins = getAllowedOrigins()) => {
    if (!origin) return true;
    if (allowedOrigins.includes(origin)) return true;

    // Allow project-specific Vercel, Cloudflare Pages, and Cloudflare Workers deployments
    if (
        /^https:\/\/([a-z0-9-]+\.)?sy-digital[a-z0-9-]*\.vercel\.app$/.test(origin) ||
        /^https:\/\/([a-z0-9-]+\.)?sy-digital[a-z0-9-]*\.pages\.dev$/.test(origin) ||
        /^https:\/\/([a-z0-9-]+-)?sy-digital[a-z0-9-]*\.[a-z0-9-]+\.workers\.dev$/.test(origin)
    ) {
        return true;
    }

    // Allow local loopback and LAN IPs only in non-production mode
    if (process.env.NODE_ENV !== "production") {
        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return true;
        }
        if (/^https?:\/\/(\d{1,3}\.){3}\d{1,3}(:\d+)?$/.test(origin)) {
            return true;
        }
    }

    return false;
};

module.exports = {
    getAllowedOrigins,
    isOriginAllowed,
};
