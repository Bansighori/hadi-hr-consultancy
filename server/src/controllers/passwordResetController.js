
const pool = require("../config/database");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const GENERIC_MESSAGE =
  "If an active admin account matches that email, a password reset link will be sent.";

// Create email transporter
const createTransporter = () => {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP email configuration is incomplete.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE).toLowerCase() === "true",
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });
};

// Send reset email
const sendResetEmail = async (email, resetUrl) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: email,
    subject: "HADI-AL-RUHYA MANAGEMENT CONSULTANCY - Reset Admin Password",

    text: `
You requested to reset your HADI-AL-RUHYA MANAGEMENT CONSULTANCY admin password.

Open this link to create a new password:

${resetUrl}

This link expires in 20 minutes and can only be used once.

If you did not request this, you can ignore this email.
`,

    html: `
      <div style="
        max-width:560px;
        margin:auto;
        padding:30px;
        font-family:Arial,sans-serif;
        color:#263348;
        background:#f5f6f9;
      ">
        <div style="
          background:#17263b;
          color:#ffffff;
          padding:24px;
          text-align:center;
        ">
          <h1 style="margin:0;color:#d6b16b;">HADI</h1>
          <p style="margin:6px 0 0;">HADI-AL-RUHYA MANAGEMENT CONSULTANCY</p>
        </div>

        <div style="
          background:#ffffff;
          padding:30px;
          border:1px solid #e5e7eb;
        ">
          <h2>Password Reset Request</h2>

          <p>
            We received a request to reset your administrator
            account password.
          </p>

          <p>
            Click the button below to choose a new password.
          </p>

          <div style="text-align:center;margin:30px 0;">
            <a
              href="${resetUrl}"
              style="
                display:inline-block;
                padding:13px 25px;
                color:#17263b;
                background:#d6b16b;
                text-decoration:none;
                font-weight:bold;
                border-radius:6px;
              "
            >
              Reset Password
            </a>
          </div>

          <p>
            This link expires in <strong>20 minutes</strong>
            and can only be used once.
          </p>

          <p style="font-size:13px;color:#778195;">
            If you did not request a password reset,
            please ignore this email.
          </p>
        </div>

        <p style="
          text-align:center;
          font-size:12px;
          color:#7b8494;
        ">
          © 2026 HADI-AL-RUHYA MANAGEMENT CONSULTANCY
        </p>
      </div>
    `
  });
};

// ============================================
// REQUEST PASSWORD RESET
// POST /api/auth/forgot-password
// ============================================

const requestAdminPasswordReset = async (req, res) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // Only active admin accounts can reset passwords.
    const [admins] = await pool.query(
      `SELECT id, email
       FROM admin_users
       WHERE email = ? AND is_active = TRUE
       LIMIT 1`,
      [email]
    );

    // Same response whether the account exists or not.
    if (admins.length === 0) {
      return res.json({
        success: true,
        message: GENERIC_MESSAGE
      });
    }

    const admin = admins[0];

    // Generate a cryptographically secure random token.
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Save only the SHA-256 hash in the database.
    const tokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // Invalidate previous unused reset links.
      await connection.query(
        `UPDATE admin_password_resets
         SET used_at = NOW()
         WHERE admin_id = ? AND used_at IS NULL`,
        [admin.id]
      );

      // New link expires after 20 minutes.
      await connection.query(
        `INSERT INTO admin_password_resets
          (admin_id, token_hash, expires_at)
         VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 20 MINUTE))`,
        [admin.id, tokenHash]
      );

      await connection.commit();

    } catch (error) {
      await connection.rollback();
      throw error;

    } finally {
      connection.release();
    }

    const frontendUrl = (
      process.env.FRONTEND_URL || "http://localhost:3000"
    ).replace(/\/+$/, "");

    const resetUrl =
      `${frontendUrl}/admin/reset-password?token=${resetToken}`;

    try {
      await sendResetEmail(admin.email, resetUrl);

    } catch (mailError) {
      // Invalidate token if the email could not be sent.
      await pool.query(
        `UPDATE admin_password_resets
         SET used_at = NOW()
         WHERE token_hash = ? AND used_at IS NULL`,
        [tokenHash]
      );

      console.error("Password reset email delivery failed:", mailError.message);
    }

    // Do not reveal whether the email belongs to an admin.
    return res.json({
      success: true,
      message: GENERIC_MESSAGE
    });

  } catch (error) {
    console.error("Password reset request error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to process the request. Please try again later."
    });
  }
};

// ============================================
// RESET ADMIN PASSWORD
// POST /api/auth/reset-password
// ============================================

const resetAdminPassword = async (req, res) => {
  let connection;

  try {
    const { token, newPassword, confirmPassword } = req.body;

    if (
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/i.test(token)
    ) {
      return res.status(400).json({
        success: false,
        message: "This password reset link is invalid or expired."
      });
    }

    if (
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter both password fields."
      });
    }

    if (newPassword.length < 6) {
  return res.status(400).json({
    success: false,
    message: "Password must contain at least 6 characters."
  });
}

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match."
      });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const passwordHash = await bcrypt.hash(newPassword, 12);

    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Lock and verify the unused, unexpired reset token.
    const [resetRecords] = await connection.query(
      `SELECT id, admin_id
       FROM admin_password_resets
       WHERE token_hash = ?
         AND used_at IS NULL
         AND expires_at > NOW()
       LIMIT 1
       FOR UPDATE`,
      [tokenHash]
    );

    if (resetRecords.length === 0) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "This password reset link is invalid or expired."
      });
    }

    const reset = resetRecords[0];

    // Update the existing admin password.
    const [updateResult] = await connection.query(
      `UPDATE admin_users
       SET password_hash = ?
       WHERE id = ? AND is_active = TRUE`,
      [passwordHash, reset.admin_id]
    );

    if (updateResult.affectedRows !== 1) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "This admin account is no longer available."
      });
    }

    // Mark every outstanding reset link for this admin as used.
    await connection.query(
      `UPDATE admin_password_resets
       SET used_at = NOW()
       WHERE admin_id = ? AND used_at IS NULL`,
      [reset.admin_id]
    );

    await connection.commit();

    return res.json({
      success: true,
      message: "Password reset successfully. You can now log in."
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Admin password reset error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password. Please try again."
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};

module.exports = {
  requestAdminPasswordReset,
  resetAdminPassword
};
