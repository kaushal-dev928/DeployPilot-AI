
import express from "express";

import {
  saveHRMSSalary,
  getHRMSSalary,
} from "../controllers/hrms-payroll.controller.js";

import { authenticateHRMS } from "../middlewares/hrms-auth.middleware.js";

import { requireHRMSPermission } from "../middlewares/hrms-permission.middleware.js";

const router = express.Router();

// Admin: Create or update employee salary
router.post(
  "/",
  authenticateHRMS,
  requireHRMSPermission("PAYROLL_MANAGE"),
  saveHRMSSalary
);

// Admin: Get salary by employee ID
router.get(
  "/:employeeId",
  authenticateHRMS,
  requireHRMSPermission("PAYROLL_READ"),
  getHRMSSalary
);

// Employee: Get own salary
router.get(
  "/",
  authenticateHRMS,
  requireHRMSPermission("PAYROLL_READ"),
  getHRMSSalary
);

export default router;
