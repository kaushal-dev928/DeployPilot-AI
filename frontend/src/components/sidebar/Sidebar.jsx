
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  ListChecks,
  ShieldCheck,
  Activity,
  Users,
  Settings,
  Bot,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Requirements", path: "/requirements", icon: FileText },
  { name: "AI Planning", path: "/planning", icon: ListChecks },
  { name: "Approvals", path: "/approvals", icon: ShieldCheck },
  { name: "Execution", path: "/execution", icon: Activity },
  { name: "HRMS", path: "/hrms", icon: Users },
  { name: "Audit Logs", path: "/audit-logs", icon: FileText },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 px-4 py-6 text-white">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="rounded-lg bg-blue-600 p-2">
          <Bot size={24} />
        </div>
        <div>
          <h1 className="text-lg font-bold">DeployPilot AI</h1>
          <p className="text-xs text-slate-400">Implementation Platform</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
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

      <NavLink
        to="/settings"
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <Settings size={19} />
        Settings
      </NavLink>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">Powered by DeployPilot AI</p>
        <p className="mt-1 text-xs text-slate-400">MVP v1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
