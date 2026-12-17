
import "dotenv/config";

import prisma from "../src/config/database.js";
import { createDefaultHRMSRoles } from "../src/adapters/hrms.adapter.js";

const syncDefaultRoles = async () => {
  try {
    const organizationSlug = process.argv[2];

    if (!organizationSlug) {
      throw new Error(
        "Please provide organization slug as an argument"
      );
    }

    const organization = await prisma.organization.findUnique({
      where: {
        slug: organizationSlug,
      },
    });

    if (!organization) {
      throw new Error("Organization not found");
    }

    const roles = await createDefaultHRMSRoles(organization.id);

    console.log("HRMS default roles synchronized successfully");

    roles.forEach((role) => {
      console.log(`${role.name}:`, role.permissions);
    });
  } catch (error) {
    console.error("Role synchronization failed:", error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
};

syncDefaultRoles();
