const SENSITIVE_KEYS = new Set([
    "password",
    "confirmpassword",
    "currentpassword",
    "newpassword",
    "token",
    "accesstoken",
    "refreshtoken",
    "otp",
    "secret",
    "apikey",
    "authorization",
    "cookie",
    "cvv",
    "cardnumber",
    "resetpasswordtoken",
]);

function redactSensitive(value, depth = 0) {
    if (depth > 4 || value === null || value === undefined) return value;
    if (Array.isArray(value)) {
        return value.slice(0, 20).map((item) => redactSensitive(item, depth + 1));
    }
    if (typeof value === "object") {
        const result = {};
        for (const [k, v] of Object.entries(value)) {
            if (SENSITIVE_KEYS.has(k.toLowerCase())) {
                result[k] = "[REDACTED]";
            } else {
                result[k] = redactSensitive(v, depth + 1);
            }
        }
        return result;
    }
    if (typeof value === "string" && value.length > 300) {
        return value.slice(0, 300) + "...";
    }
    return value;
}

function getClientIp(req) {
    if (!req) return "Unknown";
    const forwarded = req.headers?.["x-forwarded-for"];
    let ip =
        (typeof forwarded === "string" && forwarded.split(",")[0].trim()) ||
        req.headers?.["x-real-ip"] ||
        req.ip ||
        req.socket?.remoteAddress ||
        "Unknown";

    if (typeof ip === "string" && ip.startsWith("::ffff:")) {
        ip = ip.slice(7);
    }
    if (ip === "::1") ip = "127.0.0.1";
    return ip;
}

function parseUserAgent(ua = "") {
    if (!ua) return { browser: "Unknown", os: "Unknown", deviceType: "Unknown" };

    let deviceType = "Desktop";
    if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) {
        deviceType = "Mobile";
    } else if (/ipad|tablet|android(?!.*mobile)/i.test(ua)) {
        deviceType = "Tablet";
    } else if (/postman|curl|insomnia|axios|node-fetch|bot/i.test(ua)) {
        deviceType = "API Client";
    }

    let browser = "Unknown";
    if (/edg\//i.test(ua)) browser = "Edge";
    else if (/chrome|crios/i.test(ua)) browser = "Chrome";
    else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
    else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = "Safari";
    else if (/postman/i.test(ua)) browser = "Postman";
    else if (/curl/i.test(ua)) browser = "cURL";

    let os = "Unknown";
    if (/windows/i.test(ua)) os = "Windows";
    else if (/android/i.test(ua)) os = "Android";
    else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
    else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
    else if (/linux/i.test(ua)) os = "Linux";

    return { browser, os, deviceType };
}

function inferModuleFromPath(path = "") {
    const clean = path.split("?")[0].toLowerCase();
    const parts = clean.replace(/^\/api\/(admin\/)?/, "").split("/").filter(Boolean);
    const first = parts[0] || "system";
    const map = {
        auth: "auth",
        projects: "projects",
        "project-requests": "project-requests",
        blogs: "blogs",
        services: "services",
        meetings: "meetings",
        payments: "payments",
        messages: "messages",
        notifications: "notifications",
        users: "users",
        roles: "roles",
        settings: "settings",
        media: "media",
        reviews: "reviews",
        upload: "media",
        analytics: "analytics",
        dashboard: "dashboard",
        client: "client",
        ai: "ai",
        "audit-logs": "audit-logs",
    };
    return map[first] || first;
}

function inferActionFromMethod(method = "GET", path = "") {
    const lower = path.toLowerCase();
    if (lower.includes("/login")) return "LOGIN";
    if (lower.includes("/logout")) return "LOGOUT";
    if (lower.includes("/register")) return "REGISTER";
    if (lower.includes("/forgot-password") || lower.includes("/reset-password")) return "PASSWORD_RESET";
    if (lower.includes("/export")) return "EXPORT";
    if (lower.includes("/bulk")) return "BULK_UPDATE";
    if (method === "POST") return "CREATE";
    if (method === "PUT" || method === "PATCH") return "UPDATE";
    if (method === "DELETE") return "DELETE";
    return "VIEW";
}

function getActorInfo(req) {
    if (req?.user) {
        const fullName = `${req.user.firstName || ""} ${req.user.lastName || ""}`.trim();
        return {
            actorId: req.user._id || req.user.id || null,
            actorName: fullName || req.user.email || "Authenticated User",
            actorEmail: req.user.email || "",
            actorRole: req.user.role || "user",
        };
    }
    const bodyEmail = req?.body?.email;
    return {
        actorId: null,
        actorName: bodyEmail ? `Guest (${bodyEmail})` : "Guest / Unauthenticated",
        actorEmail: bodyEmail || "",
        actorRole: "guest",
    };
}

