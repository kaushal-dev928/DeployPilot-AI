
import { Bell, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function HRMSNavbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("hrmsUser") || "{}"
  );

  const handleLogout = () => {
    localStorage.removeItem("hrmsToken");
    localStorage.removeItem("hrmsUser");

    navigate("/hrms/login", { replace: true });
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          HRMS Workspace
        </h2>
        <p className="text-xs text-slate-500">
          Manage your employees and HR operations
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-slate-500" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {user.email || "HRMS User"}
            </p>
            <p className="text-xs text-slate-500">
              {user.role?.name || "HRMS Member"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default HRMSNavbar;
