
import express from "express";
import { hrmsLogin } from "../controllers/hrms-auth.controller.js";
import { authenticateHRMS } from "../middlewares/hrms-auth.middleware.js";
import { requireHRMSPermission } from "../middlewares/hrms-permission.middleware.js";

const router = express.Router();

// HRMS Login
router.post("/login", hrmsLogin);

// Protected HRMS Profile
router.get("/me", authenticateHRMS, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "HRMS profile fetched successfully",
    data: {
      user: req.hrmsUser,
    },
  });
});

export default router;
