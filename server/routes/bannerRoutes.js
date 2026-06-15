const express = require("express");
const router = express.Router();
const {
    createBanner,
    getBanners,
    getBannerById,
    updateBanner,
    deleteBanner,
} = require("../controllers/bannerController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getBanners);
router.get("/:id", getBannerById);

// Protected routes (Admin/Manager)
router.post("/", protect, authorizeRoles("admin", "manager"), createBanner);
router.put("/:id", protect, authorizeRoles("admin", "manager"), updateBanner);
router.delete("/:id", protect, authorizeRoles("admin", "manager"), deleteBanner);

module.exports = router;