
import dotenv from "dotenv";
dotenv.config();

import express from "express";

import healthRoutes from "./routes/health.routes.js";
import databaseRoutes from "./routes/database.routes.js";
import userRoutes from "./routes/user.routes.js";
import organizationRoutes from "./routes/organization.routes.js";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import requirementRoutes from "./routes/requirement.routes.js";
import documentRoutes from "./routes/document.routes.js";

import { errorHandler } from "./middlewares/error.middleware.js";

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Global middleware
app.use(express.json());

// API Routes
app.use("/api", healthRoutes);
app.use("/api", databaseRoutes);

app.use("/api/organizations", organizationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/requirements", requirementRoutes);
app.use("/api/documents", documentRoutes);

// Global Error Handler (must be last)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(
    `DeployPilot AI server running on http://localhost:${PORT}`
  );
});
