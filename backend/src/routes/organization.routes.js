import express from "express";

import {
  getOrganizationsController,
} from "../controllers/organization.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();


// Only authenticated COMPANY_ADMIN can view organizations
router.get(
  "/",
  authenticateUser,
  authorizeRoles("COMPANY_ADMIN"),
  getOrganizationsController
);

export default router;