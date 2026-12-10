
import dotenv from "dotenv";

dotenv.config();

const { default: express } = await import("express");
const { default: healthRoutes } = await import("./routes/health.routes.js");
const { default: databaseRoutes } = await import("./routes/database.routes.js");
const { default: userRoutes } = await import("./routes/user.routes.js");

const { default: organizationRoutes } = await import(
  "./routes/organization.routes.js"
);

const { default: authRoutes } = await import(
  "./routes/auth.routes.js"
);

const { default: projectRoutes } = await import("./routes/project.routes.js");

const { default: adminRoutes } = await import("./routes/admin.routes.js");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api", databaseRoutes);


app.use("/api/organizations", organizationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/projects", projectRoutes);

app.listen(PORT, () => {
  console.log(`DeployPilot AI server running on http://localhost:${PORT}`);
});
