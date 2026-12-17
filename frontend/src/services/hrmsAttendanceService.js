import api from "./api";

const getHRMSConfig = () => {
  const token = localStorage.getItem("hrmsToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Mark or update daily attendance
export const markHRMSAttendance = async (attendanceData) => {
  const response = await api.post(
    "/hrms/attendance",
    attendanceData,
    getHRMSConfig()
  );

  return response.data;
};

// Get attendance history of an employee
export const getHRMSAttendanceHistory = async (employeeId) => {
  const response = await api.get(
    `/hrms/attendance/${employeeId}`,
    getHRMSConfig()
  );

  return response.data;
};