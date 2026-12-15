import express from "express";

import {
  getHRMSEmployees,
  createHRMSEmployee,
  updateHRMSEmployee,
  getHRMSEmployee,
} from "../controllers/hrms-employee.controller.js";

import { authenticateHRMS } from "../middlewares/hrms-auth.middleware.js";

import { requireHRMSPermission } from "../middlewares/hrms-permission.middleware.js";

const router = express.Router();

// Get employees
router.get(
  "/",
  authenticateHRMS,
  requireHRMSPermission("EMPLOYEE_READ"),
  getHRMSEmployees
);

// Create employee
router.post(
  "/",
  authenticateHRMS,
  requireHRMSPermission("EMPLOYEE_CREATE"),
  createHRMSEmployee
);

// Update employee
router.patch(
  "/:employeeId",
  authenticateHRMS,
  requireHRMSPermission("EMPLOYEE_UPDATE"),
  updateHRMSEmployee
);

// Get single employee
router.get(
  "/:employeeId",
  authenticateHRMS,
  requireHRMSPermission("EMPLOYEE_READ"),
  getHRMSEmployee
);

export default router;