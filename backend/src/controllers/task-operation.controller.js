
import prisma from "../config/database.js";
import { TASK_OPERATION_MAP } from "../config/task-operation-map.js";

export const configureTaskOperation = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { operationKey } = req.body || {};

    if (!operationKey || typeof operationKey !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid operationKey is required",
      });
    }

    const task = await prisma.implementationTask.findFirst({
      where: {
        id: taskId,
        plan: {
          organizationId: req.organizationId,
        },
      },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Implementation task not found",
      });
    }

    if (task.executedAt || task.status === "COMPLETED") {
      return res.status(409).json({
        success: false,
        message: "Cannot change operation after task execution",
      });
    }

    const allowedOperations = TASK_OPERATION_MAP[task.title];

    if (
      !allowedOperations ||
      !allowedOperations.includes(operationKey)
    ) {
      return res.status(400).json({
        success: false,
        message: "Operation is not allowed for this task",
      });
    }

    const updatedTask = await prisma.implementationTask.update({
      where: {
        id: taskId,
      },
      data: {
        operationKey,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Task operation configured successfully",
      data: {
        task: updatedTask,
      },
    });
  } catch (error) {
    next(error);
  }
};
