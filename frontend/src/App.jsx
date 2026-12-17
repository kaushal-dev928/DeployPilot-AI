
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// DeployPilot Layout & Protection
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// HRMS Layout & Protection
import HRMSLayout from "./components/common/HRMSLayout";
import HRMSProtectedRoute from "./components/common/HRMSProtectedRoute";

// DeployPilot Pages
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Requirements from "./pages/Requirements";
import Planning from "./pages/Planning";
import Approvals from "./pages/Approvals";
import Execution from "./pages/Execution";
import AuditLogs from "./pages/AuditLogs";
import Settings from "./pages/Settings";

// HRMS Pages
import HRMS from "./pages/HRMS";
import HRMSLogin from "./pages/HRMSLogin";
import HRMSEmployees from "./pages/HRMSEmployees";
import HRMSAttendance from "./pages/HRMSAttendance";
import HRMSLeaves from "./pages/HRMSLeaves";
import HRMSPayroll from "./pages/HRMSPayroll";

// Public Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DeployPilot Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/requirements" element={<Requirements />} />
            <Route path="/planning" element={<Planning />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/execution" element={<Execution />} />
            <Route path="/audit-logs" element={<AuditLogs />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* HRMS Public Route */}
        <Route path="/hrms/login" element={<HRMSLogin />} />

        {/* HRMS Protected Routes */}
        <Route element={<HRMSProtectedRoute />}>
          <Route element={<HRMSLayout />}>
            <Route path="/hrms" element={<HRMS />} />
            <Route path="/hrms/employees" element={<HRMSEmployees />} />
            <Route path="/hrms/attendance" element={<HRMSAttendance />} />
            <Route path="/hrms/leaves" element={<HRMSLeaves />} />
            <Route path="/hrms/payroll" element={<HRMSPayroll />} />
          </Route>
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
