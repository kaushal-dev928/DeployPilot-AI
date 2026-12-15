import { executeImplementationTask } from "../services/execution/execution-engine.service.js";

export const executeTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const inputData = req.body || {};

    const result = await executeImplementationTask(
      req.organizationId,
      req.user.userId,
      taskId,
      inputData
    );

    return res.status(200).json({
      success: true,
      message: "Implementation task executed successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};