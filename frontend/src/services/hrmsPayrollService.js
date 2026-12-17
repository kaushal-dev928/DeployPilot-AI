
import api from "./api";

const getHRMSConfig = () => {
  const token = localStorage.getItem("hrmsToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Create or update employee salary
export const saveHRMSSalary = async (salaryData) => {
  const response = await api.post(
    "/hrms/payroll",
    salaryData,
    getHRMSConfig()
  );

  return response.data;
};

// Get employee salary
export const getHRMSSalary = async (employeeId = "") => {
  const endpoint = employeeId
    ? `/hrms/payroll/${employeeId}`
    : "/hrms/payroll";

  const response = await api.get(
    endpoint,
    getHRMSConfig()
  );

  return response.data;
};
