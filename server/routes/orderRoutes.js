const express = require("express");
const router = express.Router();
const {
    createOrder,
    getOrders,
    getMyOrders,
    getOrderById,
    updateOrderStatus,
} = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Customer routes
router.post("/", protect, authorizeRoles("customer"), createOrder);
router.get("/myorders", protect, authorizeRoles("customer"), getMyOrders);

// Admin/Seller routes
router.get("/", protect, authorizeRoles("admin", "seller"), getOrders);

// Single order
router.get("/:id", protect, getOrderById);

// Update order status (Admin/Seller/Delivery)
router.put("/:id/status", protect, authorizeRoles("admin", "seller", "delivery"), updateOrderStatus);

module.exports = router;