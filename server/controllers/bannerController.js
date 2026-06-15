const Banner = require("../models/Banner");

// @desc    Create a new banner
// @route   POST /api/banners
// @access  Admin/Manager
exports.createBanner = async (req, res) => {
    try {
        const { title, subtitle, description, image, link, startDate, endDate } = req.body;

        const banner = await Banner.create({
            title,
            subtitle,
            description,
            image,
            link,
            startDate,
            endDate,
            createdBy: req.user._id,
        });

        res.status(201).json({ success: true, data: banner });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all banners
// @route   GET /api/banners
// @access  Public
exports.getBanners = async (req, res) => {
    try {
        const banners = await Banner.find({ isActive: true }).sort({ startDate: -1 });
        res.status(200).json({ success: true, count: banners.length, data: banners });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single banner
// @route   GET /api/banners/:id
// @access  Public
exports.getBannerById = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) return res.status(404).json({ message: "Banner not found" });
        res.status(200).json({ success: true, data: banner });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update banner
// @route   PUT /api/banners/:id
// @access  Admin/Manager
exports.updateBanner = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) return res.status(404).json({ message: "Banner not found" });

        Object.assign(banner, req.body, { updatedAt: Date.now() });
        await banner.save();

        res.status(200).json({ success: true, data: banner });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete banner
// @route   DELETE /api/banners/:id
// @access  Admin/Manager
exports.deleteBanner = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) return res.status(404).json({ message: "Banner not found" });

        await banner.remove();
        res.status(200).json({ success: true, message: "Banner removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};