const express = require("express");

const {
  placeOrder,
  getMyOrders,
  getSingleOrder,
  trackOrder,
  getAllOrdersAdmin,
  updateOrderStatus,
  getAdminAnalytics,
  cancelOrder,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/place", protect, placeOrder);
router.get("/my-orders", protect, getMyOrders);
router.get("/track/:id", protect, trackOrder);
router.put("/cancel/:id", protect, cancelOrder);
/* Admin routes - no protect for showcase */
router.get("/admin/analytics", getAdminAnalytics);
router.get("/admin/all-orders", getAllOrdersAdmin);
router.put("/admin/update-status/:id", updateOrderStatus);

/* This must always be last */
router.get("/:id", getSingleOrder);

module.exports = router;