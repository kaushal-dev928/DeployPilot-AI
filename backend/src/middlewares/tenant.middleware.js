
export const validateTenant = (req, res, next) => {
  try {
    if (!req.user || !req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: "Organization access denied",
      });
    }

    // Extract organization ID from verified JWT
    req.organizationId = req.user.organizationId;

    next();

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Tenant validation failed",
    });
  }
};
