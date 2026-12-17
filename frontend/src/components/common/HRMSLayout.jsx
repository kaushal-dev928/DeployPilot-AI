
import { Outlet } from "react-router-dom";
import HRMSSidebar from "./HRMSSidebar";
import HRMSNavbar from "./HRMSNavbar";

function HRMSLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <HRMSSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <HRMSNavbar />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default HRMSLayout;
