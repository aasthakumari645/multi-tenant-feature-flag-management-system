const ApiError = require("../utils/ApiError");

// Usage: roleMiddleware(["ORG_ADMIN"]) - must run AFTER authMiddleware.
function roleMiddleware(allowedRoles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Not authenticated"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, "You do not have permission to perform this action"));
    }

    next();
  };
}

module.exports = roleMiddleware;
