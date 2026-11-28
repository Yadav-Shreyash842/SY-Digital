const crypto = require("crypto");
const { getClientIp, parseUserAgent } = require("../utils/auditFormatter");
const auditService = require("../services/audit.service");

const IGNORED_PREFIXES = ["/health", "/api/track", "/api/docs", "/api/admin/audit-logs"];
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function requestContext(req, res, next) {
    req.requestId = crypto.randomUUID();
    req._startTime = Date.now();

    const ua = req.headers["user-agent"] || "";
    const parsed = parseUserAgent(ua);

    req.clientContext = {
        ipAddress: getClientIp(req),
        userAgent: ua,
        browser: parsed.browser,
        os: parsed.os,
        deviceType: parsed.deviceType,
    };

    res.on("finish", () => {
        if (req._auditLogged) return;
        const url = (req.originalUrl || req.url || "").split("?")[0];
        if (!url.startsWith("/api")) return;
        if (IGNORED_PREFIXES.some((prefix) => url.startsWith(prefix))) return;
        if (!MUTATING_METHODS.has(req.method)) return;
        if (res.statusCode >= 400) return;

        auditService.logSuccessFromRequest(req, res.statusCode);
    });

    next();
}

module.exports = requestContext;
