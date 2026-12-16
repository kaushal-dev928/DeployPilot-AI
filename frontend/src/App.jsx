
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Requirements from "./pages/Requirements";
import Planning from "./pages/Planning";
import Approvals from "./pages/Approvals";
import Execution from "./pages/Execution";
import HRMS from "./pages/HRMS";
import AuditLogs from "./pages/AuditLogs";
import Settings from "./pages/Settings";

import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Pages */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/projects" element={<Projects />} />
        <Route path="/requirements" element={<Requirements />} />
        <Route path="/planning" element={<Planning />} />
        <Route path="/approvals" element={<Approvals />} />
        <Route path="/execution" element={<Execution />} />
        <Route path="/hrms" element={<HRMS />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
        <Route path="/settings" element={<Settings />} />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
