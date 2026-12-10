
import express from "express";
import { getProfile } from "../controllers/user.controller.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/profile", authenticateUser, getProfile);

export default router;
