const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please add a banner title"],
            trim: true,
            maxlength: 100,
        },
        subtitle: {
            type: String,
            maxlength: 200,
        },
        description: {
            type: String,
            maxlength: 500,
        },
        image: {
            url: { type: String, required: true },       // image URL
            public_id: { type: String },                  // cloud storage ID
        },
        link: {
            type: String, // optional URL to redirect
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        startDate: {
            type: Date,
            default: Date.now,
        },
        endDate: {
            type: Date,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Banner", bannerSchema);