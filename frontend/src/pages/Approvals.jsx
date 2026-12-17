
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  User,
  Loader2,
} from "lucide-react";

import { getImplementationPlan, reviewImplementationTask } from "../services/planningService";

function Approvals() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchApprovals = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getImplementationPlan();
      setTasks(response.data?.tasks || []);
    } catch (err) {
      if (err.response?.status === 404) {
        setTasks([]);
      } else {
        setError(
          err.response?.data?.message ||
          "Failed to load approval requests."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, []);

  const handleDecision = async (taskId, decision) => {
    try {
      setProcessingId(taskId);
      setError("");
      setSuccess("");

      const response = await reviewImplementationTask(taskId, decision);

      setTasks((current) =>
        current.map((task) =>
          task.id === taskId
            ? {
                ...task,
                ...response.data,
                approvalStatus: decision,
              }
            : task
        )
      );

      setSuccess(response.message || `Task ${decision.toLowerCase()} successfully.`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update approval decision."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const pendingApprovals = tasks.filter(
    (task) => task.approvalStatus === "PENDING"
  );

  const approvedCount = tasks.filter(
    (task) => task.approvalStatus === "APPROVED"
  ).length;

  const rejectedCount = tasks.filter(
    (task) => task.approvalStatus === "REJECTED"
  ).length;

  const filteredApprovals = pendingApprovals.filter((task) =>
    `${task.title} ${task.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <Clock size={22} className="text-amber-500" />
            <div>
              <p className="text-sm text-slate-500">Pending Approvals</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {pendingApprovals.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <CheckCircle size={22} className="text-green-500" />
            <div>
              <p className="text-sm text-slate-500">Approved</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {approvedCount}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <XCircle size={22} className="text-red-500" />
            <div>
              <p className="text-sm text-slate-500">Rejected</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {rejectedCount}
              </h2>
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

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <Loader2 size={28} className="mx-auto mb-3 animate-spin text-blue-600" />
            <p className="text-sm text-slate-500">
              Loading approval requests...
            </p>
          </div>
        ) : (
          <>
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

                    <p className="mt-1 text-sm text-slate-500">
                      {item.description || "No description available"}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        Implementation Task
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {formatDate(item.createdAt)}
                      </span>

                      <span className={`rounded-full px-3 py-1 font-semibold ${
                        item.priority === "HIGH" || item.priority === "CRITICAL"
                          ? "bg-red-50 text-red-600"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {item.priority} PRIORITY
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDecision(item.id, "APPROVED")}
                      disabled={processingId !== null}
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {processingId === item.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <CheckCircle size={16} />
                      )}
                      Approve
                    </button>

                    <button
                      onClick={() => handleDecision(item.id, "REJECTED")}
                      disabled={processingId !== null}
                      className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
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
                <p className="mt-1 text-sm text-slate-500">
                  There are no pending tasks matching your search.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Approvals;
