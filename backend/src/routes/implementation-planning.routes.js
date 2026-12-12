
import express from "express";

import {
  createImplementationPlan,
} from "../controllers/implementation-planning.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

// Generate an AI implementation plan
router.post(
  "/:requirementId/generate",
  authenticateUser,
  validateTenant,
  createImplementationPlan
);

export default router;
