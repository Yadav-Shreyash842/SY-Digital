const auditService = require("../services/audit.service");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

const getAll = async (req, res, next) => {
    try {
        const result = await auditService.listLogs(req.query);
        return res.status(200).json(new ApiResponse(200, "Audit logs fetched successfully", result));
    } catch (error) {
        next(error);
    }
};

const getStats = async (req, res, next) => {
    try {
        const stats = await auditService.getStats();
        return res.status(200).json(new ApiResponse(200, "Audit log stats fetched successfully", stats));
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const log = await auditService.getById(req.params.id);
        if (!log) {
            return next(new ApiError(404, "Audit log entry not found"));
        }
        return res.status(200).json(new ApiResponse(200, "Audit log fetched successfully", log));
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAll,
    getStats,
    getById,
};
