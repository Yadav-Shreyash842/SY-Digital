const cloudinary = require("../config/cloudinary");
const Media = require("../models/Media");
const ApiError = require("../utils/ApiError");
const logger = require("../middlewares/logger");
const streamifier = require("streamifier");

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Uploads a buffer to Cloudinary using streamifier and upload_stream
 * to prevent Out-Of-Memory (OOM) heap crashes from base64 string allocations.
 */
const uploadStreamToCloudinary = (buffer, options = {}) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
            if (error) {
                return reject(error);
            }
            resolve(result);
        });

        streamifier.createReadStream(buffer).pipe(stream);
    });
};

const saveMediaRecord = async ({ result, type, originalName, createdBy }) => {
    try {
        const media = await Media.create({
            publicId: result.publicId,
            url: result.url,
            originalName: originalName || "",
            type,
            format: result.format || "",
            bytes: result.bytes || 0,
            width: result.width || 0,
            height: result.height || 0,
            duration: result.duration || 0,
            createdBy,
        });

        result._id = media._id;
        result.mediaId = media._id;
    } catch (error) {
        logger.warn(`[Media] Failed to save media record: ${error.message}`);
    }

    return result;
};

// ─── Service Functions ────────────────────────────────────────────────────────

const uploadImageService = async (file, meta = {}) => {
    if (!file || !file.buffer) {
        throw new ApiError(400, "Image file is required.");
    }

    try {
        const result = await uploadStreamToCloudinary(file.buffer, {
            folder: "sy-digital/images",
            resource_type: "image",
        });

        const payload = {
            publicId: result.public_id,
            url: result.secure_url,
            width: result.width,
            height: result.height,
            format: result.format,
            bytes: result.bytes,
        };

        return await saveMediaRecord({
            result: payload,
            type: "image",
            originalName: meta.originalName,
            createdBy: meta.createdBy,
        });

    } catch (error) {
        if (error instanceof ApiError) throw error;

        logger.error(`[Upload] Image upload failed: ${error.message}`);
        throw new ApiError(502, "Image upload failed. Please try again.");
    }
};

const uploadVideoService = async (
    file,
    meta = {}
) => {
    if (!file || !file.buffer) {
        throw new ApiError(400, "Video file is required.");
    }

    try {
        const result = await uploadStreamToCloudinary(file.buffer, {
            folder: "sy-digital/videos",
            resource_type: "video",
        });

        const payload = {
            publicId: result.public_id,
            url: result.secure_url,
            duration: result.duration,
            format: result.format,
            bytes: result.bytes,
        };

        return await saveMediaRecord({
            result: payload,
            type: "video",
            originalName: meta.originalName,
            createdBy: meta.createdBy,
        });

    } catch (error) {
        if (error instanceof ApiError) throw error;

        logger.error(`[Upload] Video upload failed: ${error.message}`);
        throw new ApiError(502, "Video upload failed. Please try again.");
    }
};

module.exports = {
    uploadImageService,
    uploadVideoService,
};
