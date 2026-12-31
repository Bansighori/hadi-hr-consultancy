
const express = require("express");
const router = express.Router();
const { rateLimit } = require("express-rate-limit");

const {
  adminLogin,
  changeAdminPassword
} = require("../controllers/authController");

const {
  requestAdminPasswordReset,
  resetAdminPassword
} = require("../controllers/passwordResetController");

const authenticateAdmin = require("../middleware/authMiddleware");

// Limit repeated reset requests.
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});

const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please try again later."
  }
});

// Admin login
router.post("/login", adminLogin);

// Forgot password - public route
router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  requestAdminPasswordReset
);

// Reset password - public route
router.post(
  "/reset-password",
  resetPasswordLimiter,
  resetAdminPassword
);

// Verify admin token
router.get("/verify", authenticateAdmin, (req, res) => {
  res.json({
    success: true,
    message: "Admin authenticated successfully.",
    admin: req.admin
  });
});

// Change logged-in admin password
router.put(
  "/change-password",
  authenticateAdmin,
  changeAdminPassword
);

module.exports = router;
