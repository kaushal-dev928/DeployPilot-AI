
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  Wallet,
  ArrowLeft,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/hrms",
    icon: LayoutDashboard,
  },
  {
    name: "Employees",
    path: "/hrms/employees",
    icon: Users,
  },
  {
    name: "Attendance",
    path: "/hrms/attendance",
    icon: CalendarCheck,
  },
  {
    name: "Leaves",
    path: "/hrms/leaves",
    icon: ClipboardList,
  },
  {
    name: "Payroll",
    path: "/hrms/payroll",
    icon: Wallet,
  },
];

function HRMSSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 text-white">
      <div className="border-b border-slate-800 px-6 py-6">
        <h1 className="text-xl font-bold">
          DeployPilot <span className="text-blue-400">HRMS</span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Human Resource Management
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/hrms"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to DeployPilot
        </button>
      </div>
    </aside>
  );
}

export default HRMSSidebar;
