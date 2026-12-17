
import express from "express";

import {
  createImplementationPlan,
  getImplementationPlan,
} from "../controllers/implementation-planning.controller.js";

import {
  reviewImplementationTask,
} from "../controllers/task-approval.controller.js";

import {
  configureTaskOperation,
} from "../controllers/task-operation.controller.js";

import {
  executeTask,
} from "../controllers/task-execution.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Get latest implementation plan
router.get(
  "/",
  authenticateUser,
  validateTenant,
  getImplementationPlan
);

// 1. Generate AI Implementation Plan
router.post(
  "/:requirementId/generate",
  authenticateUser,
  validateTenant,
  createImplementationPlan
);

// 2. Approve or Reject Implementation Task
router.patch(
  "/tasks/:taskId/review",
  authenticateUser,
  validateTenant,
  authorizeRoles("COMPANY_ADMIN"),
  reviewImplementationTask
);

// 3. Configure Trusted HRMS Operation
router.patch(
  "/tasks/:taskId/operation",
  authenticateUser,
  validateTenant,
  authorizeRoles("COMPANY_ADMIN"),
  configureTaskOperation
);

// 4. Execute Approved Implementation Task
router.post(
  "/tasks/:taskId/execute",
  authenticateUser,
  validateTenant,
  authorizeRoles("COMPANY_ADMIN"),
  executeTask
);

export default router;
