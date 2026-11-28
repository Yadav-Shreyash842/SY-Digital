const mongoose = require("mongoose");

const changeSchema = new mongoose.Schema(
    {
        field: { type: String, required: true },
        before: { type: mongoose.Schema.Types.Mixed, default: null },
        after: { type: mongoose.Schema.Types.Mixed, default: null },
    },
    { _id: false }
);

const auditLogSchema = new mongoose.Schema(
    {
        summary: {
            type: String,
            required: true,
            trim: true,
        },
        module: {
            type: String,
            required: true,
            default: "system",
            index: true,
        },
        action: {
            type: String,
            required: true,
            default: "EVENT",
            index: true,
        },
        severity: {
            type: String,
            enum: ["info", "warning", "critical"],
            default: "info",
            index: true,
        },
        status: {
            type: String,
            enum: ["success", "failed"],
            default: "success",
            index: true,
        },
        actorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
            index: true,
        },
        actorName: {
            type: String,
            default: "System / Guest",
        },
        actorEmail: {
            type: String,
            default: "",
        },
        actorRole: {
            type: String,
            default: "guest",
        },
        targetId: {
            type: String,
            default: null,
        },
        targetLabel: {
            type: String,
            default: "",
        },
        changes: {
            type: [changeSchema],
            default: [],
        },
        requestId: {
            type: String,
            default: "",
        },
        method: {
            type: String,
            default: "",
        },
        path: {
            type: String,
            default: "",
        },
        routePattern: {
            type: String,
            default: "",
        },
        statusCode: {
            type: Number,
            default: 200,
        },
        durationMs: {
            type: Number,
            default: 0,
        },
        ipAddress: {
            type: String,
            default: "Unknown",
        },
        userAgent: {
            type: String,
            default: "",
        },
        browser: {
            type: String,
            default: "Unknown",
        },
        os: {
            type: String,
            default: "Unknown",
        },
        deviceType: {
            type: String,
            default: "Desktop",
        },
        errorTitle: {
            type: String,
            default: "",
        },
        errorReason: {
            type: String,
            default: "",
        },
        errorCode: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ module: 1, createdAt: -1 });
auditLogSchema.index({ status: 1, severity: 1, createdAt: -1 });
auditLogSchema.index({ actorId: 1, createdAt: -1 });

module.exports = mongoose.model("AuditLog", auditLogSchema);
