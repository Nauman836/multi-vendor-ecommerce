const Offer = require("../models/Offer");

// @desc    Create a new offer
// @route   POST /api/offers
// @access  Admin/Manager/Seller
exports.createOffer = async (req, res) => {
    try {
        const {
            title,
            description,
            discountType,
            discountValue,
            applicableProducts,
            applicableCategories,
            startDate,
            endDate,
        } = req.body;

        const offer = await Offer.create({
            title,
            description,
            discountType,
            discountValue,
            applicableProducts,
            applicableCategories,
            startDate,
            endDate,
            createdBy: req.user._id,
        });

        res.status(201).json({ success: true, data: offer });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all offers
// @route   GET /api/offers
// @access  Public
exports.getOffers = async (req, res) => {
    try {
        const offers = await Offer.find({ isActive: true })
            .populate("applicableProducts", "title price images")
            .populate("applicableCategories", "name")
            .sort({ startDate: -1 });

        res.status(200).json({ success: true, count: offers.length, data: offers });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single offer
// @route   GET /api/offers/:id
// @access  Public
exports.getOfferById = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id)
            .populate("applicableProducts", "title price images")
            .populate("applicableCategories", "name");

        if (!offer) return res.status(404).json({ message: "Offer not found" });

        res.status(200).json({ success: true, data: offer });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update offer
// @route   PUT /api/offers/:id
// @access  Admin/Manager/Seller
exports.updateOffer = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);
        if (!offer) return res.status(404).json({ message: "Offer not found" });

        // Only creator or admin can update
        if (req.user.role !== "admin" && offer.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to update this offer" });
        }

        Object.assign(offer, req.body, { updatedAt: Date.now() });
        await offer.save();

        res.status(200).json({ success: true, data: offer });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete offer
// @route   DELETE /api/offers/:id
// @access  Admin/Manager/Seller
exports.deleteOffer = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);
        if (!offer) return res.status(404).json({ message: "Offer not found" });

        // Only creator or admin can delete
        if (req.user.role !== "admin" && offer.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to delete this offer" });
        }

        await offer.remove();
        res.status(200).json({ success: true, message: "Offer removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};