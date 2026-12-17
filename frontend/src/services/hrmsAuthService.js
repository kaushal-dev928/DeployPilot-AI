
import api from "./api";

export const hrmsLogin = async (credentials) => {
  const response = await api.post("/hrms/login", credentials);
  return response.data;
};

export const getHRMSProfile = async () => {
  const token = localStorage.getItem("hrmsToken");

  const response = await api.get("/hrms/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
