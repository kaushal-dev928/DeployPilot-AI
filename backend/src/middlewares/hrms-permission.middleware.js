
export const requireHRMSPermission = (...requiredPermissions) => {
  return (req, res, next) => {
    try {
      if (!req.hrmsUser) {
        return res.status(401).json({
          success: false,
          message: "HRMS authentication required",
        });
      }

      const userPermissions = req.hrmsUser.permissions || [];

      const hasPermission = requiredPermissions.every(
        (permission) => userPermissions.includes(permission)
      );

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to perform this action",
          requiredPermissions,
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
