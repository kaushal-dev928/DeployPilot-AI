
import prisma from "../config/database.js";

export const createRequirement = async (data) => {
  const { title, description, rawText, projectId, organizationId } = data;

  // Verify project belongs to this organization
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      organizationId,
    },
  });

  if (!project) {
    throw new Error("Project not found in your organization");
  }

  // Create customer requirement
  const requirement = await prisma.customerRequirement.create({
    data: {
      title,
      description,
      rawText,
      projectId,
      organizationId,
    },
  });

  return requirement;
};
