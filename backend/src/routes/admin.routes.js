import express from "express";

import { getAdminDashboard } from "../controllers/admin.controller.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  authenticateUser,
  authorizeRoles("COMPANY_ADMIN"),
  getAdminDashboard
);

export default router;