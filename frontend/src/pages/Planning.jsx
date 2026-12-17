
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Sparkles,
  Clock,
  ListChecks,
  CheckCircle,
  Circle,
  AlertCircle,
} from "lucide-react";

import {
  getImplementationPlan,
  generateImplementationPlan,
} from "../services/planningService";

import { getRequirements } from "../services/requirementService";

function Planning() {
  const [requirements, setRequirements] = useState([]);
  const [selectedRequirement, setSelectedRequirement] = useState("");
  const [plan, setPlan] = useState(null);

  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchPlanningData = async () => {
    try {
      setLoading(true);
      setError("");

      const [requirementResponse, planResponse] = await Promise.all([
        getRequirements(),
        getImplementationPlan().catch((err) => {
          if (err.response?.status === 404) return null;
          throw err;
        }),
      ]);

      const requirementList = requirementResponse.data || [];

      setRequirements(requirementList);

      if (planResponse?.data) {
        setPlan(planResponse.data);
        setSelectedRequirement(planResponse.data.requirementId);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load planning data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlanningData();
  }, []);

  const handleGeneratePlan = async () => {
    if (!selectedRequirement) {
      setError("Please select a requirement first.");
      return;
    }

    const requirement = requirements.find(
      (item) => item.id === selectedRequirement
    );

    if (!requirement?.structuredData) {
      setError("Please analyze this requirement before generating a plan.");
      return;
    }

    try {
      setGenerating(true);
      setError("");
      setSuccess("");

      const response = await generateImplementationPlan(
        selectedRequirement
      );

      setPlan(response.data);
      setSuccess("AI implementation plan generated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to generate AI implementation plan."
      );
    } finally {
      setGenerating(false);
    }
  };

  const tasks = plan?.tasks || [];

  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const progress = tasks.length
    ? (completedTasks / tasks.length) * 100
    : 0;

  const modules = plan?.requirement?.structuredData?.modules || [];

  const selectedItem = requirements.find(
    (item) => item.id === selectedRequirement
  );

  if (loading) {
    return (
      <div className="p-6 text-sm text-slate-500">
        Loading implementation planning...
      </div>
    );
  }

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
              {plan?.title || "Generate Implementation Plan"}
            </h2>

            <p className="mt-2 max-w-xl text-sm text-blue-100">
              {plan?.summary ||
                "Select an analyzed customer requirement to generate an AI-powered implementation roadmap."}
            </p>
          </div>

          <button
            onClick={handleGeneratePlan}
            disabled={generating || !selectedRequirement}
            className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <BrainCircuit size={18} />
            {generating ? "Generating..." : "Generate AI Plan"}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Select Analyzed Requirement
        </label>

        <select
          value={selectedRequirement}
          onChange={(e) => {
            setSelectedRequirement(e.target.value);
            setError("");
            setSuccess("");
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="">Choose a requirement</option>

          {requirements.map((requirement) => (
            <option
              key={requirement.id}
              value={requirement.id}
              disabled={!requirement.structuredData}
            >
              {requirement.title}
              {requirement.structuredData ? " (Analyzed)" : " (Not analyzed)"}
            </option>
          ))}
        </select>

        {requirements.length === 0 && (
          <p className="mt-2 text-xs text-amber-600">
            No requirements found. Add a requirement first.
          </p>
        )}

        {selectedItem && !selectedItem.structuredData && (
          <p className="mt-2 text-xs text-amber-600">
            Analyze this requirement before generating its implementation plan.
          </p>
        )}

        {error && (
          <p className="mt-3 text-sm text-red-600">{error}</p>
        )}

        {success && (
          <p className="mt-3 text-sm text-green-600">{success}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Clock size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Estimated Duration</p>
              <h3 className="text-2xl font-bold text-slate-800">
                {plan?.estimatedDays ?? 0} Days
              </h3>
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
              <h3 className="text-2xl font-bold text-slate-800">
                {tasks.length}
              </h3>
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
            {modules.length > 0 ? (
              modules.map((module, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle size={17} className="text-green-500" />
                  <span className="text-sm text-slate-600">
                    {typeof module === "string"
                      ? module
                      : module.name || module.title || "Module"}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">
                No module information available.
              </p>
            )}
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
              className="h-full rounded-full bg-green-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {tasks.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              No implementation plan generated yet.
            </p>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
                >
                  <div className="flex items-start gap-3">
                    {task.status === "COMPLETED" ? (
                      <CheckCircle
                        size={19}
                        className="mt-0.5 text-green-500"
                      />
                    ) : task.status === "IN_PROGRESS" ||
                      task.status === "IN PROGRESS" ? (
                      <AlertCircle
                        size={19}
                        className="mt-0.5 text-blue-500"
                      />
                    ) : (
                      <Circle
                        size={19}
                        className="mt-0.5 text-slate-300"
                      />
                    )}

                    <div>
                      <h3 className="text-sm font-medium text-slate-800">
                        {task.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {task.estimatedHours ?? 0} estimated hours
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {task.dependencies?.length || 0} dependencies
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        task.priority === "CRITICAL" ||
                        task.priority === "HIGH"
                          ? "bg-red-50 text-red-600"
                          : task.priority === "MEDIUM"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {task.priority}
                    </span>

                    <span className="text-xs text-slate-500">
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Planning;