function buildHumanSummary({ actorName, actorRole, action, module, targetLabel, method, path }) {
    const roleLabel = actorRole && actorRole !== "guest" ? ` (${actorRole})` : "";
    const target = targetLabel ? ` "${targetLabel}"` : "";
    const modLabel = module.replace(/-/g, " ");

    switch (action) {
        case "LOGIN":
            return `${actorName}${roleLabel} signed in successfully.`;
        case "LOGIN_FAILED":
            return `Failed sign-in attempt for ${actorName}.`;
        case "LOGOUT":
            return `${actorName}${roleLabel} signed out.`;
        case "REGISTER":
            return `New account registered for ${actorName}.`;
        case "PASSWORD_RESET":
            return `${actorName} requested or completed a password reset.`;
        case "CREATE":
            return `${actorName}${roleLabel} created a new ${modLabel} record${target}.`;
        case "UPDATE":
            return `${actorName}${roleLabel} updated ${modLabel}${target}.`;
        case "DELETE":
            return `${actorName}${roleLabel} deleted ${modLabel}${target}.`;
        case "BULK_UPDATE":
            return `${actorName}${roleLabel} performed a bulk action in ${modLabel}.`;
        case "EXPORT":
            return `${actorName}${roleLabel} exported ${modLabel} data.`;
        default:
            return `${actorName}${roleLabel} performed ${method} on ${path}.`;
    }
}

function translateErrorToHuman(err, req, statusCode, fallbackMessage) {
    const actor = getActorInfo(req);
    const mod = inferModuleFromPath(req?.originalUrl || req?.url || "");
    const path = (req?.originalUrl || req?.url || "").split("?")[0];

    let errorTitle = "Request Failed";
    let errorReason = fallbackMessage || err?.message || "An unexpected error occurred.";
    let severity = statusCode >= 500 ? "critical" : "warning";
    let action = inferActionFromMethod(req?.method, path);

    if (path.includes("/login") && (statusCode === 400 || statusCode === 401)) {
        action = "LOGIN_FAILED";
        errorTitle = "Failed Sign-In Attempt";
        errorReason = fallbackMessage || "Invalid email or password.";
        severity = "warning";
    } else if (err?.name === "ValidationError") {
        errorTitle = "Validation Error";
        errorReason = `Submitted invalid data: ${fallbackMessage}`;
        severity = "info";
    } else if (err?.name === "CastError") {
        errorTitle = "Invalid Resource ID";
        errorReason = "The requested record ID format is invalid.";
        severity = "info";
    } else if (err?.code === 11000) {
        errorTitle = "Duplicate Record";
        const field = err.keyValue ? Object.keys(err.keyValue)[0] : "field";
        errorReason = `A record with this ${field} already exists.`;
        severity = "info";
    } else if (err?.name === "JsonWebTokenError" || err?.name === "TokenExpiredError") {
        errorTitle = "Authentication Token Rejected";
        errorReason = err.name === "TokenExpiredError" ? "Session token expired." : "Invalid authentication token.";
        severity = "warning";
    } else if (statusCode === 401) {
        errorTitle = "Unauthorized Access";
        errorReason = "Authentication required or session expired.";
        severity = "warning";
    } else if (statusCode === 403) {
        action = "ACCESS_DENIED";
        errorTitle = "Permission Denied";
        errorReason = `${actor.actorName} (${actor.actorRole}) tried to access restricted resource ${path}.`;
        severity = "critical";
    } else if (statusCode === 404) {
        errorTitle = "Resource Not Found";
        errorReason = `Requested endpoint or record (${path}) was not found.`;
        severity = "info";
    } else if (statusCode === 429) {
        errorTitle = "Rate Limit Exceeded";
        errorReason = `Too many requests from IP ${getClientIp(req)} on ${path}.`;
        severity = "warning";
    } else if (statusCode >= 500) {
        errorTitle = "Server Error";
        errorReason = "An internal server error occurred while processing this request. Check server error.log for stack details.";
        severity = "critical";
    }

    const summary = `${errorTitle} in ${mod.replace(/-/g, " ")} — ${errorReason}`;
    return { errorTitle, errorReason, severity, action, summary };
}

function computeDiff(beforeObj = {}, afterObj = {}, fields = null) {
    if (!beforeObj || !afterObj) return [];
    const keys = fields || Object.keys(afterObj);
    const changes = [];
    for (const key of keys) {
        if (key === "_id" || key === "__v" || key === "updatedAt" || key === "createdAt") continue;
        const bVal = beforeObj[key];
        const aVal = afterObj[key];
        if (JSON.stringify(bVal) !== JSON.stringify(aVal)) {
            changes.push({
                field: key,
                before: SENSITIVE_KEYS.has(key.toLowerCase()) ? "[REDACTED]" : redactSensitive(bVal),
                after: SENSITIVE_KEYS.has(key.toLowerCase()) ? "[REDACTED]" : redactSensitive(aVal),
            });
        }
    }
    return changes;
}

module.exports = {
    redactSensitive,
    getClientIp,
    parseUserAgent,
    inferModuleFromPath,
    inferActionFromMethod,
    getActorInfo,
    buildHumanSummary,
    translateErrorToHuman,
    computeDiff,
};
