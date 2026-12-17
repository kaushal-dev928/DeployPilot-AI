
import { useEffect, useState } from "react";
import {
  FolderKanban,
  Search,
  Calendar,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Create / Edit Modal
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Form Fields
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PLANNING");

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getProjects();

      if (!result.success) {
        throw new Error(result.message || "Failed to fetch projects");
      }

      setProjects(result.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Open Create Modal
  const openCreateModal = () => {
    setIsEditing(false);
    setSelectedProjectId(null);

    setProjectName("");
    setDescription("");
    setStatus("PLANNING");

    setError("");
    setSuccess("");
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (project) => {
    setIsEditing(true);
    setSelectedProjectId(project.id);

    setProjectName(project.name);
    setDescription(project.description || "");
    setStatus(project.status);

    setError("");
    setSuccess("");
    setShowModal(true);
  };

  // Close Modal
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setSelectedProjectId(null);
    setError("");
  };

  // Create / Update Project
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!projectName.trim()) {
      setError("Project name is required");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      let result;

      const projectData = {
        name: projectName.trim(),
        description: description.trim(),
        status,
      };

      if (isEditing) {
        result = await updateProject(
          selectedProjectId,
          projectData
        );
      } else {
        result = await createProject({
          name: projectData.name,
          description: projectData.description,
        });
      }

      if (!result.success) {
        throw new Error(
          result.message || "Project operation failed"
        );
      }

      setShowModal(false);
      setProjectName("");
      setDescription("");
      setStatus("PLANNING");
      setSelectedProjectId(null);

      setSuccess(
        isEditing
          ? "Project updated successfully!"
          : "Project created successfully!"
      );

      await fetchProjects();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(project.id);
      setError("");
      setSuccess("");

      const result = await deleteProject(project.id);

      if (!result.success) {
        throw new Error(
          result.message || "Failed to delete project"
        );
      }

      setSuccess("Project deleted successfully!");

      await fetchProjects();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete project"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Search Projects
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Projects
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and track your implementation projects.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Project
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>

      {/* Success Message */}
      {success && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </p>
      )}

      {/* Error Message */}
      {error && !showModal && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Loading */}
      {loading && (
        <p className="py-10 text-center text-sm text-slate-500">
          Loading projects...
        </p>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProjects.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
          <FolderKanban
            size={40}
            className="mx-auto mb-3 text-slate-300"
          />

          <h2 className="font-semibold text-slate-700">
            No Projects Found
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Create your first project to get started.
          </p>
        </div>
      )}

      {/* Project Cards */}
      {!loading && !error && filteredProjects.length > 0 && (
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <FolderKanban size={22} />
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {project.status.replace("_", " ")}
                </span>
              </div>

              <h2 className="text-lg font-semibold text-slate-800">
                {project.name}
              </h2>

              <p className="mt-2 min-h-10 text-sm text-slate-500">
                {project.description || "No description provided."}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Calendar size={14} />
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  {/* Edit Button */}
                  <button
                    onClick={() => openEditModal(project)}
                    disabled={deletingId === project.id}
                    className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteProject(project)}
                    disabled={deletingId === project.id}
                    className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    {deletingId === project.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {isEditing ? "Edit Project" : "Create New Project"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {isEditing
                    ? "Update your project details."
                    : "Enter your new project details."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="text-slate-400 hover:text-slate-700 disabled:opacity-50"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Project Name
                </label>

                <input
                  type="text"
                  placeholder="Enter project name"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  required
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  placeholder="Describe your project..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  disabled={saving}
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {isEditing && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Project Status
                  </label>

                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    disabled={saving}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="PLANNING">Planning</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="ON_HOLD">On Hold</option>
                  </select>
                </div>
              )}

              {/* Modal Error */}
              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || !projectName.trim()}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : isEditing
                      ? "Save Changes"
                      : "Create Project"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Projects;
