
import { useEffect, useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Eye,
  Calendar,
  X,
  BrainCircuit,
  CheckCircle,
} from "lucide-react";

import { getProjects } from "../services/projectService";
import {
  getRequirements,
  createRequirement,
  analyzeRequirement,
} from "../services/requirementService";

function Requirements() {
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState([]);
  const [requirements, setRequirements] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [analyzingId, setAnalyzingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedRequirement, setSelectedRequirement] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rawText: "",
    projectId: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [projectResponse, requirementResponse] =
        await Promise.all([
          getProjects(),
          getRequirements(),
        ]);

      setProjects(
        Array.isArray(projectResponse.data)
          ? projectResponse.data
          : []
      );

      setRequirements(
        Array.isArray(requirementResponse.data)
          ? requirementResponse.data
          : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load requirements."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await createRequirement(formData);

      setSuccess("Requirement submitted successfully!");

      setFormData({
        title: "",
        description: "",
        rawText: "",
        projectId: "",
      });

      setShowModal(false);

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit requirement."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Analyze a manually created requirement using Gemini AI
  const handleAnalyze = async (requirementId) => {
    try {
      setAnalyzingId(requirementId);
      setError("");
      setSuccess("");

      const response = await analyzeRequirement(requirementId);

      const structuredRequirements =
        response.data.structuredRequirements;

      setRequirements((previousRequirements) =>
        previousRequirements.map((item) =>
          item.id === requirementId
            ? {
                ...item,
                structuredData: structuredRequirements,
                extractionStatus: "COMPLETED",
              }
            : item
        )
      );

      setSelectedRequirement((previous) =>
        previous?.id === requirementId
          ? {
              ...previous,
              structuredData: structuredRequirements,
              extractionStatus: "COMPLETED",
            }
          : previous
      );

      setSuccess("AI requirement analysis completed successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to analyze requirement using AI."
      );
    } finally {
      setAnalyzingId(null);
    }
  };

  const filteredRequirements = requirements.filter((item) =>
    `${item.title} ${item.project?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Requirements
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and analyze customer implementation requirements.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setSuccess("");
            setShowModal(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Requirement
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search requirements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>

      {/* Requirements List */}
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          Loading requirements...
        </div>
      ) : (
        <div className="space-y-4">

          {filteredRequirements.map((item) => (
            <div
              key={item.id}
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
                      {item.project?.name || "Unknown Project"}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description || "No description provided."}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {item.status}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar size={14} />
                        {formatDate(item.createdAt)}
                      </span>

                      {item.structuredData && (
                        <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                          <CheckCircle size={13} />
                          AI Analyzed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex h-fit flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleAnalyze(item.id)}
                    disabled={analyzingId !== null}
                    className="flex items-center justify-center gap-2 rounded-lg bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700 hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <BrainCircuit size={16} />

                    {analyzingId === item.id
                      ? "Analyzing..."
                      : item.structuredData
                        ? "Re-analyze"
                        : "Analyze with AI"}
                  </button>

                  <button
                    onClick={() => setSelectedRequirement(item)}
                    className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <Eye size={16} />
                    View
                  </button>
                </div>

              </div>
            </div>
          ))}

          {filteredRequirements.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <FileText
                className="mx-auto mb-3 text-slate-400"
                size={30}
              />

              <p className="font-medium text-slate-700">
                No requirements found
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Add a requirement to get started.
              </p>
            </div>
          )}

        </div>
      )}

      {/* Add Requirement Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Add Requirement
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Requirement Title
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter requirement title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Select Project
                </label>

                <select
                  name="projectId"
                  value={formData.projectId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Choose a project</option>

                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <input
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Short description (optional)"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Detailed Requirements
                </label>

                <textarea
                  name="rawText"
                  value={formData.rawText}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Describe customer requirements in detail..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting || projects.length === 0}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Requirement"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Requirement Details Modal */}
      {selectedRequirement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Requirement Details
              </h2>

              <button
                onClick={() => setSelectedRequirement(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="font-semibold text-slate-800">
              {selectedRequirement.title}
            </h3>

            <p className="mt-2 text-sm text-blue-600">
              {selectedRequirement.project?.name}
            </p>

            <p className="mt-4 text-sm text-slate-600">
              {selectedRequirement.description || "No description provided."}
            </p>

            <div className="mt-5">
              <h4 className="mb-2 text-sm font-semibold text-slate-800">
                Detailed Requirements
              </h4>

              <p className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                {selectedRequirement.rawText}
              </p>
            </div>

            {selectedRequirement.structuredData && (
              <div className="mt-5 space-y-4">
                <h4 className="text-sm font-semibold text-slate-800">
                  Gemini AI Analysis
                </h4>

                <div className="rounded-lg bg-purple-50 p-4">
                  <p className="text-xs font-semibold uppercase text-purple-700">
                    Summary
                  </p>

                  <p className="mt-2 text-sm text-slate-700">
                    {selectedRequirement.structuredData.summary}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-purple-700">
                    Overall Priority: {selectedRequirement.structuredData.priority}
                  </p>
                </div>

                <div>
                  <h5 className="mb-2 text-sm font-semibold text-slate-800">
                    Identified Modules
                  </h5>

                  <div className="flex flex-wrap gap-2">
                    {selectedRequirement.structuredData.modules?.map(
                      (module, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                        >
                          {module}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <h5 className="mb-2 text-sm font-semibold text-slate-800">
                    Individual Requirements
                  </h5>

                  <div className="space-y-2">
                    {selectedRequirement.structuredData.requirements?.map(
                      (requirement, index) => (
                        <div
                          key={index}
                          className="rounded-lg border border-slate-200 p-3"
                        >
                          <p className="text-sm font-semibold text-slate-800">
                            {requirement.name}
                          </p>

                          <p className="mt-1 text-sm text-slate-600">
                            {requirement.description}
                          </p>

                          <p className="mt-2 text-xs font-semibold text-purple-700">
                            Priority: {requirement.priority}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {selectedRequirement.structuredData.missingInformation?.length > 0 && (
                  <div>
                    <h5 className="mb-2 text-sm font-semibold text-slate-800">
                      Missing Information
                    </h5>

                    <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {selectedRequirement.structuredData.missingInformation.map(
                        (information, index) => (
                          <li key={index}>{information}</li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setSelectedRequirement(null)}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Requirements;
