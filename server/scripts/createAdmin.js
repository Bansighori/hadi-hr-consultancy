
const pool = require("../src/config/database");
const bcrypt = require("bcryptjs");

async function createAdmin() {
  try {
    const name = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!name || !email || !password) {
  throw new Error("Admin environment variables are required.");
}

    const [existing] = await pool.query(
      "SELECT id FROM admin_users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      console.log("Admin account already exists.");
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await pool.query(
      `INSERT INTO admin_users (name, email, password_hash)
       VALUES (?, ?, ?)`,
      [name, email, passwordHash]
    );

    console.log("Admin account created successfully.");
    console.log("Email:", email);
    console.log("Change the temporary password before production.");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await pool.end();
  }
}

createAdmin();
