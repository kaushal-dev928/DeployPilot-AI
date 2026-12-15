
import prisma from "../../config/database.js";

import {
  createEmployee,
  updateEmployee,
  getEmployee,
  listEmployees,
  createHRMSUser,
  updateHRMSUser,
  createHRMSRole,
  createEmployeeSalary,
  getEmployeeSalary,
  applyForLeave,
  reviewLeaveRequest,
  markDailyAttendance,
  getAttendanceHistory,
  verifyHRMSLogin,
} from "../../adapters/hrms.adapter.js";

import { createAuditLog } from "../audit-log.service.js";
import { TASK_OPERATION_MAP } from "../../config/task-operation-map.js";

// Server-controlled operation registry
const HRMS_OPERATIONS = {
  CREATE_EMPLOYEE: createEmployee,
  UPDATE_EMPLOYEE: updateEmployee,
  GET_EMPLOYEE: getEmployee,
  LIST_EMPLOYEES: listEmployees,
  CREATE_HRMS_USER: createHRMSUser,
  UPDATE_HRMS_USER: updateHRMSUser,
  CREATE_HRMS_ROLE: createHRMSRole,
  CREATE_EMPLOYEE_SALARY: createEmployeeSalary,
  GET_EMPLOYEE_SALARY: getEmployeeSalary,
  APPLY_FOR_LEAVE: applyForLeave,
  REVIEW_LEAVE_REQUEST: reviewLeaveRequest,
  MARK_DAILY_ATTENDANCE: markDailyAttendance,
  GET_ATTENDANCE_HISTORY: getAttendanceHistory,
  VERIFY_HRMS_LOGIN: verifyHRMSLogin,
};

// Prepare operation arguments
const getOperationArguments = (operation, inputData, userId) => {
  switch (operation) {
    case "CREATE_EMPLOYEE":
    case "CREATE_HRMS_USER":
    case "CREATE_HRMS_ROLE":
    case "CREATE_EMPLOYEE_SALARY":
    case "APPLY_FOR_LEAVE":
    case "MARK_DAILY_ATTENDANCE":
    case "VERIFY_HRMS_LOGIN":
      return [inputData];

    case "UPDATE_EMPLOYEE":
      return [inputData.employeeId, inputData.updateData];

    case "GET_EMPLOYEE":
    case "GET_EMPLOYEE_SALARY":
    case "GET_ATTENDANCE_HISTORY":
      return [inputData.employeeId];

    case "LIST_EMPLOYEES":
      return [];

    case "UPDATE_HRMS_USER":
      return [inputData.userId, inputData.updateData];

    case "REVIEW_LEAVE_REQUEST":
      return [
        inputData.leaveRequestId,
        {
          status: inputData.status,
          reviewedBy: userId,
          reviewComment: inputData.reviewComment,
        },
      ];

    default:
      throw new Error("Unsupported operation arguments");
  }
};

// Execute an approved implementation task
export const executeImplementationTask = async (
  organizationId,
  userId,
  taskId,
  inputData = {}
) => {
  // 1. Find task inside authenticated organization
  const task = await prisma.implementationTask.findFirst({
    where: {
      id: taskId,
      plan: {
        organizationId,
      },
    },
  });

  if (!task) {
    throw new Error("Implementation task not found");
  }

  // 2. Validate operation against trusted task mapping
  const allowedOperations = TASK_OPERATION_MAP[task.title];

  if (
    !allowedOperations ||
    !allowedOperations.includes(task.operationKey)
  ) {
    throw new Error("Operation is not allowed for this task");
  }

  // 3. Check approval
  if (task.approvalStatus !== "APPROVED") {
    throw new Error("Task must be approved before execution");
  }

  // 4. Check previous execution
  if (task.executedAt || task.status === "COMPLETED") {
    throw new Error("Task has already been executed");
  }

  // 5. Resolve operation from server-controlled registry
  const operation = task.operationKey;
  const executor = HRMS_OPERATIONS[operation];

  if (!executor) {
    throw new Error("Task has no valid configured operation");
  }

  // 6. Check dependencies within the same plan
  if (task.dependencies.length > 0) {
    const completedDependencies =
      await prisma.implementationTask.findMany({
        where: {
          id: {
            in: task.dependencies,
          },
          planId: task.planId,
          status: "COMPLETED",
        },
        select: {
          id: true,
        },
      });

    if (completedDependencies.length !== task.dependencies.length) {
      try {
        await createAuditLog({
          organizationId,
          userId,
          taskId,
          action: "EXECUTION_BLOCKED",
          operationKey: operation,
          status: "BLOCKED",
          details: {
            taskTitle: task.title,
            reason: "Task dependencies are not completed",
          },
        });
      } catch (auditError) {
        console.error(
          "Failed to create blocked execution audit log:",
          auditError.message
        );
      }

      throw new Error("Task dependencies are not completed");
    }
  }

  // 7. Atomically claim task
  const claim = await prisma.implementationTask.updateMany({
    where: {
      id: taskId,
      planId: task.planId,
      approvalStatus: "APPROVED",
      operationKey: operation,
      executedAt: null,
      status: "APPROVED",
    },
    data: {
      status: "IN_PROGRESS",
    },
  });

  if (claim.count !== 1) {
    throw new Error(
      "Task is already being executed or is not eligible"
    );
  }

  // 8. Create execution started audit log
  try {
    await createAuditLog({
      organizationId,
      userId,
      taskId,
      action: "EXECUTION_STARTED",
      operationKey: operation,
      status: "IN_PROGRESS",
      details: {
        taskTitle: task.title,
      },
    });
  } catch (error) {
    await prisma.implementationTask.updateMany({
      where: {
        id: taskId,
        status: "IN_PROGRESS",
        executedAt: null,
      },
      data: {
        status: "APPROVED",
      },
    });

    throw error;
  }

  try {
    // 9. Execute predefined adapter
    const result = await executor(
      organizationId,
      ...getOperationArguments(operation, inputData, userId)
    );

    // 10. Save successful execution and audit log
    const completedTask = await prisma.$transaction(async (tx) => {
      const updatedTask = await tx.implementationTask.update({
        where: {
          id: taskId,
        },
        data: {
          status: "COMPLETED",
          executionResult: result,
          executedAt: new Date(),
        },
      });

      await tx.auditLog.create({
        data: {
          organizationId,
          userId,
          taskId,
          action: "EXECUTION_COMPLETED",
          operationKey: operation,
          status: "SUCCESS",
          details: {
            taskTitle: task.title,
          },
        },
      });

      return updatedTask;
    });

    return completedTask;
  } catch (error) {
    // 11. Mark failed execution and create audit log
    await prisma.$transaction(async (tx) => {
      await tx.implementationTask.update({
        where: {
          id: taskId,
        },
        data: {
          status: "FAILED",
          executionResult: {
            error: error.message,
          },
        },
      });

      await tx.auditLog.create({
        data: {
          organizationId,
          userId,
          taskId,
          action: "EXECUTION_FAILED",
          operationKey: operation,
          status: "FAILED",
          details: {
            taskTitle: task.title,
            error: error.message,
          },
        },
      });
    });

    throw error;
  }
};
