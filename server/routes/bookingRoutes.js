import express from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
} from "../controller/bookingController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";
import { ROLES } from "../enums/roles.js";

const router = express.Router();

router.post("/", protect, authorize(ROLES.USER), createBooking);
router.get("/my", protect, authorize(ROLES.USER), getMyBookings);
router.get("/", protect, authorize(ROLES.MANAGER, ROLES.ADMIN), getAllBookings);
router.patch(
  "/:id/status",
  protect,
  authorize(ROLES.MANAGER, ROLES.ADMIN),
  updateBookingStatus
);

export default router;
