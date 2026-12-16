
import {
  FolderKanban,
  FileText,
  ListChecks,
  CheckCircle,
  Clock,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "Total Projects",
    value: "12",
    change: "Projects overview",
    icon: FolderKanban,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Requirements",
    value: "28",
    change: "Customer requirements",
    icon: FileText,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Implementation Tasks",
    value: "45",
    change: "AI generated tasks",
    icon: ListChecks,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Completed Tasks",
    value: "32",
    change: "Execution completed",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, Admin 👋
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Here's what's happening with your implementation workspace.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                {stat.change}
              </p>
            </div>
          );
        })}
      </section>

      {/* Project Overview */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Projects
            </h2>

            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View all
            </button>
          </div>

          <div className="mt-6 space-y-5">
            {[
              {
                name: "HRMS Implementation",
                organization: "BrightTech Solutions",
                progress: 75,
              },
              {
                name: "Customer Onboarding Platform",
                organization: "TechNova",
                progress: 45,
              },
              {
                name: "Employee Management System",
                organization: "InnovateTech",
                progress: 60,
              },
            ].map((project) => (
              <div key={project.name}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {project.organization}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-slate-700">
                    {project.progress}%
                  </span>
                </div>

                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Activity size={20} className="text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>
          </div>

          <div className="mt-6 space-y-6">
            <div className="flex gap-3">
              <CheckCircle size={19} className="shrink-0 text-green-600" />
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Task completed
                </p>
                <p className="text-xs text-slate-500">
                  Employee management workflow
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock size={19} className="shrink-0 text-orange-500" />
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Approval pending
                </p>
                <p className="text-xs text-slate-500">
                  Implementation task awaiting review
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText size={19} className="shrink-0 text-purple-600" />
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Requirement created
                </p>
                <p className="text-xs text-slate-500">
                  New customer requirement added
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
