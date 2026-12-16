
import { useState } from "react";
import {
  Search,
  RefreshCw,
  ShieldCheck,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

const initialLogs = [
  {
    id: 1,
    action: "Admin User Update",
    user: "New Admin",
    module: "HRMS",
    status: "SUCCESS",
    date: "Dec 15, 2026",
    time: "03:37 PM",
  },
  {
    id: 2,
    action: "View Employee Details",
    user: "New Admin",
    module: "Employees",
    status: "SUCCESS",
    date: "Dec 15, 2026",
    time: "03:43 PM",
  },
  {
    id: 3,
    action: "Update Employee Information",
    user: "New Admin",
    module: "Employees",
    status: "SUCCESS",
    date: "Dec 15, 2026",
    time: "03:47 PM",
  },
  {
    id: 4,
    action: "Approve Leave Request",
    user: "HR Admin",
    module: "Leave",
    status: "SUCCESS",
    date: "Dec 14, 2026",
    time: "11:20 AM",
  },
];

function AuditLogs() {
  const [search, setSearch] = useState("");

  const filteredLogs = initialLogs.filter((log) =>
    `${log.action} ${log.user} ${log.module} ${log.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatusIcon = (status) => {
    if (status === "SUCCESS") return <CheckCircle size={16} />;
    if (status === "FAILED") return <XCircle size={16} />;
    return <Clock size={16} />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Audit Logs</h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor user activities and system operations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Activities</p>
            <ShieldCheck className="text-blue-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-800">128</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Successful</p>
            <CheckCircle className="text-green-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-800">120</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Failed Activities</p>
            <XCircle className="text-red-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-800">8</h2>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">Activity History</h2>
            <p className="mt-1 text-xs text-slate-500">
              Review recent system activities.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search activities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm outline-none sm:w-52"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Activity</th>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Module</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {log.action}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{log.user}</td>
                  <td className="px-5 py-4 text-slate-600">{log.module}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      {getStatusIcon(log.status)}
                      {log.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    <div>{log.date}</div>
                    <div className="text-xs">{log.time}</div>
                  </td>
                </tr>
              ))}

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-10 text-center text-slate-500">
                    No activities found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={() => setSearch("")}
        className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-white"
      >
        <RefreshCw size={16} />
        Clear Search
      </button>
    </div>
  );
}

export default AuditLogs;
