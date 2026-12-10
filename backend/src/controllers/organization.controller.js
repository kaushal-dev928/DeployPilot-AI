import {
  createOrganization,
  getOrganizationById,
} from "../services/organization.service.js";

export const createOrganizationController = async (req, res) => {
  try {
    const { name, slug } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: "Organization name and slug are required",
      });
    }

    const organization = await createOrganization({ name, slug });

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
      data: organization,
    });
  } catch (error) {
    console.error("Create organization error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create organization",
    });
  }
};

export const getOrganizationsController = async (req, res) => {
  try {
    const organization = await getOrganizationById(
      req.user.organizationId
    );

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: organization,
    });
  } catch (error) {
    console.error("Get organization error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch organization",
    });
  }
};