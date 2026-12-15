
import prisma from "../src/config/database.js";

const organizationId = "5686d606-3072-4aed-874f-c813a92d2540";

const employees = [
  {
    employeeCode: "EMP001",
    firstName: "Rahul",
    lastName: "Sharma",
    email: "rahul@brighttech.demo",
    department: "Engineering",
    designation: "Developer",
  },
  {
    employeeCode: "EMP002",
    firstName: "Priya",
    lastName: "Patel",
    email: "priya@brighttech.demo",
    department: "HR",
    designation: "HR Executive",
  },
  {
    employeeCode: "EMP003",
    firstName: "Amit",
    lastName: "Verma",
    email: "amit@brighttech.demo",
    department: "Finance",
    designation: "Accountant",
  },
];

async function seedEmployees() {
  try {
    for (const employee of employees) {
      await prisma.hRMSEmployee.upsert({
        where: {
          organizationId_employeeCode: {
            organizationId,
            employeeCode: employee.employeeCode,
          },
        },
        update: employee,
        create: {
          ...employee,
          organizationId,
        },
      });
    }

    console.log("HRMS employees seeded successfully!");
  } catch (error) {
    console.error("HRMS seed error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedEmployees();
