
import prisma from "../config/database.js";

export const createOrganization = async (data) => {
  const organization = await prisma.organization.create({
    data: {
      name: data.name,
      slug: data.slug,
    },
  });

  return organization;
};

export const getOrganizationById = async (organizationId) => {
  return await prisma.organization.findUnique({
    where: {
      id: organizationId,
    },
  });
};
