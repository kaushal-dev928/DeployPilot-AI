
import { Navigate, Outlet } from "react-router-dom";

function HRMSProtectedRoute() {
  const token = localStorage.getItem("hrmsToken");

  if (!token) {
    return <Navigate to="/hrms/login" replace />;
  }

  return <Outlet />;
}

export default HRMSProtectedRoute;
