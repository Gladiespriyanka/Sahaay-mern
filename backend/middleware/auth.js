const jwt = require("jsonwebtoken");
const UserService = require("../services/userService");

// Verify JWT token
const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        message: "No token provided, access denied",
        error: "MISSING_TOKEN",
      });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback-secret-key",
    );

    // Find user
    const user = await UserService.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: "Invalid token, user not found",
        error: "INVALID_TOKEN",
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        message: "Account is deactivated",
        error: "ACCOUNT_DEACTIVATED",
      });
    }

    // Add user to request object (remove password for security)
    req.user = UserService.getPublicProfile(user);
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        error: "INVALID_TOKEN",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        error: "TOKEN_EXPIRED",
      });
    }

    res.status(500).json({
      message: "Server error during authentication",
      error: "AUTH_SERVER_ERROR",
    });
  }
};

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback-secret-key",
    );
    const user = await UserService.findById(decoded.userId);

    req.user =
      user && user.isActive ? UserService.getPublicProfile(user) : null;
    next();
  } catch (error) {
    // Don't fail, just set user to null
    req.user = null;
    next();
  }
};

// Check if user owns resource
const checkOwnership = (Model, resourceIdParam = "id") => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params[resourceIdParam];
      const resource = await Model.findById(resourceId);

      if (!resource) {
        return res.status(404).json({
          message: "Resource not found",
          error: "RESOURCE_NOT_FOUND",
        });
      }

      // Check if user owns the resource
      if (
        resource.user &&
        resource.user.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          message: "Access denied - you do not own this resource",
          error: "ACCESS_DENIED",
        });
      }

      req.resource = resource;
      next();
    } catch (error) {
      console.error("Ownership check error:", error);
      res.status(500).json({
        message: "Server error during ownership check",
        error: "OWNERSHIP_CHECK_ERROR",
      });
    }
  };
};

// Admin middleware
const isAdmin = (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({
      message: "Access denied - admin privileges required",
      error: "ADMIN_REQUIRED",
    });
  }
  next();
};

// Rate limiting for sensitive operations
const sensitiveOperationLimit = require("express-rate-limit")({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs for sensitive operations
  message: {
    message: "Too many sensitive operations attempted, please try again later",
    error: "RATE_LIMIT_EXCEEDED",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  auth,
  optionalAuth,
  checkOwnership,
  isAdmin,
  sensitiveOperationLimit,
};
