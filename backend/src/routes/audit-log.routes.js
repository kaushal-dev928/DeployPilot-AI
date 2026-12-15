
import express from "express";

import { getAuditLogs } from "../controllers/audit-log.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";

import { authorizeRoles } from "../middlewares/role.middleware.js";

import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

router.get(
  "/",
  authenticateUser,
  validateTenant,
  authorizeRoles("COMPANY_ADMIN"),
  getAuditLogs
);

export default router;
