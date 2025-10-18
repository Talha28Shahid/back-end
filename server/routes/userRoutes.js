import express from "express";
import {
  createManager,
  deleteManager,
  getManager,
} from "../controller/userController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";
import { ROLES } from "../enums/roles.js";

const router = express.Router();

// Admin-only routes
router.post("/manager", protect, authorize(ROLES.ADMIN), createManager);
router.get("/manager", protect, authorize(ROLES.ADMIN), getManager);
router.delete("/manager/:id", protect, authorize(ROLES.ADMIN), deleteManager);

export default router;
