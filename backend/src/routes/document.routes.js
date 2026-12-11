
import express from "express";
import upload from "../config/multer.js";

import {
  uploadRequirementDocument,
} from "../controllers/document.controller.js";

import {
  extractDocumentTextController,
} from "../controllers/document-extraction.controller.js";

import {
  analyzeRequirementDocument,
} from "../controllers/ai-requirement.controller.js";

import { authenticateUser } from "../middlewares/auth.middleware.js";
import { validateTenant } from "../middlewares/tenant.middleware.js";

const router = express.Router();

// Upload document
router.post(
  "/upload",
  authenticateUser,
  validateTenant,
  upload.single("document"),
  uploadRequirementDocument
);

// Extract document text
router.post(
  "/:documentId/extract",
  authenticateUser,
  validateTenant,
  extractDocumentTextController
);

// Analyze document using Gemini AI
router.post(
  "/:documentId/analyze",
  authenticateUser,
  validateTenant,
  analyzeRequirementDocument
);

export default router;
