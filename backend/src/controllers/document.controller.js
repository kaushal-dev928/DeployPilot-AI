
import { saveRequirementDocument } from "../services/document.service.js";

export const uploadRequirementDocument = async (req, res) => {
  try {
    const { requirementId } = req.body;

    if (!requirementId || typeof requirementId !== "string") {
      if (req.file) {
        const fs = await import("fs/promises");
        await fs.unlink(req.file.path).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "requirementId is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF, DOCX or TXT file",
      });
    }

    const document = await saveRequirementDocument({
      file: req.file,
      requirementId: requirementId.trim(),
      organizationId: req.organizationId,
    });

    return res.status(201).json({
      success: true,
      message: "Requirement document uploaded successfully",
      data: document,
    });
  } catch (error) {
    if (error.message === "Requirement not found in your organization") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Document upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload requirement document",
    });
  }
};
