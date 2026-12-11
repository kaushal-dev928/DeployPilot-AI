
import express from "express";
import { createRequirementController } from "../controllers/requirement.controller.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

router.post(
  "/",
  authenticateUser,
  validateTenant,
  createRequirementController
);

export default router;
