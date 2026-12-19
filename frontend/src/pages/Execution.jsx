
import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle,
  Clock,
  XCircle,
  Play,
  RefreshCw,
  Search,
  Loader2,
  Settings,
} from "lucide-react";

import {
  getImplementationPlan,
  executeImplementationTask,
  configureTaskOperation,
} from "../services/planningService";

import { getAuditLogs } from "../services/auditService";

// Operations allowed for each task title
const TASK_OPERATIONS = {
  "Employee Records Setup": ["CREATE_EMPLOYEE"],
};

function Execution() {
  const [tasks, setTasks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [executingTaskId, setExecutingTaskId] = useState(null);
  const [configuringTaskId, setConfiguringTaskId] = useState(null);
  const [executionInputs, setExecutionInputs] = useState({});
  const [operationSelections, setOperationSelections] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchExecutionData = async () => {
    try {
      setLoading(true);
      setError("");

      const [planResponse, auditResponse] = await Promise.all([
        getImplementationPlan(),
        getAuditLogs({ page: 1, limit: 100 }),
      ]);

      setTasks(planResponse.data?.tasks || []);
      setLogs(auditResponse.data?.logs || []);
    } catch (err) {
      if (err.response?.status === 404) {
        setTasks([]);
        setLogs([]);
      } else {
        setError(
          err.response?.data?.message ||
          "Failed to load execution data."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExecutionData();
  }, []);

  const handleConfigureOperation = async (task) => {
    try {
      setError("");
      setMessage("");

      const operationKey = operationSelections[task.id];

      if (!operationKey) {
        setError("Please select an operation first.");
        return;
      }

      setConfiguringTaskId(task.id);

      const response = await configureTaskOperation(
        task.id,
        operationKey
      );

      setMessage(
        response.message || "Operation configured successfully."
      );

      await fetchExecutionData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Operation configuration failed."
      );
    } finally {
      setConfiguringTaskId(null);
    }
  };

  const handleExecute = async (task) => {
    try {
      setError("");
      setMessage("");

      const inputText = executionInputs[task.id] || "{}";
      const inputData = JSON.parse(inputText);

      if (
        !inputData ||
        typeof inputData !== "object" ||
        Array.isArray(inputData)
      ) {
        throw new Error("Input must be a valid JSON object.");
      }

      setExecutingTaskId(task.id);

      const response = await executeImplementationTask(
        task.id,
        inputData
      );

      setMessage(
        response.message || "Task executed successfully."
      );

      await fetchExecutionData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Task execution failed."
      );
    } finally {
      setExecutingTaskId(null);
    }
  };

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const running = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const failed = tasks.filter(
    (task) => task.status === "FAILED"
  ).length;

  const total = tasks.length;

  const progress =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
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

  const filteredLogs = logs.filter((log) =>
    `${log.taskId || ""} ${log.action || ""} ${
      log.operationKey || ""
    } ${log.status || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "SUCCESS":
      case "COMPLETED":
      case "APPROVED":
        return "bg-green-50 text-green-700";

      case "IN_PROGRESS":
        return "bg-amber-50 text-amber-700";

      case "FAILED":
      case "BLOCKED":
      case "REJECTED":
        return "bg-red-50 text-red-600";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Execution Monitor
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and execute approved implementation tasks.
          </p>
        </div>

        <button
          onClick={fetchExecutionData}
          disabled={loading || executingTaskId !== null || configuringTaskId !== null}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <RefreshCw size={17} />
          )}
          Refresh
        </button>
      </div>

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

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
                  <p className="text-sm text-slate-500">{stat.title}</p>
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
            {progress}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-green-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {completed} of {total} tasks completed.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-slate-800">
          Implementation Tasks
        </h2>

        {loading ? (
          <div className="py-8 text-center">
            <Loader2 className="mx-auto animate-spin text-blue-600" />
            <p className="mt-2 text-sm text-slate-500">
              Loading tasks...
            </p>
          </div>
        ) : tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No implementation tasks found.
          </p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => {
              const isApproved =
                task.approvalStatus === "APPROVED" &&
                task.status === "APPROVED";

              const isCompleted = task.status === "COMPLETED";
              const isExecuting = executingTaskId === task.id;
              const isConfiguring = configuringTaskId === task.id;

              const availableOperations =
                TASK_OPERATIONS[task.title] || [];

              const needsConfiguration = !task.operationKey;

              return (
                <div
                  key={task.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <h3 className="font-semibold text-slate-800">
                        {task.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {task.description}
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
                        Operation: {task.operationKey || "Not configured"}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(task.approvalStatus)}`}>
                        {task.approvalStatus || "PENDING"}
                      </span>

                      <span className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>

                  {isApproved && !isCompleted && (
                    <div className="mt-4 space-y-3">
                      {needsConfiguration && (
                        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Configure Task Operation
                          </label>

                          {availableOperations.length > 0 ? (
                            <>
                              <select
                                value={operationSelections[task.id] || ""}
                                onChange={(e) =>
                                  setOperationSelections((previous) => ({
                                    ...previous,
                                    [task.id]: e.target.value,
                                  }))
                                }
                                disabled={isConfiguring}
                                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none focus:border-blue-500"
                              >
                                <option value="">
                                  Select operation
                                </option>

                                {availableOperations.map((operation) => (
                                  <option key={operation} value={operation}>
                                    {operation}
                                  </option>
                                ))}
                              </select>

                              <button
                                onClick={() => handleConfigureOperation(task)}
                                disabled={
                                  isConfiguring ||
                                  !operationSelections[task.id]
                                }
                                className="mt-3 flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-50"
                              >
                                {isConfiguring ? (
                                  <Loader2 size={16} className="animate-spin" />
                                ) : (
                                  <Settings size={16} />
                                )}

                                {isConfiguring
                                  ? "Configuring..."
                                  : "Configure Operation"}
                              </button>
                            </>
                          ) : (
                            <p className="text-sm text-red-600">
                              No operations are mapped for this task title.
                            </p>
                          )}
                        </div>
                      )}

                      {!needsConfiguration && (
                        <>
                          <label className="block text-xs font-semibold text-slate-600">
                            Execution Input (JSON)
                          </label>

                          <textarea
                            value={executionInputs[task.id] ?? "{}"}
                            onChange={(e) =>
                              setExecutionInputs((previous) => ({
                                ...previous,
                                [task.id]: e.target.value,
                              }))
                            }
                            rows={3}
                            disabled={executingTaskId !== null}
                            className="w-full rounded-lg border border-slate-200 p-3 font-mono text-sm outline-none focus:border-blue-500 disabled:bg-slate-50"
                            placeholder='{"key":"value"}'
                          />

                          <button
                            onClick={() => handleExecute(task)}
                            disabled={
                              executingTaskId !== null ||
                              configuringTaskId !== null
                            }
                            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isExecuting ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : (
                              <Play size={16} />
                            )}

                            {isExecuting ? "Executing..." : "Execute Task"}
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {!isApproved && !isCompleted && (
                    <p className="mt-3 text-xs text-slate-500">
                      Task must be approved before execution.
                    </p>
                  )}

                  {isCompleted && (
                    <p className="mt-3 text-sm font-medium text-green-700">
                      <CheckCircle size={15} className="mr-1 inline" />
                      Execution completed successfully.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Execution History
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Actual execution events from audit logs.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={16} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search executions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm outline-none sm:w-48"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-10 text-center">
            <Loader2 size={28} className="mx-auto mb-3 animate-spin text-blue-600" />
            <p className="text-sm text-slate-500">
              Loading execution history...
            </p>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="py-10 text-center">
            <Activity size={32} className="mx-auto mb-3 text-slate-400" />
            <p className="font-medium text-slate-700">
              No execution history found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Execution events will appear here when tasks are processed.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Play size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {log.action?.replaceAll("_", " ") || "Execution Event"}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {log.taskId || "No task ID"} · {log.operationKey || "No operation"}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {formatDate(log.createdAt)}
                    </p>
                  </div>
                </div>

                <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(log.status)}`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Execution;
