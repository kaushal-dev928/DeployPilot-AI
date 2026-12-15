
import prisma from "../config/database.js";

export const reviewImplementationTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { decision } = req.body;

    // Validate decision
    if (!["APPROVED", "REJECTED"].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: "Decision must be APPROVED or REJECTED",
      });
    }

    // Only company admins can review tasks
    if (req.user.role !== "COMPANY_ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Only company admins can review implementation tasks",
      });
    }

    // Find task within authenticated organization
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

    // Prevent duplicate reviews
    if (task.approvalStatus !== "PENDING") {
      return res.status(409).json({
        success: false,
        message: "This task has already been reviewed",
      });
    }

    // Save approval decision
    const updatedTask = await prisma.implementationTask.update({
      where: {
        id: taskId,
      },
      data: {
        approvalStatus: decision,
        approvedBy: req.user.userId,
        approvedAt: new Date(),
        status: decision === "APPROVED" ? "APPROVED" : "REJECTED",
      },
    });

    return res.status(200).json({
      success: true,
      message: `Implementation task ${decision.toLowerCase()} successfully`,
      data: updatedTask,
    });
  } catch (error) {
    console.error("Task approval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to review implementation task",
    });
  }
};
