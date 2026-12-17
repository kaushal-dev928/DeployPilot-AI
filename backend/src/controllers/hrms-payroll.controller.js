
import {
  createEmployeeSalary,
  getEmployeeSalary,
  getLinkedHRMSEmployee,
} from "../adapters/hrms.adapter.js";

// Create or update employee salary (Admin only)
export const saveHRMSSalary = async (req, res, next) => {
  try {
    const salary = await createEmployeeSalary(
      req.hrmsUser.organizationId,
      req.body
    );

    const netSalary =
      Number(salary.baseSalary) +
      Number(salary.allowances) -
      Number(salary.deductions);

    return res.status(200).json({
      success: true,
      message: "Employee salary saved successfully",
      data: {
        ...salary,
        netSalary,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get employee salary
export const getHRMSSalary = async (req, res, next) => {
  try {
    const isAdmin = req.hrmsUser.role === "ADMIN";

    let employeeId = req.params.employeeId;

    // Employees can only access their own salary
    if (!isAdmin) {
      const employee = await getLinkedHRMSEmployee(
        req.hrmsUser.organizationId,
        req.hrmsUser.id
      );

      if (!employee) {
        return res.status(404).json({
          success: false,
          message: "Linked employee record not found",
        });
      }

      employeeId = employee.id;
    }

    const salary = await getEmployeeSalary(
      req.hrmsUser.organizationId,
      employeeId
    );

    return res.status(200).json({
      success: true,
      data: salary,
    });
  } catch (error) {
    next(error);
  }
};
