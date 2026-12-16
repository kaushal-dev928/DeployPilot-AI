
import {
  Activity,
  CheckCircle,
  Clock,
  XCircle,
  Play,
  RefreshCw,
  Search,
} from "lucide-react";

const executionTasks = [
  {
    id: "EXE-001",
    name: "Create HRMS Admin User",
    project: "HRMS Implementation",
    status: "COMPLETED",
    duration: "2.4 sec",
    date: "Dec 15, 2026",
  },
  {
    id: "EXE-002",
    name: "Configure Employee Roles",
    project: "HRMS Implementation",
    status: "IN PROGRESS",
    duration: "Running",
    date: "Dec 15, 2026",
  },
  {
    id: "EXE-003",
    name: "Create Employee Records",
    project: "HRMS Implementation",
    status: "COMPLETED",
    duration: "3.1 sec",
    date: "Dec 15, 2026",
  },
  {
    id: "EXE-004",
    name: "Configure Payroll",
    project: "HRMS Implementation",
    status: "FAILED",
    duration: "1.8 sec",
    date: "Dec 14, 2026",
  },
];

function Execution() {
  const completed = executionTasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const running = executionTasks.filter(
    (task) => task.status === "IN PROGRESS"
  ).length;

  const failed = executionTasks.filter(
    (task) => task.status === "FAILED"
  ).length;

  const stats = [
    {
      title: "Total Executions",
      value: executionTasks.length,
      icon: Activity,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle,
      color: "text-green-600 bg-green-50",
    },
    {
      title: "In Progress",
      value: running,
      icon: Clock,
      color: "text-amber-600 bg-amber-50",
    },
    {
      title: "Failed",
      value: failed,
      icon: XCircle,
      color: "text-red-600 bg-red-50",
    },
  ];

  return (
    <div className="space-y-6">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Execution Monitor
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor implementation task execution and results.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">
            Overall Execution Progress
          </h2>
          <span className="text-sm font-semibold text-blue-600">
            {Math.round((completed / executionTasks.length) * 100)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-green-500"
            style={{
              width: `${(completed / executionTasks.length) * 100}%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {completed} of {executionTasks.length} tasks completed.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-semibold text-slate-800">
            Execution History
          </h2>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search executions..."
              className="w-full text-sm outline-none sm:w-48"
            />
          </div>
        </div>

        <div className="space-y-4">
          {executionTasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Play size={18} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    {task.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {task.id} · {task.project}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {task.date} · {task.duration}
                  </p>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                  task.status === "COMPLETED"
                    ? "bg-green-50 text-green-700"
                    : task.status === "IN PROGRESS"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-red-50 text-red-600"
                }`}
              >
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Execution;
