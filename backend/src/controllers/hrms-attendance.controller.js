
import {
  markDailyAttendance,
  getAttendanceHistory,
} from "../adapters/hrms.adapter.js";

// Mark or update daily attendance
export const markHRMSAttendance = async (req, res, next) => {
  try {
    const attendance = await markDailyAttendance(
      req.hrmsUser.organizationId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Attendance marked successfully",
      data: { attendance },
    });
  } catch (error) {
    if (
      error.message === "Employee ID and attendance date are required" ||
      error.message === "Invalid attendance status" ||
      error.message === "Invalid attendance date" ||
      error.message === "Invalid check-in or check-out time" ||
      error.message === "Check-out cannot be before check-in"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message === "Employee not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Get attendance history of an employee
export const getHRMSAttendanceHistory = async (req, res, next) => {
  try {
    const { employeeId } = req.params;

    const attendance = await getAttendanceHistory(
      req.hrmsUser.organizationId,
      employeeId
    );

    return res.status(200).json({
      success: true,
      message: "Attendance history fetched successfully",
      data: {
        attendance,
        total: attendance.length,
      },
    });
  } catch (error) {
    if (error.message === "Employee ID is required") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message === "Employee not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};
