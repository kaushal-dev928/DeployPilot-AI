
import {
  applyForLeave,
  reviewLeaveRequest,
  getHRMSLeaveRequests,
  getLinkedHRMSEmployee,
} from "../adapters/hrms.adapter.js";

// Apply for leave
export const applyHRMSLeave = async (req, res, next) => {
  try {
    const isAdmin = req.hrmsUser.role === "ADMIN";

    let employeeId;

    if (isAdmin) {
      employeeId = req.body.employeeId;
    } else {
      // Employee ID is determined by the authenticated user's email.
      const employee = await getLinkedHRMSEmployee(
        req.hrmsUser.organizationId,
        req.hrmsUser.id
      );

      employeeId = employee.id;
    }

    const leave = await applyForLeave(
      req.hrmsUser.organizationId,
      {
        ...req.body,
        employeeId,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Leave application submitted successfully",
      data: { leave },
    });
  } catch (error) {
    if (
      error.message === "All leave application fields are required" ||
      error.message === "Invalid leave dates"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (
      error.message === "Employee not found" ||
      error.message === "No employee account is linked to this HRMS user" ||
      error.message === "HRMS user not found"
    ) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Approve or reject leave request
export const reviewHRMSLeave = async (req, res, next) => {
  try {
    const { leaveRequestId } = req.params;

    const leave = await reviewLeaveRequest(
      req.hrmsUser.organizationId,
      leaveRequestId,
      {
        ...req.body,
        reviewedBy: req.hrmsUser.id,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Leave request reviewed successfully",
      data: { leave },
    });
  } catch (error) {
    if (
      error.message === "Status must be APPROVED or REJECTED" ||
      error.message === "Leave request has already been reviewed"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (
      error.message === "Reviewer ID is required" ||
      error.message === "Leave request not found"
    ) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Get leave requests
export const getHRMSLeaves = async (req, res, next) => {
  try {
    const isAdmin = req.hrmsUser.role === "ADMIN";

    const leaves = await getHRMSLeaveRequests(
      req.hrmsUser.organizationId,
      isAdmin ? null : req.hrmsUser.id
    );

    return res.status(200).json({
      success: true,
      message: "Leave requests fetched successfully",
      data: {
        leaves,
        total: leaves.length,
      },
    });
  } catch (error) {
    if (
      error.message === "No employee account is linked to this HRMS user" ||
      error.message === "HRMS user not found"
    ) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};
