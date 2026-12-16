
import {
  FolderKanban,
  Plus,
  Search,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

const projects = [
  {
    name: "HRMS Implementation",
    client: "BrightTech Solutions",
    status: "IN PROGRESS",
    progress: 75,
    tasks: "12 / 16",
    date: "Dec 25, 2026",
  },
  {
    name: "Customer Onboarding Platform",
    client: "TechNova",
    status: "IN PROGRESS",
    progress: 45,
    tasks: "9 / 20",
    date: "Dec 30, 2026",
  },
  {
    name: "Employee Management System",
    client: "InnovateTech",
    status: "PLANNING",
    progress: 20,
    tasks: "3 / 15",
    date: "Jan 10, 2027",
  },
];

function Projects() {
  return (
    <div className="space-y-6">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Projects
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and track your implementation projects.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
          <Plus size={18} />
          Create Project
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full text-sm outline-none"
          />
        </div>

        <select className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none">
          <option>All Projects</option>
          <option>In Progress</option>
          <option>Planning</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.name}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <FolderKanban size={22} />
              </div>

              <button className="text-slate-400 hover:text-blue-600">
                <ArrowUpRight size={20} />
              </button>
            </div>

            <h2 className="text-lg font-semibold text-slate-800">
              {project.name}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {project.client}
            </p>

            <div className="my-5 flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  project.status === "IN PROGRESS"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {project.status}
              </span>

              <span className="text-sm font-semibold text-slate-700">
                {project.progress}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${project.progress}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span>{project.tasks} Tasks</span>

              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {project.date}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Projects;
