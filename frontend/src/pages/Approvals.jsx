
import { useState } from "react";
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  User,
} from "lucide-react";

const initialApprovals = [
  {
    id: 1,
    title: "Create HRMS Admin User",
    project: "HRMS Implementation",
    requestedBy: "System Admin",
    priority: "HIGH",
    date: "Dec 15, 2026",
  },
  {
    id: 2,
    title: "Configure Employee Roles",
    project: "HRMS Implementation",
    requestedBy: "Project Manager",
    priority: "MEDIUM",
    date: "Dec 15, 2026",
  },
  {
    id: 3,
    title: "Approve Payroll Configuration",
    project: "HRMS Implementation",
    requestedBy: "System Admin",
    priority: "HIGH",
    date: "Dec 14, 2026",
  },
];

function Approvals() {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [search, setSearch] = useState("");

  const handleDecision = (id, decision) => {
    setApprovals((current) =>
      current.filter((item) => item.id !== id)
    );

    alert(`Request ${decision.toLowerCase()} successfully (demo only).`);
  };

  const filteredApprovals = approvals.filter((item) =>
    `${item.title} ${item.project}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Approval Center
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review and manage implementation task approvals.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <Clock size={22} className="text-amber-500" />
            <div>
              <p className="text-sm text-slate-500">Pending Approvals</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {approvals.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <CheckCircle size={22} className="text-green-500" />
            <div>
              <p className="text-sm text-slate-500">Approved</p>
              <h2 className="text-2xl font-bold text-slate-800">12</h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <XCircle size={22} className="text-red-500" />
            <div>
              <p className="text-sm text-slate-500">Rejected</p>
              <h2 className="text-2xl font-bold text-slate-800">2</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search approval requests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>

      <div className="space-y-4">

        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-blue-600" />
          <h2 className="font-semibold text-slate-800">
            Pending Requests
          </h2>
        </div>

        {filteredApprovals.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row">

              <div>
                <h3 className="font-semibold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-blue-600">
                  {item.project}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <User size={14} />
                    {item.requestedBy}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {item.date}
                  </span>

                  <span className={`rounded-full px-3 py-1 font-semibold ${
                    item.priority === "HIGH"
                      ? "bg-red-50 text-red-600"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    {item.priority} PRIORITY
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDecision(item.id, "Approved")}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <CheckCircle size={16} />
                  Approve
                </button>

                <button
                  onClick={() => handleDecision(item.id, "Rejected")}
                  className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <XCircle size={16} />
                  Reject
                </button>
              </div>

            </div>
          </div>
        ))}

        {filteredApprovals.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <ShieldCheck size={32} className="mx-auto mb-3 text-slate-400" />
            <p className="font-medium text-slate-700">
              No pending requests found
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Approvals;
