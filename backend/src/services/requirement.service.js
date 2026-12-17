
import prisma from "../config/database.js";

export const createRequirement = async (data) => {
  const {
    title,
    description,
    rawText,
    projectId,
    organizationId,
  } = data;

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      organizationId,
    },
  });

  if (!project) {
    throw new Error("Project not found in your organization");
  }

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

// Fetch requirements belonging to the logged-in organization.
export const getRequirements = async (organizationId) => {
  const requirements = await prisma.customerRequirement.findMany({
    where: {
      organizationId,
    },
    include: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return requirements;
};
