const express = require("express");
const router = express.Router();
const {
    createOffer,
    getOffers,
    getOfferById,
    updateOffer,
    deleteOffer,
} = require("../controllers/offerController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getOffers);
router.get("/:id", getOfferById);

// Protected routes (Admin/Manager/Seller)
router.post("/", protect, authorizeRoles("admin", "manager", "seller"), createOffer);
router.put("/:id", protect, authorizeRoles("admin", "manager", "seller"), updateOffer);
router.delete("/:id", protect, authorizeRoles("admin", "manager", "seller"), deleteOffer);

module.exports = router;