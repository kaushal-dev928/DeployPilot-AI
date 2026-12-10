export const getAdminDashboard = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to Company Admin Dashboard",
    data: {
      userId: req.user.userId,
      role: req.user.role,
      organizationId: req.user.organizationId,
    },
  });
};