const express = require("express");
const router = express.Router();
const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// Protected routes (Admin/Manager)
router.post("/", protect, authorizeRoles("admin", "manager"), createCategory);
router.put("/:id", protect, authorizeRoles("admin", "manager"), updateCategory);
router.delete("/:id", protect, authorizeRoles("admin", "manager"), deleteCategory);

module.exports = router;