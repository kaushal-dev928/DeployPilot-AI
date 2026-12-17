
import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  RefreshCw,
  FileText,
  AlertCircle,
} from "lucide-react";

import {
  applyHRMSLeave,
  reviewHRMSLeave,
  getHRMSLeaves,
} from "../services/hrmsLeaveService";

import { getHRMSEmployees } from "../services/hrmsEmployeeService";

function HRMSLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [reviewingId, setReviewingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    employeeId: "",
    leaveType: "CASUAL",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const user = JSON.parse(
    localStorage.getItem("hrmsUser") || "null"
  );

  const roleName =
    typeof user?.role === "string"
      ? user.role
      : user?.role?.name;

  const isAdmin = roleName === "ADMIN";

  const fetchLeaves = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getHRMSLeaves();
      setLeaves(response.data?.leaves || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch leave requests."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchEmployees = useCallback(async () => {
    if (!isAdmin) return;

    try {
      const response = await getHRMSEmployees();
      setEmployees(response.data?.employees || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch employees."
      );
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchLeaves();

    if (isAdmin) {
      fetchEmployees();
    }
  }, [fetchLeaves, fetchEmployees, isAdmin]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleApplyLeave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      (isAdmin && !formData.employeeId) ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.reason.trim()
    ) {
      setError("Please fill all required leave fields.");
      return;
    }

    if (formData.endDate < formData.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        ...formData,
        employeeId: isAdmin ? formData.employeeId : undefined,
      };

      await applyHRMSLeave(payload);

      setSuccess("Leave application submitted successfully.");

      setShowModal(false);

      setFormData({
        employeeId: "",
        leaveType: "CASUAL",
        startDate: "",
        endDate: "",
        reason: "",
      });

      await fetchLeaves();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit leave application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReview = async (leaveRequestId, decision) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${decision.toLowerCase()} this leave request?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");
      setReviewingId(leaveRequestId);

      await reviewHRMSLeave(leaveRequestId, decision);

      setSuccess(
        `Leave request ${decision.toLowerCase()} successfully.`
      );

      await fetchLeaves();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to review leave request."
      );
    } finally {
      setReviewingId(null);
    }
  };

  const pendingCount = leaves.filter(
    (leave) => leave.status === "PENDING"
  ).length;

  const approvedCount = leaves.filter(
    (leave) => leave.status === "APPROVED"
  ).length;

  const rejectedCount = leaves.filter(
    (leave) => leave.status === "REJECTED"
  ).length;

  const statusStyle = (status) => {
    const styles = {
      PENDING: "bg-yellow-100 text-yellow-700",
      APPROVED: "bg-green-100 text-green-700",
      REJECTED: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const filteredLeaves = leaves.filter((leave) => {
    const employee = leave.employee;

    const employeeName = employee
      ? `${employee.firstName} ${employee.lastName}`
      : "";

    const matchesSearch =
      employeeName.toLowerCase().includes(search.toLowerCase()) ||
      (employee?.employeeCode || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (leave.leaveType || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "ALL" ||
      leave.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Leave Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {isAdmin
              ? "Manage employee leave applications and approvals."
              : "Apply for leave and track your leave applications."}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchLeaves}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <CalendarDays size={17} />
            Apply Leave
          </button>
        </div>
      </div>

      {/* Alerts */}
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

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Requests</p>
            <FileText className="text-blue-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {leaves.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Pending</p>
            <Clock className="text-yellow-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {pendingCount}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Approved</p>
            <CheckCircle className="text-green-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {approvedCount}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Rejected</p>
            <XCircle className="text-red-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {rejectedCount}
          </h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder={
              isAdmin
                ? "Search employee, code or leave type..."
                : "Search leave type..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="ALL">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {/* Leave Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900">
            Leave Applications
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredLeaves.length} records found
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">
            Loading leave requests...
          </div>
        ) : filteredLeaves.length === 0 ? (
          <div className="p-12 text-center">
            <CalendarDays
              size={36}
              className="mx-auto mb-3 text-gray-300"
            />
            <p className="font-medium text-gray-700">
              No leave requests found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Leave applications will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Leave Type</th>
                  <th className="px-5 py-3">Duration</th>
                  <th className="px-5 py-3">Reason</th>
                  <th className="px-5 py-3">Status</th>
                  {isAdmin && (
                    <th className="px-5 py-3">Actions</th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {leave.employee
                          ? `${leave.employee.firstName} ${leave.employee.lastName}`
                          : "Unknown Employee"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {leave.employee?.employeeCode || "—"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                      {leave.leaveType}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {new Date(leave.startDate).toLocaleDateString()}
                      <span className="mx-1">-</span>
                      {new Date(leave.endDate).toLocaleDateString()}
                    </td>

                    <td className="max-w-48 px-5 py-4 text-gray-600">
                      <p className="truncate" title={leave.reason}>
                        {leave.reason}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(
                          leave.status
                        )}`}
                      >
                        {leave.status}
                      </span>
                    </td>

                    {isAdmin && (
                      <td className="whitespace-nowrap px-5 py-4">
                        {leave.status === "PENDING" ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleReview(leave.id, "APPROVED")
                              }
                              disabled={reviewingId === leave.id}
                              title="Approve"
                              className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 disabled:opacity-50"
                            >
                              <CheckCircle size={17} />
                            </button>

                            <button
                              onClick={() =>
                                handleReview(leave.id, "REJECTED")
                              }
                              disabled={reviewingId === leave.id}
                              title="Reject"
                              className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              <XCircle size={17} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">
                            Reviewed
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Apply Leave Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Apply for Leave
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-xl text-gray-400 hover:text-gray-700"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleApplyLeave} className="space-y-4">
              {isAdmin && (
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Select Employee
                  </label>

                  <select
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Choose employee</option>

                    {employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {employee.firstName} {employee.lastName} (
                        {employee.employeeCode})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {!isAdmin && (
                <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
                  Your leave application will be submitted under your employee account.
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Leave Type
                </label>

                <select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="CASUAL">Casual Leave</option>
                  <option value="SICK">Sick Leave</option>
                  <option value="EARNED">Earned Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    End Date
                  </label>

                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Reason
                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  rows={4}
                  required
                  placeholder="Enter reason for leave..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HRMSLeaves;
