
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Clock,
  Users,
  RefreshCw,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { getHRMSEmployees } from "../services/hrmsEmployeeService";
import {
  markHRMSAttendance,
  getHRMSAttendanceHistory,
} from "../services/hrmsAttendanceService";

const getToday = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
};

function HRMSAttendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(getToday());
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [status, setStatus] = useState("PRESENT");
  const [remarks, setRemarks] = useState("");

  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await getHRMSEmployees();
        const employeeList = response.data?.employees || [];

        setEmployees(employeeList);

        if (employeeList.length > 0) {
          setEmployeeId(employeeList[0].id);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load employees."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const fetchAttendanceHistory = async (id) => {
    if (!id) {
      setAttendance([]);
      return;
    }

    try {
      setHistoryLoading(true);
      setError("");

      const response = await getHRMSAttendanceHistory(id);
      setAttendance(response.data?.attendance || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load attendance history."
      );
      setAttendance([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (employeeId) {
      fetchAttendanceHistory(employeeId);
    }
  }, [employeeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!employeeId || !attendanceDate) {
      setError("Please select an employee and attendance date.");
      return;
    }

    if (checkIn && checkOut && checkOut < checkIn) {
      setError("Check-out time cannot be before check-in time.");
      return;
    }

    try {
      setSubmitting(true);

      await markHRMSAttendance({
        employeeId,
        attendanceDate,
        checkIn: checkIn
          ? `${attendanceDate}T${checkIn}:00`
          : null,
        checkOut: checkOut
          ? `${attendanceDate}T${checkOut}:00`
          : null,
        status,
        remarks,
      });

      setSuccess("Attendance marked successfully.");

      await fetchAttendanceHistory(employeeId);

      setCheckIn("");
      setCheckOut("");
      setRemarks("");
      setStatus("PRESENT");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to mark attendance."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedEmployee = employees.find(
    (employee) => employee.id === employeeId
  );

  const statusStyle = (value) => {
    const styles = {
      PRESENT: "bg-green-100 text-green-700",
      ABSENT: "bg-red-100 text-red-700",
      HALF_DAY: "bg-yellow-100 text-yellow-700",
      ON_LEAVE: "bg-blue-100 text-blue-700",
    };

    return styles[value] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Attendance Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Mark daily attendance and view employee attendance history.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-1">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
              <CalendarCheck size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Mark Attendance
              </h2>
              <p className="text-xs text-gray-500">
                Enter daily attendance details
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Select Employee
              </label>

              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                disabled={loading || employees.length === 0}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                required
              >
                <option value="">Select employee</option>

                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Attendance Date
              </label>

              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Attendance Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="PRESENT">Present</option>
                <option value="ABSENT">Absent</option>
                <option value="HALF_DAY">Half Day</option>
                <option value="ON_LEAVE">On Leave</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Check In
                </label>

                <input
                  type="time"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Check Out
                </label>

                <input
                  type="time"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Remarks
              </label>

              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={3}
                placeholder="Optional remarks..."
                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || loading || !employeeId}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CheckCircle size={17} />
              {submitting ? "Saving..." : "Mark Attendance"}
            </button>
          </form>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Total Records</p>
                <CalendarCheck className="text-blue-600" size={20} />
              </div>

              <p className="mt-3 text-2xl font-bold text-gray-900">
                {attendance.length}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Selected Employee</p>
                <Users className="text-purple-600" size={20} />
              </div>

              <p className="mt-3 truncate text-lg font-bold text-gray-900">
                {selectedEmployee
                  ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}`
                  : "No employee selected"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="font-semibold text-gray-900">
                  Attendance History
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Records for the selected employee
                </p>
              </div>

              <button
                type="button"
                onClick={() => fetchAttendanceHistory(employeeId)}
                disabled={!employeeId || historyLoading}
                className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                title="Refresh history"
              >
                <RefreshCw
                  size={17}
                  className={historyLoading ? "animate-spin" : ""}
                />
              </button>
            </div>

            {historyLoading ? (
              <div className="p-10 text-center text-sm text-gray-500">
                Loading attendance history...
              </div>
            ) : attendance.length === 0 ? (
              <div className="p-10 text-center">
                <Clock
                  size={32}
                  className="mx-auto mb-3 text-gray-300"
                />
                <p className="font-medium text-gray-700">
                  No attendance records found
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Mark attendance to see records here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                    <tr>
                      <th className="px-5 py-3">Date</th>
                      <th className="px-5 py-3">Check In</th>
                      <th className="px-5 py-3">Check Out</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {attendance.map((record) => (
                      <tr key={record.id}>
                        <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                          {new Date(
                            record.attendanceDate
                          ).toLocaleDateString()}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {record.checkIn
                            ? new Date(record.checkIn).toLocaleTimeString(
                                [],
                                { hour: "2-digit", minute: "2-digit" }
                              )
                            : "—"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {record.checkOut
                            ? new Date(record.checkOut).toLocaleTimeString(
                                [],
                                { hour: "2-digit", minute: "2-digit" }
                              )
                            : "—"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(
                              record.status
                            )}`}
                          >
                            {record.status.replace("_", " ")}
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
      </div>
    </div>
  );
}

export default HRMSAttendance;
