
import { useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Upload,
  Eye,
  Calendar,
} from "lucide-react";

const initialRequirements = [
  {
    title: "Customer HRMS Implementation Requirements",
    project: "HRMS Implementation",
    description: "Requirements for employee management, attendance, leave and payroll modules.",
    priority: "HIGH",
    status: "ANALYZED",
    date: "Dec 15, 2026",
  },
  {
    title: "Customer Onboarding Workflow",
    project: "Customer Onboarding Platform",
    description: "Define customer registration, verification and onboarding workflows.",
    priority: "MEDIUM",
    status: "PENDING",
    date: "Dec 14, 2026",
  },
  {
    title: "Employee Management Requirements",
    project: "Employee Management System",
    description: "Define employee profiles, roles and administrative operations.",
    priority: "HIGH",
    status: "PENDING",
    date: "Dec 12, 2026",
  },
];

function Requirements() {
  const [search, setSearch] = useState("");

  const filteredRequirements = initialRequirements.filter((item) =>
    `${item.title} ${item.project}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Requirements
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and analyze customer implementation requirements.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
          <Plus size={18} />
          Add Requirement
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search requirements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm outline-none"
          />
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 hover:bg-slate-50">
          <Upload size={17} />
          Upload Document
        </button>
      </div>

      <div className="space-y-4">
        {filteredRequirements.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row">

              <div className="flex gap-4">
                <div className="h-fit rounded-lg bg-blue-50 p-3 text-blue-600">
                  <FileText size={22} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-800">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-sm text-blue-600">
                    {item.project}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.priority === "HIGH"
                        ? "bg-red-50 text-red-600"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {item.priority} PRIORITY
                    </span>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "ANALYZED"
                        ? "bg-green-50 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {item.status}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Calendar size={14} />
                      {item.date}
                    </span>
                  </div>
                </div>
              </div>

              <button
                className="flex h-fit items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Eye size={16} />
                View
              </button>

            </div>
          </div>
        ))}

        {filteredRequirements.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <FileText className="mx-auto mb-3 text-slate-400" size={30} />
            <p className="font-medium text-slate-700">
              No requirements found
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try searching with another keyword.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Requirements;
