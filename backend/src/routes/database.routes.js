
import express from "express";
import { checkDatabase } from "../controllers/database.controller.js";

const router = express.Router();

router.get("/database", checkDatabase);

export default router;
