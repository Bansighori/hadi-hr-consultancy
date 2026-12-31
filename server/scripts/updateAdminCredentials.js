
require("dotenv").config();

const pool = require("../src/config/database");
const bcrypt = require("bcryptjs");

async function updateAdminCredentials() {
  let connection;

  try {
    const oldEmail = process.env.ADMIN_OLD_EMAIL?.trim().toLowerCase();
    const newEmail = process.env.ADMIN_NEW_EMAIL?.trim().toLowerCase();
    const newPassword = process.env.ADMIN_NEW_PASSWORD;

    if (!oldEmail || !newEmail || !newPassword) {
      throw new Error(
        "Please set ADMIN_OLD_EMAIL, ADMIN_NEW_EMAIL and ADMIN_NEW_PASSWORD in .env"
      );
    }

    if (newPassword.length < 8) {
      throw new Error("New password must contain at least 8 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      throw new Error("Please enter a valid new email address.");
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Find the existing admin account
    const [admins] = await connection.query(
      `SELECT id, email
       FROM admin_users
       WHERE email = ?
       LIMIT 1
       FOR UPDATE`,
      [oldEmail]
    );

    if (admins.length === 0) {
      throw new Error("Existing admin account was not found.");
    }

    const admin = admins[0];

    // Check whether another account already uses the new email
    const [duplicates] = await connection.query(
      `SELECT id
       FROM admin_users
       WHERE email = ? AND id <> ?
       LIMIT 1`,
      [newEmail, admin.id]
    );

    if (duplicates.length > 0) {
      throw new Error("The new email is already used by another account.");
    }

    // Hash the new password before saving
    const passwordHash = await bcrypt.hash(newPassword, 12);

    // Update the existing admin account
    await connection.query(
      `UPDATE admin_users
       SET email = ?, password_hash = ?
       WHERE id = ?`,
      [newEmail, passwordHash, admin.id]
    );

    await connection.commit();

    console.log("\nAdmin credentials updated successfully.");
    console.log("New login email:", newEmail);
    console.log("Password updated successfully.");
    console.log("You can now log in with your new credentials.");

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("\nAdmin update failed:", error.message);
    process.exitCode = 1;

  } finally {
    if (connection) {
      connection.release();
    }

    await pool.end();
  }
}

updateAdminCredentials();
