const mongoose = require("mongoose");
const Project = require("../models/Project");
const slugify = require("../helpers/slugify");
const ApiError = require("../utils/ApiError");
const createMemoryCache = require("../utils/memoryCache");

const assertValidProjectId = (projectId) => {
    if (!mongoose.isValidObjectId(projectId)) {
        throw new ApiError(400, "Invalid project ID");
    }
};
const PROJECT_SELECT = [
    "title",
    "tagline",
    "slug",
    "shortDescription",
    "description",
    "challenge",
    "solution",
    "category",
    "clientName",
    "role",
    "technologies",
    "highlights",
    "features",
    "metrics",
    "architecture",
    "images",
    "video",
    "githubUrl",
    "liveUrl",
    "completionDate",
    "isFeatured",
    "isMainFeatured",
    "featuredOrder",
    "revenue",
    "status",
    "createdBy",
    "createdAt",
    "updatedAt",
].join(" ");

const FEATURED_SELECT = [
    "title",
    "tagline",
    "slug",
    "shortDescription",
    "category",
    "clientName",
    "role",
    "technologies",
    "metrics",
    "images",
    "liveUrl",
    "githubUrl",
    "isFeatured",
    "isMainFeatured",
    "featuredOrder",
    "completionDate",
    "createdAt",
].join(" ");

const FEATURED_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes (invalidated on writes)
const featuredCache = createMemoryCache(FEATURED_CACHE_TTL_MS);

const clearFeaturedCache = () => featuredCache.clear();

const MAX_LIMIT = 100;

const escapeRegex = (value = "") => {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const parsePage = (value) => {
    const parsed = Number.parseInt(value, 10);

    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
};

const parseLimit = (value) => {
    const parsed = Number.parseInt(value, 10);

    if (!Number.isFinite(parsed) || parsed <= 0) {
        return 10;
    }

    return Math.min(parsed, MAX_LIMIT);
};

const parseBoolean = (value) => {
    if (value === true || value === "true") {
        return true;
    }

    if (value === false || value === "false") {
        return false;
    }

    return null;
};

const buildProjectFilter = (query = {}) => {
    const filter = {};

    if (query.search) {
        const search = escapeRegex(query.search.trim());

        if (search) {
            filter.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    clientName: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    shortDescription: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    description: {
                        $regex: search,
                        $options: "i",
                    },
                },
            ];
        }
    }

    if (query.category) {
        filter.category = query.category;
    }

    if (query.status) {
        filter.status = query.status;
    }

    const featured = parseBoolean(query.featured);

    if (featured !== null) {
        filter.isFeatured = featured;
    }

    if (query.startDate || query.endDate) {
        filter.createdAt = {};

        if (query.startDate) {
            const startDate = new Date(query.startDate);

            if (!Number.isNaN(startDate.getTime())) {
                filter.createdAt.$gte = startDate;
            }
        }

        if (query.endDate) {
            const endDate = new Date(query.endDate);

            if (!Number.isNaN(endDate.getTime())) {
                filter.createdAt.$lte = endDate;
            }
        }

        if (Object.keys(filter.createdAt).length === 0) {
            delete filter.createdAt;
        }
    }

    return filter;
};

const buildProjectSort = (sortKey) => {
    switch (sortKey) {
        case "title":
            return { title: 1 };

        case "oldest":
            return { createdAt: 1 };

        case "updated":
            return { updatedAt: -1 };

        case "completed":
            return { completionDate: -1 };

        case "newest":
        default:
            return { isMainFeatured: -1, featuredOrder: 1, createdAt: -1 };
    }
};

const deriveShortDescription = (description = "") => {
    const clean = String(description).replace(/\s+/g, " ").trim();
    if (clean.length <= 250) return clean;
    return `${clean.slice(0, 247).trimEnd()}...`;
};

const createProject = async (projectData, userId) => {

    const baseSlug = slugify(projectData.title);

    let slug = baseSlug;
    let counter = 1;

    while (await Project.findOne({ slug }).select("_id").lean()) {
        slug = `${baseSlug}-${counter}`;
        counter++;
    }

    const sanitizedData = { ...projectData };
    if (!sanitizedData.shortDescription || !String(sanitizedData.shortDescription).trim()) {
        sanitizedData.shortDescription = deriveShortDescription(sanitizedData.description);
    }
    if (!sanitizedData.completionDate) {
        delete sanitizedData.completionDate;
    }

    const project = await Project.create({
        ...sanitizedData,
        slug,
        createdBy: userId,
    });

    clearFeaturedCache();

    return project;
};


const getAllProjects = async (query) => {

    const page = parsePage(query.page);
    const limit = parseLimit(query.limit);
    const skip = (page - 1) * limit;
    const filter = buildProjectFilter(query);
    const sort = buildProjectSort(query.sort);

    const [totalItems, projects] = await Promise.all([
        Project.countDocuments(filter),
        Project.find(filter)
            .select(PROJECT_SELECT)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean(),
    ]);

    return {

        projects,

        pagination: {

            page,

            limit,

            totalItems,

            totalPages: Math.max(1, Math.ceil(totalItems / limit)),

        },

    };

};


const getProjectBySlug = async (slug) => {

    const project = await Project.findOne({
        slug,
    })
        .select(PROJECT_SELECT)
        .lean();

    if (!project) {
        throw new ApiError(
            404,
            "Project not found"
        );
    }

    return project;

};

