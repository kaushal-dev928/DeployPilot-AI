
import prisma from "../config/database.js";
import fs from "fs/promises";

export const saveRequirementDocument = async (data) => {
  const {
    file,
    requirementId,
    organizationId,
  } = data;

  const requirement = await prisma.customerRequirement.findFirst({
    where: {
      id: requirementId,
      organizationId,
    },
  });

  if (!requirement) {
    await fs.unlink(file.path).catch(() => {});
    throw new Error("Requirement not found in your organization");
  }

  const document = await prisma.requirementDocument.create({
    data: {
      fileName: file.filename,
      originalName: file.originalname,
      filePath: file.path,
      mimeType: file.mimetype,
      fileSize: file.size,
      requirementId,
    },
  });

  return document;
};
