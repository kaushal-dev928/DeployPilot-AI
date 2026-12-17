
import prisma from "../config/database.js";
import bcrypt from "bcryptjs";

// 1. Create Employee
export const createEmployee = async (organizationId, employeeData) => {
  const {
    employeeCode,
    firstName,
    lastName,
    email,
    department,
    designation,
  } = employeeData;

  if (
    !employeeCode ||
    !firstName ||
    !lastName ||
    !email ||
    !department ||
    !designation
  ) {
    throw new Error("All employee fields are required");
  }

  return await prisma.hRMSEmployee.create({
    data: {
      employeeCode: employeeCode.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      department: department.trim(),
      designation: designation.trim(),
      organizationId,
    },
  });
};

// 2. Update Employee
export const updateEmployee = async (
  organizationId,
  employeeId,
  updateData
) => {
  const employee = await prisma.hRMSEmployee.findFirst({
    where: { id: employeeId, organizationId },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  const allowedFields = [
    "firstName",
    "lastName",
    "email",
    "department",
    "designation",
    "status",
  ];

  const safeData = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      if (
        typeof updateData[field] !== "string" ||
        !updateData[field].trim()
      ) {
        throw new Error(`Invalid value for ${field}`);
      }

      safeData[field] =
        field === "email"
          ? updateData[field].trim().toLowerCase()
          : updateData[field].trim();
    }
  }

  if (Object.keys(safeData).length === 0) {
    throw new Error("No valid employee fields provided");
  }

  if (
    safeData.status &&
    !["ACTIVE", "INACTIVE"].includes(safeData.status)
  ) {
    throw new Error("Invalid employee status");
  }

  return await prisma.hRMSEmployee.update({
    where: { id: employeeId },
    data: safeData,
  });
};

// 3. Get Employee
export const getEmployee = async (organizationId, employeeId) => {
  return await prisma.hRMSEmployee.findFirst({
    where: { id: employeeId, organizationId },
  });
};

// 4. List Employees
export const listEmployees = async (organizationId) => {
  return await prisma.hRMSEmployee.findMany({
    where: { organizationId },
    orderBy: { createdAt: "asc" },
  });
};

