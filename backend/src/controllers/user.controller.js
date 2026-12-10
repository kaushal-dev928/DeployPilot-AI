
export const getProfile = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    data: {
      userId: req.user.userId,
      organizationId: req.user.organizationId,
      role: req.user.role,
    },
  });
};
