const AuditLog = require("../models/AuditLog");
const logger = require("../middlewares/logger");
const { emitToAdmins } = require("../socket/socketEmitter");
const {
    getClientIp,
    parseUserAgent,
    inferModuleFromPath,
    inferActionFromMethod,
    getActorInfo,
    buildHumanSummary,
    translateErrorToHuman,
    redactSensitive,
} = require("../utils/auditFormatter");

const safeEmit = (event, payload) => {
    try {
        emitToAdmins(event, payload);
    } catch {
        // Socket may not be initialized in standalone scripts or tests
    }
};

const writeLog = async (entry) => {
    try {
        const doc = await AuditLog.create(entry);
        safeEmit("audit:new", doc);
        if (doc.severity === "critical") {
            safeEmit("audit:critical", doc);
        }
        return doc;
    } catch (err) {
        logger.error({ message: `AuditLog write failed: ${err.message}` });
        return null;
    }
};

const extractRequestMeta = (req) => {
    const ctx = req?.clientContext || {
        ipAddress: getClientIp(req),
        userAgent: req?.headers?.["user-agent"] || "",
        ...parseUserAgent(req?.headers?.["user-agent"] || ""),
    };
    const path = (req?.originalUrl || req?.url || "").split("?")[0];
    const routePattern = req?.route?.path ? `${req.baseUrl || ""}${req.route.path}` : path;
    const durationMs = req?._startTime ? Date.now() - req._startTime : 0;
    return {
        requestId: req?.requestId || "",
        method: req?.method || "",
        path,
        routePattern,
        durationMs,
        ...ctx,
    };
};

const logEvent = (req, options = {}) => {
    if (req) req._auditLogged = true;
    const actor = getActorInfo(req);
    const meta = extractRequestMeta(req);
    const mod = options.module || inferModuleFromPath(meta.path);
    const action = options.action || inferActionFromMethod(meta.method, meta.path);
    const targetLabel = options.targetLabel || req?.body?.title || req?.body?.name || req?.body?.email || "";

    const summary =
        options.summary ||
        buildHumanSummary({
            actorName: actor.actorName,
            actorRole: actor.actorRole,
            action,
            module: mod,
            targetLabel,
            method: meta.method,
            path: meta.path,
        });

    const entry = {
        summary,
        module: mod,
        action,
        severity: options.severity || (action === "DELETE" || action === "ROLE_CHANGE" ? "warning" : "info"),
        status: options.status || "success",
        ...actor,
        targetId: options.targetId ? String(options.targetId) : req?.params?.id || null,
        targetLabel: String(targetLabel || "").slice(0, 140),
        changes: Array.isArray(options.changes) ? redactSensitive(options.changes) : [],
        ...meta,
        statusCode: options.statusCode || 200,
        errorTitle: options.errorTitle || "",
        errorReason: options.errorReason || "",
        errorCode: options.errorCode ? String(options.errorCode) : "",
    };

    return writeLog(entry);
};

const logSuccessFromRequest = (req, statusCode = 200) => {
    const path = (req?.originalUrl || req?.url || "").split("?")[0];
    const action = inferActionFromMethod(req?.method, path);
    const targetLabel = req?.body?.title || req?.body?.name || req?.body?.subject || req?.body?.email || "";
    return logEvent(req, {
        action,
        status: "success",
        statusCode,
        targetLabel,
    });
};

const logErrorFromRequest = (req, err, statusCode = 500, fallbackMessage = "") => {
    if (!req) return null;
    const path = (req.originalUrl || req.url || "").split("?")[0];
    if (!path.startsWith("/api")) return null;

    req._auditLogged = true;
    const actor = getActorInfo(req);
    const meta = extractRequestMeta(req);
    const mod = inferModuleFromPath(path);
    const translated = translateErrorToHuman(err, req, statusCode, fallbackMessage);

    return writeLog({
        summary: translated.summary,
        module: mod,
        action: translated.action,
        severity: translated.severity,
        status: "failed",
        ...actor,
        targetId: req?.params?.id || null,
        targetLabel: req?.body?.title || req?.body?.email || "",
        changes: [],
        ...meta,
        statusCode,
        errorTitle: translated.errorTitle,
        errorReason: translated.errorReason,
        errorCode: err?.code ? String(err.code) : String(statusCode),
    });
};

const listLogs = async (query = {}) => {
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const filter = {};
    if (query.module) filter.module = query.module;
    if (query.status) filter.status = query.status;
    if (query.severity) filter.severity = query.severity;
    if (query.action) filter.action = query.action;

    if (query.startDate || query.endDate) {
        filter.createdAt = {};
        if (query.startDate) filter.createdAt.$gte = new Date(query.startDate);
        if (query.endDate) {
            const end = new Date(query.endDate);
            end.setHours(23, 59, 59, 999);
            filter.createdAt.$lte = end;
        }
    }

    if (query.search) {
        const regex = new RegExp(query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        filter.$or = [
            { summary: regex },
            { actorName: regex },
            { actorEmail: regex },
            { ipAddress: regex },
            { path: regex },
            { targetLabel: regex },
            { errorReason: regex },
        ];
    }

    const [logs, total] = await Promise.all([
        AuditLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        AuditLog.countDocuments(filter),
    ]);

    return {
        logs,
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
    };
};

const getStats = async () => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [total, today, failed, critical] = await Promise.all([
        AuditLog.countDocuments(),
        AuditLog.countDocuments({ createdAt: { $gte: startOfToday } }),
        AuditLog.countDocuments({ status: "failed" }),
        AuditLog.countDocuments({ severity: "critical" }),
    ]);

    return { total, today, failed, critical };
};

const getById = async (id) => {
    return AuditLog.findById(id).lean();
};

module.exports = {
    logEvent,
    logSuccessFromRequest,
    logErrorFromRequest,
    listLogs,
    getStats,
    getById,
};
