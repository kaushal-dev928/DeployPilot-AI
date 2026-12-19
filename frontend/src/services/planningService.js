
import api from "./api";

// Fetch latest implementation plan
export const getImplementationPlan = async () => {
  const response = await api.get("/implementation-plans");
  return response.data;
};

// Generate AI implementation plan
export const generateImplementationPlan = async (requirementId) => {
  const response = await api.post(
    `/implementation-plans/${requirementId}/generate`
  );

  return response.data;
};

// Approve or reject an implementation task
export const reviewImplementationTask = async (taskId, decision) => {
  const response = await api.patch(
    `/implementation-plans/tasks/${taskId}/review`,
    { decision }
  );

  return response.data;
};

// Execute an approved implementation task
export const executeImplementationTask = async (taskId, inputData = {}) => {
  const response = await api.post(
    `/implementation-plans/tasks/${taskId}/execute`,
    inputData
  );

  return response.data;
};


export const configureTaskOperation = async (taskId, operationKey) => {
  const response = await api.patch(
    `/implementation-plans/tasks/${taskId}/operation`,
    { operationKey }
  );

  return response.data;
};