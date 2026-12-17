
import prisma from "../config/database.js";
import { generateImplementationPlan } from "../services/implementation-planning.service.js";

export const createImplementationPlan = async (req, res) => {
  try {
    const { requirementId } = req.params;

    // Find requirement inside authenticated organization
    const requirement = await prisma.customerRequirement.findFirst({
      where: {
        id: requirementId,
        organizationId: req.organizationId,
      },
    });

    if (!requirement) {
      return res.status(404).json({
        success: false,
        message: "Customer requirement not found in your organization",
      });
    }

    if (!requirement.structuredData) {
      return res.status(400).json({
        success: false,
        message: "Analyze customer requirements before generating a plan",
      });
    }

    // Generate plan using Gemini AI
    const generatedPlan = await generateImplementationPlan(
      requirement.structuredData
    );

    // Save plan and tasks in one database transaction
    const savedPlan = await prisma.$transaction(async (tx) => {
      const plan = await tx.implementationPlan.create({
        data: {
          title: generatedPlan.title,
          summary: generatedPlan.summary,
          estimatedDays: generatedPlan.estimatedDays,
          status: "DRAFT",
          organizationId: req.organizationId,
          projectId: requirement.projectId,
          requirementId: requirement.id,
        },
      });

      const createdTasks = [];

      // First create tasks without dependencies
      for (let index = 0; index < generatedPlan.tasks.length; index++) {
        const task = generatedPlan.tasks[index];

        const createdTask = await tx.implementationTask.create({
          data: {
            title: task.title,
            description: task.description,
            priority: task.priority,
            estimatedHours: task.estimatedHours,
            status: "PENDING",
            dependencies: [],
            order: index,
            planId: plan.id,
          },
        });

        createdTasks.push(createdTask);
      }

      // Convert dependency indexes into actual database task IDs
      for (let index = 0; index < generatedPlan.tasks.length; index++) {
        const dependencyIndexes =
          generatedPlan.tasks[index].dependencies;

        const dependencyIds = dependencyIndexes.map(
          (dependencyIndex) => createdTasks[dependencyIndex].id
        );

        await tx.implementationTask.update({
          where: {
            id: createdTasks[index].id,
          },
          data: {
            dependencies: dependencyIds,
          },
        });
      }

      const tasks = await tx.implementationTask.findMany({
        where: {
          planId: plan.id,
        },
        orderBy: {
          order: "asc",
        },
      });

      return {
        ...plan,
        tasks,
      };
    });

    return res.status(201).json({
      success: true,
      message: "AI implementation plan generated successfully",
      data: savedPlan,
    });
  } catch (error) {
    console.error("Implementation planning error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate implementation plan",
    });
  }
};

// Get latest implementation plan with its tasks
export const getImplementationPlan = async (req, res) => {
  try {
    const plan = await prisma.implementationPlan.findFirst({
      where: {
        organizationId: req.organizationId,
      },
      include: {
  tasks: {
    orderBy: {
      order: "asc",
    },
  },
  project: {
    select: {
      id: true,
      name: true,
    },
  },
  requirement: {
    select: {
      id: true,
      title: true,
      structuredData: true,
    },
  },
},
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "No implementation plan found",
      });
    }

    return res.status(200).json({
      success: true,
      data: plan,
    });
  } catch (error) {
    console.error("Get implementation plan error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch implementation plan",
    });
  }
};