const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        tagline: {
            type: String,
            default: "",
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        shortDescription: {
            type: String,
            required: true,
            trim: true,
            maxlength: 250,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        clientName: {
            type: String,
            default: "",
            trim: true,
        },

        role: {
            type: String,
            default: "",
            trim: true,
        },

        challenge: {
            type: String,
            default: "",
            trim: true,
        },

        solution: {
            type: String,
            default: "",
            trim: true,
        },

        technologies: [
            {
                type: String,
                trim: true,
            },
        ],

        highlights: [
            {
                type: String,
                trim: true,
            },
        ],

        features: [
            {
                title: { type: String, trim: true },
                description: { type: String, trim: true },
                category: { type: String, default: "Feature", trim: true },
            },
        ],

        metrics: [
            {
                label: { type: String, trim: true },
                value: { type: String, trim: true },
            },
        ],

        architecture: {
            frontend: [{ type: String, trim: true }],
            backend: [{ type: String, trim: true }],
            modules: [{ type: String, trim: true }],
        },

      images: [
    {
        publicId: {
            type: String,
            default: "",
        },
        url: {
            type: String,
            default: "",
        },
    },
],

       video: {
    publicId: {
        type: String,
        default: "",
    },
    url: {
        type: String,
        default: "",
    },
},

        githubUrl: {
            type: String,
            default: "",
            trim: true,
        },

        liveUrl: {
            type: String,
            default: "",
            trim: true,
        },

        completionDate: {
            type: Date,
        },

        revenue: {
            type: Number,
            default: 0,
            min: 0,
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },

        isMainFeatured: {
            type: Boolean,
            default: false,
        },

        featuredOrder: {
            type: Number,
            default: 99,
        },

        status: {
            type: String,
            enum: [
                "draft",
                "published",
                "archived",
            ],
            default: "draft",
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

projectSchema.index({ category: 1 });
projectSchema.index({ createdBy: 1 });

projectSchema.index(
    {
        isFeatured: 1,
        status: 1,
        createdAt: -1,
    },
    {
        partialFilterExpression: {
            isFeatured: true,
            status: "published",
        },
    }
);

projectSchema.index({
    title: "text",
    shortDescription: "text",
    description: "text",
    clientName: "text",
});

projectSchema.set("toJSON", {
    transform: function (doc, ret) {
        delete ret.__v;
        return ret;
    },
});

module.exports = mongoose.model(
    "Project",
    projectSchema
);