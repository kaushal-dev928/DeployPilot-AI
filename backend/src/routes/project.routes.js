
import express from "express";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from "../controllers/project.controller.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

router.get(
  "/",
  authenticateUser,
  validateTenant,
  getProjects
);

router.post(
  "/",
  authenticateUser,
  validateTenant,
  createProject
);

router.patch(
  "/:projectId",
  authenticateUser,
  validateTenant,
  updateProject
);

router.delete("/:projectId", authenticateUser, validateTenant, deleteProject);

export default router;
