
import { useEffect, useState } from "react";

import {
  Wallet,
  Users,
  IndianRupee,
  Save,
  Search,
  RefreshCw,
} from "lucide-react";

import {
  getHRMSSalary,
  saveHRMSSalary,
} from "../services/hrmsPayrollService";

import { getHRMSEmployees } from "../services/hrmsEmployeeService";

function HRMSPayroll() {
  const storedUser = JSON.parse(
    localStorage.getItem("hrmsUser") || "{}"
  );

  const role =
    typeof storedUser.role === "string"
      ? storedUser.role
      : storedUser.role?.name;

  const isAdmin = role === "ADMIN";

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [salary, setSalary] = useState(null);

  const [formData, setFormData] = useState({
    employeeId: "",
    baseSalary: "",
    allowances: "0",
    deductions: "0",
    currency: "INR",
    effectiveFrom: new Date().toISOString().split("T")[0],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    initializePayroll();
  }, []);

  // Initialize Payroll
  const initializePayroll = async () => {
    try {
      setLoading(true);
      setError("");

      if (isAdmin) {
        const response = await getHRMSEmployees();

        // Actual API response:
        // response.data.employees = employee array
        const employeeList = Array.isArray(response?.data?.employees)
          ? response.data.employees
          : [];

        setEmployees(employeeList);

        if (employeeList.length > 0) {
  const firstEmployeeId = employeeList[0].id;

  setSelectedEmployee(firstEmployeeId);

  setFormData((prev) => ({
    ...prev,
    employeeId: firstEmployeeId,
  }));

  // Fetch saved salary when Payroll page loads
  await fetchSalary(firstEmployeeId);
}
      } else {
        await fetchSalary("");
      }
    } catch (err) {
      console.error("Payroll initialization error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load payroll information"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch Salary
  const fetchSalary = async (employeeId) => {
    try {
      setError("");
      setSuccess("");
      setSalary(null);

      const response = await getHRMSSalary(employeeId);

      setSalary(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("No salary record found for this employee.");
      } else {
        setError(
          err.response?.data?.message ||
            "Failed to fetch salary details"
        );
      }
    }
  };

  // Employee Selection
  const handleEmployeeChange = (employeeId) => {
    setSelectedEmployee(employeeId);
    setSalary(null);
    setError("");
    setSuccess("");

    setFormData((prev) => ({
      ...prev,
      employeeId,
    }));

    if (employeeId) {
      fetchSalary(employeeId);
    }
  };

  // Form Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save Salary
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await saveHRMSSalary({
        ...formData,
        baseSalary: Number(formData.baseSalary),
        allowances: Number(formData.allowances),
        deductions: Number(formData.deductions),
      });

      setSuccess("Salary saved successfully.");

      await fetchSalary(selectedEmployee);
    } catch (err) {
      console.error("Save salary error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to save salary"
      );
    } finally {
      setSaving(false);
    }
  };

  // Filter Employees
  const filteredEmployees = employees.filter((employee) => {
    const fullName =
      `${employee.firstName || ""} ${employee.lastName || ""}`
        .toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      employee.employeeCode
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  // Net Salary Calculation
  const netSalary = salary
    ? Number(salary.baseSalary) +
      Number(salary.allowances) -
      Number(salary.deductions)
    : 0;

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <RefreshCw
          className="animate-spin text-blue-600"
          size={28}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Payroll Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          {isAdmin
            ? "Manage employee salary records and compensation."
            : "View your salary and compensation details."}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Admin Employee Selection */}
      {isAdmin && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <Users size={20} className="text-blue-600" />

            <h2 className="font-semibold text-gray-900">
              Select Employee
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Employee
              </label>

              <select
                value={selectedEmployee}
                onChange={(e) =>
                  handleEmployeeChange(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="">Select employee</option>

                {filteredEmployees.map((employee) => (
                  <option
                    key={employee.id}
                    value={employee.id}
                  >
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Search Employee
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or employee ID"
                  className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Salary Details */}
      {salary && (
        <div className="grid gap-4 md:grid-cols-4">
          <SalaryCard
            title="Basic Salary"
            amount={salary.baseSalary}
            icon={<Wallet />}
            currency={salary.currency}
          />

          <SalaryCard
            title="Allowances"
            amount={salary.allowances}
            icon={<IndianRupee />}
            currency={salary.currency}
          />

          <SalaryCard
            title="Deductions"
            amount={salary.deductions}
            icon={<IndianRupee />}
            currency={salary.currency}
          />

          <SalaryCard
            title="Net Salary"
            amount={netSalary}
            icon={<Wallet />}
            currency={salary.currency}
          />
        </div>
      )}

      {/* Admin Salary Form */}
      {isAdmin && (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Create / Update Salary
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter salary details for the selected employee.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                label="Basic Salary"
                name="baseSalary"
                type="number"
                value={formData.baseSalary}
                onChange={handleChange}
                required
              />

              <FormField
                label="Allowances"
                name="allowances"
                type="number"
                value={formData.allowances}
                onChange={handleChange}
              />

              <FormField
                label="Deductions"
                name="deductions"
                type="number"
                value={formData.deductions}
                onChange={handleChange}
              />

              <FormField
                label="Effective From"
                name="effectiveFrom"
                type="date"
                value={formData.effectiveFrom}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={
                  saving ||
                  !selectedEmployee ||
                  !formData.baseSalary
                }
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={17} />

                {saving ? "Saving..." : "Save Salary"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employee Salary Information */}
      {!salary && !isAdmin && !error && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <Wallet
            size={36}
            className="mx-auto mb-3 text-gray-400"
          />

          <h2 className="font-semibold text-gray-800">
            Salary information unavailable
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your salary record has not been added yet.
          </p>
        </div>
      )}

      {/* Salary Metadata */}
      {salary && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-3 font-semibold text-gray-900">
            Salary Information
          </h2>

          <div className="grid gap-3 text-sm md:grid-cols-2">
            <p className="text-gray-600">
              Employee:{" "}
              <span className="font-medium text-gray-900">
                {salary.employee?.firstName}{" "}
                {salary.employee?.lastName}
              </span>
            </p>

            <p className="text-gray-600">
              Employee ID:{" "}
              <span className="font-medium text-gray-900">
                {salary.employee?.employeeCode || "-"}
              </span>
            </p>

            <p className="text-gray-600">
              Currency:{" "}
              <span className="font-medium text-gray-900">
                {salary.currency}
              </span>
            </p>

            <p className="text-gray-600">
              Effective From:{" "}
              <span className="font-medium text-gray-900">
                {salary.effectiveFrom
                  ? new Date(
                      salary.effectiveFrom
                    ).toLocaleDateString()
                  : "-"}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Salary Card Component
function SalaryCard({ title, amount, icon, currency }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <span className="text-blue-600">{icon}</span>
      </div>

      <p className="text-2xl font-bold text-gray-900">
        {currency}{" "}
        {Number(amount || 0).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </p>
    </div>
  );
}

// Form Field Component
function FormField({
  label,
  name,
  type,
  value,
  onChange,
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        min={type === "number" ? "0" : undefined}
        step={type === "number" ? "0.01" : undefined}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default HRMSPayroll;
