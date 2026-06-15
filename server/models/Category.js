const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please add a category name"],
            trim: true,
            unique: true,
            maxlength: 100,
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
        },
        description: {
            type: String,
            maxlength: 500,
        },
        image: {
            url: { type: String },       // optional image URL
            public_id: { type: String },  // for cloud storage
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
        updatedAt: {
            type: Date,
        },
    },
    { timestamps: true }
);

// Pre-save hook to generate slug
categorySchema.pre("save", function (next) {
    if (!this.slug) {
        this.slug = this.name
            .toLowerCase()
            .replace(/ /g, "-")
            .replace(/[^\w-]+/g, "");
    }
    next();
});

module.exports = mongoose.model("Category", categorySchema);