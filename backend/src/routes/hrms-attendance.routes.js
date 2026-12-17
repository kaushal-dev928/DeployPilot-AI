
import express from "express";

import {
  markHRMSAttendance,
  getHRMSAttendanceHistory,
} from "../controllers/hrms-attendance.controller.js";

import { authenticateHRMS } from "../middlewares/hrms-auth.middleware.js";

import { requireHRMSPermission } from "../middlewares/hrms-permission.middleware.js";

const router = express.Router();

// Mark or update attendance
router.post(
  "/",
  authenticateHRMS,
  requireHRMSPermission("ATTENDANCE_MANAGE"),
  markHRMSAttendance
);

// Get employee attendance history
router.get(
  "/:employeeId",
  authenticateHRMS,
  requireHRMSPermission("ATTENDANCE_READ"),
  getHRMSAttendanceHistory
);

export default router;