const updateProject = async (projectId, updateData) => {

    assertValidProjectId(projectId);

    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(
            404,
            "Project not found"
        );
    }

    // Update Slug if Title Changes
    if (
        updateData.title &&
        updateData.title !== project.title
    ) {

        const slug = slugify(updateData.title);

        const existingProject = await Project.findOne({
            slug,
            _id: { $ne: projectId },
        })
            .select("_id")
            .lean();

        if (existingProject) {
            throw new ApiError(
                409,
                "Project title already exists"
            );
        }

        updateData.slug = slug;
    }

    const allowedFields = [
        "title",
        "tagline",
        "shortDescription",
        "description",
        "challenge",
        "solution",
        "category",
        "clientName",
        "role",
        "technologies",
        "highlights",
        "features",
        "metrics",
        "architecture",
        "images",
        "video",
        "githubUrl",
        "liveUrl",
        "completionDate",
        "isFeatured",
        "isMainFeatured",
        "featuredOrder",
        "revenue",
        "status",
        "slug",
    ];

    allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
            if (field === "completionDate" && !updateData[field]) {
                project[field] = null;
            } else {
                project[field] = updateData[field];
            }
        }
    });

    await project.save();

    clearFeaturedCache();

    return project;
};

const deleteProject = async (projectId) => {

    assertValidProjectId(projectId);

    const project = await Project.findByIdAndDelete(projectId);

    if (!project) {
        throw new ApiError(
            404,
            "Project not found"
        );
    }

    clearFeaturedCache();

    return project;

};

const getFeaturedProjects = async () => {

    const cached = featuredCache.get();
    if (cached) {
        return cached;
    }

    const projects = await Project.find({
        isFeatured: true,
        status: "published",
    })
        .select(FEATURED_SELECT)
        .sort({ createdAt: -1 })
        .hint({ isFeatured: 1, status: 1, createdAt: -1 })
        .lean();

    // Put main featured project first, then explicit featuredOrder, then newest
    projects.sort((a, b) => {
        if (Boolean(b.isMainFeatured) !== Boolean(a.isMainFeatured)) {
            return b.isMainFeatured ? 1 : -1;
        }
        const orderA = Number.isFinite(a.featuredOrder) ? a.featuredOrder : 99;
        const orderB = Number.isFinite(b.featuredOrder) ? b.featuredOrder : 99;
        if (orderA !== orderB) {
            return orderA - orderB;
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    // Only return the first image (thumbnail) per project
    const trimmed = projects.map((p) => ({
        ...p,
        images: p.images?.slice(0, 1) ?? [],
    }));

    return featuredCache.set(trimmed);

};


const MAX_BULK_LIMIT = 50;

const bulkDeleteProjects = async (ids) => {
    if (!Array.isArray(ids) || ids.length === 0) {
        throw new ApiError(400, "Please provide project IDs to delete");
    }

    if (ids.length > MAX_BULK_LIMIT) {
        throw new ApiError(400, `Cannot delete more than ${MAX_BULK_LIMIT} projects at once`);
    }

    ids.forEach((id) => {
        if (!mongoose.isValidObjectId(id)) {
            throw new ApiError(400, `Invalid project ID: ${id}`);
        }
    });

    const result = await Project.deleteMany({ _id: { $in: ids } });
    clearFeaturedCache();

    return { deletedCount: result.deletedCount };
};

const bulkUpdateStatus = async (ids, status) => {
    if (!Array.isArray(ids) || ids.length === 0) {
        throw new ApiError(400, "Please provide project IDs to update");
    }

    if (ids.length > MAX_BULK_LIMIT) {
        throw new ApiError(400, `Cannot update more than ${MAX_BULK_LIMIT} projects at once`);
    }

    const validStatuses = ["draft", "published", "archived"];

    if (!validStatuses.includes(status)) {
        throw new ApiError(400, `Invalid status. Must be one of: ${validStatuses.join(", ")}`);
    }

    ids.forEach((id) => {
        if (!mongoose.isValidObjectId(id)) {
            throw new ApiError(400, `Invalid project ID: ${id}`);
        }
    });

    const result = await Project.updateMany(
        { _id: { $in: ids } },
        { $set: { status } }
    );
    clearFeaturedCache();

    return { updatedCount: result.modifiedCount, status };
};

const getProjectStats = async () => {
    const [
        totalProjects,
        publishedProjects,
        draftProjects,
        archivedProjects,
        featuredProjects,
        revenueResult,
    ] = await Promise.all([
        Project.countDocuments(),
        Project.countDocuments({ status: "published" }),
        Project.countDocuments({ status: "draft" }),
        Project.countDocuments({ status: "archived" }),
        Project.countDocuments({ isFeatured: true }),
        Project.aggregate([
            { $group: { _id: null, total: { $sum: "$revenue" } } },
        ]),
    ]);

    return {
        totalProjects,
        publishedProjects,
        draftProjects,
        archivedProjects,
        featuredProjects,
        totalRevenue: revenueResult[0]?.total || 0,
    };
};

module.exports = {
    createProject,
    getAllProjects,
    getFeaturedProjects,
    getProjectBySlug,
    updateProject,
    deleteProject,
    bulkDeleteProjects,
    bulkUpdateStatus,
    getProjectStats,
};
