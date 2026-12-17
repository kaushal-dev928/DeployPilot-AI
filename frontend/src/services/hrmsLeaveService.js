
import api from "./api";

const getHRMSConfig = () => {
  const token = localStorage.getItem("hrmsToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Apply for leave
export const applyHRMSLeave = async (leaveData) => {
  const response = await api.post(
    "/hrms/leaves",
    leaveData,
    getHRMSConfig()
  );

  return response.data;
};

// Approve or reject leave request
export const reviewHRMSLeave = async (
  leaveRequestId,
  decision,
  reviewComment = ""
) => {
  const response = await api.patch(
    `/hrms/leaves/${leaveRequestId}/review`,
    {
      status: decision,
      reviewComment,
    },
    getHRMSConfig()
  );

  return response.data;
};

// Get all leave requests
export const getHRMSLeaves = async () => {
  const response = await api.get(
    "/hrms/leaves",
    getHRMSConfig()
  );

  return response.data;
};
