
import {
  Users,
  UserCheck,
  CalendarCheck,
  Wallet,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const employees = [
  {
    name: "Rahul Sharma",
    id: "EMP001",
    department: "Engineering",
    role: "Software Developer",
    status: "ACTIVE",
  },
  {
    name: "Priya Patel",
    id: "EMP002",
    department: "Human Resources",
    role: "HR Executive",
    status: "ACTIVE",
  },
  {
    name: "Amit Kumar",
    id: "EMP003",
    department: "Finance",
    role: "Accountant",
    status: "ACTIVE",
  },
  {
    name: "Sneha Joshi",
    id: "EMP004",
    department: "Engineering",
    role: "Frontend Developer",
    status: "ON LEAVE",
  },
];

const stats = [
  {
    title: "Total Employees",
    value: "7",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Employees",
    value: "6",
    icon: UserCheck,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Present Today",
    value: "5",
    icon: CalendarCheck,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Pending Leaves",
    value: "2",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
];

function HRMS() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          HRMS Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage employees, attendance, leave and payroll.
        </p>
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

      <div className="grid gap-5 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Attendance Overview
            </h2>
            <CalendarCheck size={20} className="text-blue-600" />
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Present</span>
                <span className="font-semibold text-green-600">5</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[71%] rounded-full bg-green-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">On Leave</span>
                <span className="font-semibold text-amber-600">1</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[14%] rounded-full bg-amber-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Absent</span>
                <span className="font-semibold text-red-600">1</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[14%] rounded-full bg-red-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Payroll Overview
            </h2>
            <Wallet size={20} className="text-blue-600" />
          </div>

          <p className="text-sm text-slate-500">
            Monthly Payroll
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            ₹3,50,000
          </h2>

          <div className="mt-5 rounded-lg bg-green-50 p-4">
            <p className="text-sm font-medium text-green-700">
              Payroll Overview Available
            </p>
            <p className="mt-1 text-xs text-green-600">
              Review employee salary information and payroll records.
            </p>
          </div>
        </div>

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">
            Recent Employees
          </h2>

          <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {employee.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {employee.id}
                    </p>
                  </td>

                  <td className="py-4 text-sm text-slate-600">
                    {employee.department}
                  </td>

                  <td className="py-4 text-sm text-slate-600">
                    {employee.role}
                  </td>

                  <td className="py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      employee.status === "ACTIVE"
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {employee.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default HRMS;
