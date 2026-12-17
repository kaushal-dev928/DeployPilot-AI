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