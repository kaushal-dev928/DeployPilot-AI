
import express from "express";

import {
  applyHRMSLeave,
  reviewHRMSLeave,
  getHRMSLeaves,
} from "../controllers/hrms-leave.controller.js";

import { authenticateHRMS } from "../middlewares/hrms-auth.middleware.js";
import { requireHRMSPermission } from "../middlewares/hrms-permission.middleware.js";

const router = express.Router();

// Get leave requests
router.get(
  "/",
  authenticateHRMS,
  requireHRMSPermission("LEAVE_READ"),
  getHRMSLeaves
);

// Apply for leave
router.post(
  "/",
  authenticateHRMS,
  requireHRMSPermission("LEAVE_APPLY"),
  applyHRMSLeave
);

// Approve or reject leave
router.patch(
  "/:leaveRequestId/review",
  authenticateHRMS,
  requireHRMSPermission("LEAVE_MANAGE"),
  reviewHRMSLeave
);

export default router;