// 5. Create HRMS User
export const createHRMSUser = async (organizationId, userData) => {
  const { email, password, roleId } = userData;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  if (typeof email !== "string" || !email.trim()) {
    throw new Error("Invalid email");
  }

  if (typeof password !== "string" || password.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  const normalizedEmail = email.trim().toLowerCase();

  let role;

  if (roleId) {
    role = await prisma.hRMSRole.findFirst({
      where: { id: roleId, organizationId },
    });
  } else {
    const defaultRoles = await createDefaultHRMSRoles(organizationId);
    role = defaultRoles.find((item) => item.name === "ADMIN");
  }

  if (!role) {
    throw new Error("HRMS role not found");
  }

  const existingUser = await prisma.hRMSUser.findFirst({
    where: { organizationId, email: normalizedEmail },
  });

  if (existingUser) {
    throw new Error("HRMS user already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  return prisma.hRMSUser.create({
    data: {
      email: normalizedEmail,
      password: hashedPassword,
      organizationId,
      roleId: role.id,
    },
    select: {
      id: true,
      email: true,
      status: true,
      roleId: true,
      organizationId: true,
      createdAt: true,
    },
  });
};

// 6. Update HRMS User
export const updateHRMSUser = async (
  organizationId,
  userId,
  updateData
) => {
  if (!userId) {
    throw new Error("User ID is required");
  }

  if (
    !updateData ||
    typeof updateData !== "object" ||
    Array.isArray(updateData)
  ) {
    throw new Error("Invalid update data");
  }

  const user = await prisma.hRMSUser.findFirst({
    where: { id: userId, organizationId },
  });

  if (!user) {
    throw new Error("HRMS user not found");
  }

  const allowedFields = ["email", "status", "roleId"];
  const safeData = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      if (
        typeof updateData[field] !== "string" ||
        !updateData[field].trim()
      ) {
        throw new Error(`Invalid value for ${field}`);
      }

      safeData[field] =
        field === "email"
          ? updateData[field].trim().toLowerCase()
          : updateData[field].trim();
    }
  }

  if (Object.keys(safeData).length === 0) {
    throw new Error("No valid HRMS user fields provided");
  }

  if (safeData.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(safeData.email)) {
      throw new Error("Invalid email format");
    }

    const duplicateUser = await prisma.hRMSUser.findFirst({
      where: {
        organizationId,
        email: safeData.email,
        NOT: { id: userId },
      },
    });

    if (duplicateUser) {
      throw new Error("Email already exists");
    }
  }

  if (
    safeData.status &&
    !["ACTIVE", "INACTIVE"].includes(safeData.status)
  ) {
    throw new Error("Invalid HRMS user status");
  }

  if (safeData.roleId) {
    const role = await prisma.hRMSRole.findFirst({
      where: { id: safeData.roleId, organizationId },
    });

    if (!role) {
      throw new Error("HRMS role not found");
    }
  }

  return await prisma.hRMSUser.update({
    where: { id: user.id },
    data: safeData,
    select: {
      id: true,
      email: true,
      status: true,
      roleId: true,
      organizationId: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

// 7. Authenticate HRMS User
export const authenticateHRMSUser = async (
  organizationId,
  credentials
) => {
  const { email, password } = credentials;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await prisma.hRMSUser.findUnique({
    where: {
      organizationId_email: {
        organizationId,
        email: normalizedEmail,
      },
    },
    include: {
      role: {
        select: {
          id: true,
          name: true,
          permissions: true,
        },
      },
    },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  if (user.status !== "ACTIVE") {
    throw new Error("HRMS user account is inactive");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  return {
    id: user.id,
    email: user.email,
    status: user.status,
    role: user.role,
  };
};


export const getLinkedHRMSEmployee = async (
  organizationId,
  hrmsUserId
) => {
  const user = await prisma.hRMSUser.findFirst({
    where: {
      id: hrmsUserId,
      organizationId,
      status: "ACTIVE",
    },
    select: {
      email: true,
    },
  });

  if (!user) {
    throw new Error("HRMS user not found");
  }

  const employee = await prisma.hRMSEmployee.findFirst({
    where: {
      organizationId,
      email: {
        equals: user.email,
        mode: "insensitive",
      },
      status: "ACTIVE",
    },
  });

  if (!employee) {
    throw new Error("No employee account is linked to this HRMS user");
  }

  return employee;
};


// 8. Create HRMS Role
export const createHRMSRole = async (organizationId, roleData) => {
  const {
    name,
    description,
    permissions = [],
  } = roleData;

  if (!name || !name.trim()) {
    throw new Error("Role name is required");
  }

  if (!Array.isArray(permissions)) {
    throw new Error("Permissions must be an array");
  }

  const allowedPermissions = [
    "EMPLOYEE_READ",
    "EMPLOYEE_CREATE",
    "EMPLOYEE_UPDATE",
    "EMPLOYEE_DELETE",
    "ATTENDANCE_READ",
    "ATTENDANCE_MANAGE",
    "LEAVE_READ",
    "LEAVE_APPLY",
    "LEAVE_MANAGE",
    "PAYROLL_READ",
    "PAYROLL_MANAGE",
  ];

  const invalidPermissions = permissions.filter(
    (permission) => !allowedPermissions.includes(permission)
  );

  if (invalidPermissions.length > 0) {
    throw new Error("Invalid permissions provided");
  }

  const normalizedName = name.trim().toUpperCase();

  return prisma.hRMSRole.upsert({
    where: {
      organizationId_name: {
        organizationId,
        name: normalizedName,
      },
    },
    update: {
      description,
      permissions,
    },
    create: {
      name: normalizedName,
      description,
      permissions,
      organizationId,
    },
  });
};

// 9. Create Default HRMS Roles

export const createDefaultHRMSRoles = async (organizationId) => {
  const defaultRoles = [
    {
      name: "ADMIN",
      description: "HRMS administrator with full management access",
      permissions: [
        "EMPLOYEE_READ",
        "EMPLOYEE_CREATE",
        "EMPLOYEE_UPDATE",
        "EMPLOYEE_DELETE",
        "ATTENDANCE_READ",
        "ATTENDANCE_MANAGE",
        "LEAVE_READ",
        "LEAVE_MANAGE",
        "PAYROLL_READ",
        "PAYROLL_MANAGE",
      ],
    },
    {
      name: "EMPLOYEE",
      description: "Standard employee access",
      permissions: [
        "EMPLOYEE_READ",
        "ATTENDANCE_READ",
        "LEAVE_READ",
        "LEAVE_APPLY",
        "PAYROLL_READ",
      ],
    },
  ];

  const roles = [];

  for (const roleData of defaultRoles) {
    const existingRole = await prisma.hRMSRole.findUnique({
      where: {
        organizationId_name: {
          organizationId,
          name: roleData.name,
        },
      },
    });

    let role;

    if (existingRole) {
      const existingPermissions = Array.isArray(
        existingRole.permissions
      )
        ? existingRole.permissions
        : [];

      const mergedPermissions = [
        ...new Set([
          ...existingPermissions,
          ...roleData.permissions,
        ]),
      ];

      role = await prisma.hRMSRole.update({
        where: {
          id: existingRole.id,
        },
        data: {
          permissions: mergedPermissions,
          description: roleData.description,
        },
      });
    } else {
      role = await prisma.hRMSRole.create({
        data: {
          ...roleData,
          organizationId,
        },
      });
    }

    roles.push(role);
  }

  return roles;
};


// 10. Create Employee Salary

export const createEmployeeSalary = async (
  organizationId,
  salaryData
) => {
  const {
    employeeId,
    baseSalary,
    allowances = 0,
    deductions = 0,
    currency = "INR",
    effectiveFrom,
  } = salaryData;

  // Required field validation
  if (!employeeId || baseSalary === undefined || !effectiveFrom) {
    throw new Error(
      "Employee ID, base salary and effective date are required"
    );
  }

  // Effective date validation
  const effectiveDate = new Date(effectiveFrom);

  if (Number.isNaN(effectiveDate.getTime())) {
    throw new Error("Invalid effective date");
  }

  // Salary amount validation
  const values = [baseSalary, allowances, deductions];

  if (
    values.some(
      (value) =>
        !Number.isFinite(Number(value)) ||
        Number(value) < 0
    ) ||
    Number(baseSalary) <= 0
  ) {
    throw new Error("Invalid salary amounts");
  }

  // Currency validation
  if (
    typeof currency !== "string" ||
    !/^[A-Z]{3}$/.test(currency)
  ) {
    throw new Error("Invalid currency code");
  }

  // Verify employee belongs to organization
  const employee = await prisma.hRMSEmployee.findFirst({
    where: {
      id: employeeId,
      organizationId,
    },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  // Create or update salary
  return prisma.hRMSSalary.upsert({
    where: {
      employeeId,
    },

    update: {
      baseSalary: Number(baseSalary),
      allowances: Number(allowances),
      deductions: Number(deductions),
      currency,
      effectiveFrom: effectiveDate,
    },

    create: {
      employeeId,
      organizationId,
      baseSalary: Number(baseSalary),
      allowances: Number(allowances),
      deductions: Number(deductions),
      currency,
      effectiveFrom: effectiveDate,
    },
  });
};


export const getEmployeeSalary = async (
  organizationId,
  employeeId
) => {
  if (!employeeId) {
    throw new Error("Employee ID is required");
  }

  const salary = await prisma.hRMSSalary.findFirst({
    where: { employeeId, organizationId },
    include: { employee: true },
  });

  if (!salary) {
    throw new Error("Salary record not found");
  }

  const netSalary =
    Number(salary.baseSalary) +
    Number(salary.allowances) -
    Number(salary.deductions);

  return {
    ...salary,
    netSalary,
  };
};

// 11. Apply For Leave
export const applyForLeave = async (organizationId, leaveData) => {
  const {
    employeeId,
    leaveType,
    startDate,
    endDate,
    reason,
  } = leaveData;

  if (!employeeId || !leaveType || !startDate || !endDate || !reason) {
    throw new Error("All leave application fields are required");
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    throw new Error("Invalid leave dates");
  }

  const employee = await prisma.hRMSEmployee.findFirst({
    where: { id: employeeId, organizationId },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  return prisma.hRMSLeaveRequest.create({
    data: {
      employeeId,
      organizationId,
      leaveType,
      startDate: start,
      endDate: end,
      reason,
    },
  });
};

// 12. Review Leave Request
export const reviewLeaveRequest = async (
  organizationId,
  leaveRequestId,
  reviewData
) => {
  const { status, reviewedBy, reviewComment } = reviewData;

  if (!["APPROVED", "REJECTED"].includes(status)) {
    throw new Error("Status must be APPROVED or REJECTED");
  }

  if (!reviewedBy) {
    throw new Error("Reviewer ID is required");
  }

  const leave = await prisma.hRMSLeaveRequest.findFirst({
    where: { id: leaveRequestId, organizationId },
  });

  if (!leave) {
    throw new Error("Leave request not found");
  }

  if (leave.status !== "PENDING") {
    throw new Error("Leave request has already been reviewed");
  }

  return prisma.hRMSLeaveRequest.update({
    where: { id: leaveRequestId },
    data: {
      status,
      reviewedBy,
      reviewedAt: new Date(),
      reviewComment: reviewComment || null,
    },
  });
};

// 13. Get HRMS Leave Requests

export const getHRMSLeaveRequests = async (
  organizationId,
  hrmsUserId = null
) => {
  let employeeId = null;

  // If an employee ID is not supplied by the caller,
  // identify the employee linked to the authenticated HRMS user.
  if (hrmsUserId) {
    const employee = await getLinkedHRMSEmployee(
      organizationId,
      hrmsUserId
    );

    employeeId = employee.id;
  }

  return prisma.hRMSLeaveRequest.findMany({
    where: {
      organizationId,
      ...(employeeId ? { employeeId } : {}),
    },
    include: {
      employee: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          employeeCode: true,
          department: true,
          designation: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};


// 14. Mark Daily Attendance
export const markDailyAttendance = async (
  organizationId,
  attendanceData
) => {
  const {
    employeeId,
    attendanceDate,
    checkIn,
    checkOut,
    status = "PRESENT",
    remarks,
  } = attendanceData;

  if (!employeeId || !attendanceDate) {
    throw new Error("Employee ID and attendance date are required");
  }

  const allowedStatuses = [
    "PRESENT",
    "ABSENT",
    "HALF_DAY",
    "ON_LEAVE",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid attendance status");
  }

  const date = new Date(attendanceDate);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid attendance date");
  }

  const employee = await prisma.hRMSEmployee.findFirst({
    where: { id: employeeId, organizationId },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  const parsedCheckIn = checkIn ? new Date(checkIn) : null;
  const parsedCheckOut = checkOut ? new Date(checkOut) : null;

  if (
    (parsedCheckIn && Number.isNaN(parsedCheckIn.getTime())) ||
    (parsedCheckOut && Number.isNaN(parsedCheckOut.getTime()))
  ) {
    throw new Error("Invalid check-in or check-out time");
  }

  if (parsedCheckIn && parsedCheckOut && parsedCheckOut < parsedCheckIn) {
    throw new Error("Check-out cannot be before check-in");
  }

  const dayStart = new Date(date);
  dayStart.setUTCHours(0, 0, 0, 0);

  const dayEnd = new Date(dayStart);
  dayEnd.setUTCDate(dayEnd.getUTCDate() + 1);

  return prisma.hRMSAttendance.upsert({
    where: {
      organizationId_employeeId_attendanceDate: {
        organizationId,
        employeeId,
        attendanceDate: dayStart,
      },
    },
    update: {
      checkIn: parsedCheckIn,
      checkOut: parsedCheckOut,
      status,
      remarks: remarks || null,
    },
    create: {
      organizationId,
      employeeId,
      attendanceDate: dayStart,
      checkIn: parsedCheckIn,
      checkOut: parsedCheckOut,
      status,
      remarks: remarks || null,
    },
  });
};

// 15. Get Attendance History
export const getAttendanceHistory = async (
  organizationId,
  employeeId
) => {
  if (!employeeId) {
    throw new Error("Employee ID is required");
  }

  const employee = await prisma.hRMSEmployee.findFirst({
    where: { id: employeeId, organizationId },
    select: { id: true },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  return prisma.hRMSAttendance.findMany({
    where: {
      organizationId,
      employeeId,
    },
    orderBy: { attendanceDate: "desc" },
  });
};

// 16. Verify HRMS Login
export const verifyHRMSLogin = async (organizationId, credentials) => {
  const { email, password } = credentials;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = await authenticateHRMSUser(organizationId, {
    email,
    password,
  });

  if (!user) {
    throw new Error("HRMS login verification failed");
  }

  return {
    verified: true,
    message: "HRMS login verified successfully",
    user: {
      id: user.id,
      email: user.email,
      status: user.status,
      role: user.role,
    },
  };
};
