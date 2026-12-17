
import express from "express";

import {
  createRequirementController,
  getRequirementsController,
} from "../controllers/requirement.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

// Get all requirements
router.get(
  "/",
  authenticateUser,
  validateTenant,
  getRequirementsController
);

// Create a requirement
router.post(
  "/",
  authenticateUser,
  validateTenant,
  createRequirementController
);

export default router;
