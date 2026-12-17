
import api from "./api";

const getHRMSConfig = () => {
  const token = localStorage.getItem("hrmsToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Fetch all employees
export const getHRMSEmployees = async () => {
  const response = await api.get(
    "/hrms/employees",
    getHRMSConfig()
  );

  return response.data;
};

// Create employee
export const createHRMSEmployee = async (employeeData) => {
  const response = await api.post(
    "/hrms/employees",
    employeeData,
    getHRMSConfig()
  );

  return response.data;
};

// Update employee
export const updateHRMSEmployee = async (
  employeeId,
  employeeData
) => {
  const response = await api.patch(
    `/hrms/employees/${employeeId}`,
    employeeData,
    getHRMSConfig()
  );

  return response.data;
};

export default {
  getHRMSEmployees,
  createHRMSEmployee,
  updateHRMSEmployee,
};
