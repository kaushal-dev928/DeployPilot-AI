
import api from "./api";

// Fetch all requirements
export const getRequirements = async () => {
  const response = await api.get("/requirements");
  return response.data;
};

// Create a new requirement
export const createRequirement = async (requirementData) => {
  const response = await api.post("/requirements", requirementData);
  return response.data;
};

// Analyze manually created requirement using Gemini AI
export const analyzeRequirement = async (requirementId) => {
  const response = await api.post(
    `/documents/requirements/${requirementId}/analyze`
  );

  return response.data;
};