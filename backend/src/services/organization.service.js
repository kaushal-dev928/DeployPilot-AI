
import prisma from "../config/database.js";
import { createDefaultHRMSRoles } from "../adapters/hrms.adapter.js";

export const createOrganization = async (data) => {
  const organization = await prisma.organization.create({
    data: {
      name: data.name,
      slug: data.slug,
    },
  });

  await createDefaultHRMSRoles(organization.id);

  return organization;
};

export const getOrganizationById = async (organizationId) => {
  return await prisma.organization.findUnique({
    where: {
      id: organizationId,
    },
  });
};
