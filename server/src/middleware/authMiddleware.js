
const jwt = require("jsonwebtoken");

const authenticateAdmin = (req, res, next) => {
  try {
    // Check server configuration
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication is not configured."
      });
    }

    // Check authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required."
      });
    }

    const token = authHeader.slice(7).trim();

    if (!token || token.split(".").length !== 3) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token."
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    // Validate token payload
    if (
      !decoded ||
      typeof decoded !== "object" ||
      !Number.isSafeInteger(Number(decoded.id)) ||
      Number(decoded.id) <= 0
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    req.admin = {
      id: Number(decoded.id),
      email: decoded.email,
      name: decoded.name
    };

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }
};

module.exports = authenticateAdmin;
