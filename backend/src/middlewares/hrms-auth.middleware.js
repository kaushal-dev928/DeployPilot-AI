
import jwt from "jsonwebtoken";
import { createHmac } from "node:crypto";
import prisma from "../config/database.js";

export const authenticateHRMS = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "HRMS authentication token is required",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!process.env.HRMS_JWT_SECRET) {
      throw new Error("HRMS_JWT_SECRET is not configured");
    }

    console.log(
      "HRMS VERIFY FINGERPRINT:",
      createHmac("sha256", process.env.HRMS_JWT_SECRET)
        .update("deploypilot-check")
        .digest("hex")
        .slice(0, 12)
    );

    const decoded = jwt.verify(
      token,
      process.env.HRMS_JWT_SECRET,
      {
        issuer: "deploypilot-hrms",
        audience: "deploypilot-hrms-users",
      }
    );

    const user = await prisma.hRMSUser.findFirst({
      where: {
        id: decoded.userId,
        organizationId: decoded.organizationId,
        status: "ACTIVE",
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

    if (!user || !user.role) {
      return res.status(401).json({
        success: false,
        message: "Invalid HRMS user or role",
      });
    }

    req.hrmsUser = {
      id: user.id,
      email: user.email,
      organizationId: user.organizationId,
      role: user.role.name,
      roleId: user.role.id,
      permissions: user.role.permissions,
    };

    next();
  } catch (error) {
    console.error("HRMS JWT ERROR:", error.name, error.message);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired HRMS token",
      });
    }

    next(error);
  }
};
