
import {
  createRequirement,
  getRequirements,
} from "../services/requirement.service.js";

export const createRequirementController = async (req, res) => {
  try {
    const { title, description, rawText, projectId } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof rawText !== "string" ||
      !rawText.trim() ||
      typeof projectId !== "string" ||
      !projectId.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, rawText and projectId are required",
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    const requirement = await createRequirement({
      title: title.trim(),
      description: description?.trim() || null,
      rawText: rawText.trim(),
      projectId: projectId.trim(),
      organizationId: req.organizationId,
    });

    return res.status(201).json({
      success: true,
      message: "Customer requirement submitted successfully",
      data: requirement,
    });
  } catch (error) {
    if (error.message === "Project not found in your organization") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Create requirement error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit customer requirement",
    });
  }
};

// Get all requirements for the logged-in organization.
export const getRequirementsController = async (req, res) => {
  try {
    const requirements = await getRequirements(req.organizationId);

    return res.status(200).json({
      success: true,
      count: requirements.length,
      data: requirements,
    });
  } catch (error) {
    console.error("Get requirements error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch requirements",
    });
  }
};
