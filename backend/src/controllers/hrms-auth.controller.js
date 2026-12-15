
import jwt from "jsonwebtoken";
import prisma from "../config/database.js";
import { authenticateHRMSUser } from "../adapters/hrms.adapter.js";

export const hrmsLogin = async (req, res, next) => {
  try {
    const { organizationSlug, email, password } = req.body;

    if (!organizationSlug || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Organization slug, email and password are required",
      });
    }

    const organization = await prisma.organization.findUnique({
      where: {
        slug: organizationSlug,
      },
      select: {
        id: true,
      },
    });

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const user = await authenticateHRMSUser(organization.id, {
      email,
      password,
    });

    if (!user.role) {
      return res.status(403).json({
        success: false,
        message: "No HRMS role assigned to this user",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        organizationId: organization.id,
        roleId: user.role.id,
      },
      process.env.HRMS_JWT_SECRET,
      {
        expiresIn: "1h",
        issuer: "deploypilot-hrms",
        audience: "deploypilot-hrms-users",
      }
    );

    return res.status(200).json({
      success: true,
      message: "HRMS login successful",
      data: {
        user,
        token,
        tokenType: "Bearer",
        expiresIn: "1h",
      },
    });
  } catch (error) {
    if (
      error.message === "Invalid email or password" ||
      error.message === "HRMS user account is inactive"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    next(error);
  }
};
