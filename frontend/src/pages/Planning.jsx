
import {
  BrainCircuit,
  Sparkles,
  Clock,
  ListChecks,
  CheckCircle,
  Circle,
  AlertCircle,
} from "lucide-react";

const modules = [
  "User Management",
  "Employee Management",
  "Attendance Management",
  "Leave Management",
  "Payroll Management",
  "Role-Based Access Control",
];

const tasks = [
  {
    title: "Design Database Schema",
    module: "Employee Management",
    priority: "HIGH",
    status: "COMPLETED",
    days: 2,
  },
  {
    title: "Implement Secure Login",
    module: "User Management",
    priority: "HIGH",
    status: "COMPLETED",
    days: 2,
  },
  {
    title: "Build Employee Management APIs",
    module: "Employee Management",
    priority: "HIGH",
    status: "IN PROGRESS",
    days: 3,
  },
  {
    title: "Develop Attendance Module",
    module: "Attendance Management",
    priority: "MEDIUM",
    status: "PENDING",
    days: 2,
  },
  {
    title: "Implement Leave Management",
    module: "Leave Management",
    priority: "MEDIUM",
    status: "PENDING",
    days: 2,
  },
  {
    title: "Configure Payroll Module",
    module: "Payroll Management",
    priority: "HIGH",
    status: "PENDING",
    days: 2,
  },
];

function Planning() {
  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          AI Implementation Planning
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Generate and manage AI-powered implementation plans.
        </p>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={20} />
              <span className="text-sm font-semibold text-blue-100">
                AI POWERED PLANNING
              </span>
            </div>

            <h2 className="text-xl font-bold">
              HRMS Implementation Plan
            </h2>

            <p className="mt-2 max-w-xl text-sm text-blue-100">
              An implementation roadmap covering employee management,
              attendance, leave, payroll and access control.
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50">
            <BrainCircuit size={18} />
            Generate AI Plan
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Clock size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Estimated Duration</p>
              <h3 className="text-2xl font-bold text-slate-800">15 Days</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
              <ListChecks size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Tasks</p>
              <h3 className="text-2xl font-bold text-slate-800">13</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <CheckCircle size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Completed Tasks</p>
              <h3 className="text-2xl font-bold text-slate-800">
                {completedTasks}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-1">
          <h2 className="mb-4 font-semibold text-slate-800">
            Identified Modules
          </h2>

          <div className="space-y-3">
            {modules.map((module) => (
              <div key={module} className="flex items-center gap-3">
                <CheckCircle size={17} className="text-green-500" />
                <span className="text-sm text-slate-600">{module}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Implementation Tasks
            </h2>
            <span className="text-xs text-slate-500">
              {completedTasks} of {tasks.length} completed
            </span>
          </div>

          <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-green-500"
              style={{
                width: `${(completedTasks / tasks.length) * 100}%`,
              }}
            />
          </div>

          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
              >
                <div className="flex items-start gap-3">
                  {task.status === "COMPLETED" ? (
                    <CheckCircle size={19} className="mt-0.5 text-green-500" />
                  ) : task.status === "IN PROGRESS" ? (
                    <AlertCircle size={19} className="mt-0.5 text-blue-500" />
                  ) : (
                    <Circle size={19} className="mt-0.5 text-slate-300" />
                  )}

                  <div>
                    <h3 className="text-sm font-medium text-slate-800">
                      {task.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {task.module} · {task.days} days
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    task.priority === "HIGH"
                      ? "bg-red-50 text-red-600"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    {task.priority}
                  </span>

                  <span className="text-xs text-slate-500">
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default Planning;
