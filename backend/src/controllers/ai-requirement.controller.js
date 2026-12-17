
import prisma from "../config/database.js";

import {
  analyzeCustomerRequirements,
} from "../services/gemini.service.js";

export const analyzeRequirementDocument = async (req, res) => {
  try {
    const { documentId } = req.params;

    // Find document belonging to the logged-in organization
    const document = await prisma.requirementDocument.findFirst({
      where: {
        id: documentId,
        requirement: {
          organizationId: req.organizationId,
        },
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found in your organization",
      });
    }

    // Check whether text extraction is completed
    if (!document.extractedText) {
      return res.status(400).json({
        success: false,
        message: "Extract document text before AI analysis",
      });
    }

    // Analyze extracted text using Gemini
    const structuredRequirements =
      await analyzeCustomerRequirements(document.extractedText);

    // Save structured output in CustomerRequirement
    const updatedRequirement = await prisma.customerRequirement.update({
      where: {
        id: document.requirementId,
      },
      data: {
        structuredData: structuredRequirements,
        extractionStatus: "COMPLETED",
      },
    });

    return res.status(200).json({
      success: true,
      message: "AI requirement analysis completed successfully",
      data: {
        requirementId: updatedRequirement.id,
        title: updatedRequirement.title,
        structuredRequirements:
          updatedRequirement.structuredData,
      },
    });

  } catch (error) {
    console.error("AI requirement analysis error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to analyze customer requirements",
      error: error.message,
    });
  }
};


// Analyze manually created requirement using Gemini AI
export const analyzeManualRequirement = async (req, res) => {
  try {
    const { requirementId } = req.params;

    // Find requirement belonging to the logged-in organization
    const requirement = await prisma.customerRequirement.findFirst({
      where: {
        id: requirementId,
        organizationId: req.organizationId,
      },
    });

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: "Requirement not found in your organization",
      });
    }

    // Check whether requirement text exists
    if (!requirement.rawText || !requirement.rawText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Requirement text is empty",
      });
    }

    // Analyze raw requirement text using Gemini
    const structuredRequirements =
      await analyzeCustomerRequirements(requirement.rawText);

    // Save AI-generated structured data
    const updatedRequirement = await prisma.customerRequirement.update({
      where: {
        id: requirement.id,
      },
      data: {
        structuredData: structuredRequirements,
        extractionStatus: "COMPLETED",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Manual requirement AI analysis completed successfully",
      data: {
        requirementId: updatedRequirement.id,
        title: updatedRequirement.title,
        structuredRequirements: updatedRequirement.structuredData,
      },
    });

  } catch (error) {
    console.error("Manual requirement AI analysis error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to analyze manual requirement",
      error: error.message,
    });
  }
};
