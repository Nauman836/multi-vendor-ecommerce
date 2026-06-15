const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Protected routes (Seller/Admin)
router.post("/", protect, authorizeRoles("seller", "admin"), createProduct);
router.put("/:id", protect, authorizeRoles("seller", "admin"), updateProduct);
router.delete("/:id", protect, authorizeRoles("seller", "admin"), deleteProduct);

module.exports = router;