
export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "DeployPilot AI Backend is running!",
    environment: process.env.NODE_ENV,
  });
};
