import prisma from "../config/database.js";

export const createAuditLog = async ({
  organizationId,
  userId,
  taskId,
  action,
  operationKey,
  status,
  details,
}) => {
  return await prisma.auditLog.create({
    data: {
      organizationId,
      userId,
      taskId,
      action,
      operationKey,
      status,
      details,
    },
  });
};