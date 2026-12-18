import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import {
  assignPartner,
  markDeliveryFailed,
} from "../controllers/deliveryPartnerController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createOrder);

// These fixed addresses must come BEFORE "/:id", or "my" would be read as an id
router.get("/my", getMyOrders);
router.get("/admin/all", authorize("admin"), getAllOrders);

// Admin: status, delivery partner and failed delivery
router.put("/:id/status", authorize("admin"), updateOrderStatus);
router.put("/:id/partner", authorize("admin"), assignPartner);
router.put("/:id/failed", authorize("admin"), markDeliveryFailed);

router.put("/:id/cancel", cancelOrder);
router.get("/:id", getOrder);

export default router;