
import prisma from "../config/database.js";

// Get all employees
export const getHRMSEmployees = async (req, res, next) => {
  try {
    const employees = await prisma.hRMSEmployee.findMany({
      where: {
        organizationId: req.hrmsUser.organizationId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "HRMS employees fetched successfully",
      data: {
        employees,
        total: employees.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Create employee
export const createHRMSEmployee = async (req, res, next) => {
  try {
    const {
      employeeCode,
      firstName,
      lastName,
      email,
      department,
      designation,
    } = req.body;

    if (
      !employeeCode ||
      !firstName ||
      !lastName ||
      !email ||
      !department ||
      !designation
    ) {
      return res.status(400).json({
        success: false,
        message: "All employee fields are required",
      });
    }

    const employee = await prisma.hRMSEmployee.create({
      data: {
        employeeCode: employeeCode.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        department: department.trim(),
        designation: designation.trim(),
        organizationId: req.hrmsUser.organizationId,
      },
    });

    return res.status(201).json({
      success: true,
      message: "HRMS employee created successfully",
      data: { employee },
    });
  } catch (error) {
  console.error("Create HRMS Employee Error:", error);

  if (error.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "Employee code or email already exists",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
};

// Update employee
export const updateHRMSEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.params;

    const allowedFields = [
      "firstName",
      "lastName",
      "email",
      "department",
      "designation",
      "status",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (
          typeof req.body[field] !== "string" ||
          !req.body[field].trim()
        ) {
          return res.status(400).json({
            success: false,
            message: `Invalid value for ${field}`,
          });
        }

        updateData[field] =
          field === "email"
            ? req.body[field].trim().toLowerCase()
            : req.body[field].trim();
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one valid field is required",
      });
    }

    const existingEmployee = await prisma.hRMSEmployee.findFirst({
      where: {
        id: employeeId,
        organizationId: req.hrmsUser.organizationId,
      },
    });

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    const employee = await prisma.hRMSEmployee.update({
      where: { id: existingEmployee.id },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: "HRMS employee updated successfully",
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};

// Get single employee
export const getHRMSEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.params;

    const employee = await prisma.hRMSEmployee.findFirst({
      where: {
        id: employeeId,
        organizationId: req.hrmsUser.organizationId,
      },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "HRMS employee fetched successfully",
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};