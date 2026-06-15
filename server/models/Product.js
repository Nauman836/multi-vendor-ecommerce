const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        name: { type: String, required: true },
        rating: { type: Number, required: true },
        comment: { type: String },
        createdAt: { type: Date, default: Date.now },
    },
    { _id: false }
);

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please add a product title"],
            trim: true,
            maxlength: 200,
        },
        description: {
            type: String,
            required: [true, "Please add a description"],
            maxlength: 2000,
        },
        price: {
            type: Number,
            required: [true, "Please add a price"],
            min: 0,
        },
        discount: {
            type: Number, // percentage discount (optional)
            default: 0,
        },
        images: [
            {
                url: { type: String, required: true },
                public_id: { type: String }, // if using cloudinary
            },
        ],
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        stock: {
            type: Number,
            required: [true, "Please add stock quantity"],
            min: 0,
        },
        variants: [
            {
                color: String,
                size: String,
                stock: Number,
                price: Number,
            },
        ],
        rating: {
            type: Number,
            default: 0,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        reviews: [reviewSchema],
        isFeatured: {
            type: Boolean,
            default: false,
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

module.exports = mongoose.model("Product", productSchema);