
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  CalendarCheck,
  Wallet,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import { getHRMSEmployees } from "../services/hrmsEmployeeService";

function HRMS() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getHRMSEmployees();

        setEmployees(response.data?.employees || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load employee data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "ACTIVE"
  ).length;

  const stats = [
    {
      title: "Total Employees",
      value: loading ? "..." : totalEmployees,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Employees",
      value: loading ? "..." : activeEmployees,
      icon: UserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Present Today",
      value: "N/A",
      icon: CalendarCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Pending Leaves",
      value: "N/A",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          HRMS Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage employees, attendance, leave and payroll.
        </p>
      </div>

      {/* Statistics */}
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

      {/* Attendance and Payroll */}
      <div className="grid gap-5 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Attendance Overview
            </h2>

            <CalendarCheck size={20} className="text-blue-600" />
          </div>

          <div className="flex min-h-36 flex-col items-center justify-center text-center">
            <CalendarCheck size={32} className="text-slate-300" />

            <p className="mt-3 text-sm font-medium text-slate-600">
              Attendance summary unavailable
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Attendance dashboard integration is pending.
            </p>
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
            N/A
          </h2>

          <div className="mt-5 rounded-lg bg-blue-50 p-4">
            <p className="text-sm font-medium text-blue-700">
              Payroll Integration Pending
            </p>

            <p className="mt-1 text-xs text-blue-600">
              Payroll summary will be available after backend integration.
            </p>
          </div>
        </div>

      </div>

      {/* Recent Employees */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">

        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">
            Recent Employees
          </h2>

          <button
            type="button"
            disabled
            className="flex items-center gap-1 text-sm font-medium text-slate-400"
          >
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Loading employees...
          </div>
        ) : error ? (
          <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        ) : employees.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No employees found.
          </div>
        ) : (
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
                {employees.slice(0, 5).map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-slate-50 last:border-0"
                  >
                    <td className="py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {employee.firstName} {employee.lastName}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {employee.employeeCode}
                      </p>
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {employee.department}
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {employee.designation}
                    </td>

                    <td className="py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          employee.status === "ACTIVE"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default HRMS;
