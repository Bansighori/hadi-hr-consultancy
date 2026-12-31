
const pool = require("../config/database");

// Validate positive integer ID
const isValidId = (id) => {
  return (
    (typeof id === "number" ||
      (typeof id === "string" && /^\d+$/.test(id))) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0
  );
};

// Validate email
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Validate active status
const isValidStatus = (status) => {
  return [0, 1, true, false].includes(status);
};

// Get all active staff members
const getAllStaff = async (req, res) => {
  try {
    const [staff] = await pool.query(`
      SELECT *
      FROM staff
      WHERE is_active = 1
      ORDER BY created_at DESC
    `);

    res.json({
      success: true,
      total: staff.length,
      data: staff
    });

  } catch (error) {
    console.error("Get staff error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch staff members."
    });
  }
};

// Get one staff member
const getStaffById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID."
      });
    }

    const [staff] = await pool.query(
      "SELECT * FROM staff WHERE id = ?",
      [id]
    );

    if (staff.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found."
      });
    }

    res.json({
      success: true,
      data: staff[0]
    });

  } catch (error) {
    console.error("Get staff error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch staff member."
    });
  }
};

// Create staff member
const createStaff = async (req, res) => {
  try {
    const {
      name,
      email = null,
      phone = null,
      designation = null,
      is_active = 1
    } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Staff name is required."
      });
    }

    if (
      email !== null &&
      (typeof email !== "string" ||
        !isValidEmail(email.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (
      phone !== null &&
      typeof phone !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be valid text."
      });
    }

    if (!isValidStatus(is_active)) {
      return res.status(400).json({
        success: false,
        message: "Invalid active status."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO staff
       (name, email, phone, designation, is_active)
       VALUES (?, ?, ?, ?, ?)`,
      [
        name.trim(),
        email ? email.trim().toLowerCase() : null,
        phone,
        designation,
        is_active ? 1 : 0
      ]
    );

    res.status(201).json({
      success: true,
      message: "Staff member created successfully.",
      staffId: result.insertId
    });

  } catch (error) {
    console.error("Create staff error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create staff member."
    });
  }
};

// Update staff member
const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID."
      });
    }

    const {
      name,
      email,
      phone,
      designation,
      is_active
    } = req.body;

    const [existing] = await pool.query(
      "SELECT * FROM staff WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found."
      });
    }

    if (
      name !== undefined &&
      (typeof name !== "string" || !name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Staff name cannot be empty."
      });
    }

    if (
      email !== undefined &&
      email !== null &&
      (typeof email !== "string" ||
        !isValidEmail(email.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (
      phone !== undefined &&
      phone !== null &&
      typeof phone !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be valid text."
      });
    }

    if (
      is_active !== undefined &&
      !isValidStatus(is_active)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid active status."
      });
    }

    const updates = {};

    if (name !== undefined) {
      updates.name = name.trim();
    }

    if (email !== undefined) {
      updates.email = email
        ? email.trim().toLowerCase()
        : null;
    }

    if (phone !== undefined) {
      updates.phone = phone;
    }

    if (designation !== undefined) {
      updates.designation = designation;
    }

    if (is_active !== undefined) {
      updates.is_active = is_active ? 1 : 0;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided."
      });
    }

    const fields = Object.keys(updates);

    const setClause = fields
      .map(field => `\`${field}\` = ?`)
      .join(", ");

    await pool.query(
      `UPDATE staff
       SET ${setClause}
       WHERE id = ?`,
      [...Object.values(updates), id]
    );

    res.json({
      success: true,
      message: "Staff member updated successfully."
    });

  } catch (error) {
    console.error("Update staff error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update staff member."
    });
  }
};

// Activate or deactivate staff member
const updateStaffStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID."
      });
    }

    if (!isValidStatus(is_active)) {
      return res.status(400).json({
        success: false,
        message: "is_active must be 0 or 1."
      });
    }

    const [result] = await pool.query(
      "UPDATE staff SET is_active = ? WHERE id = ?",
      [is_active ? 1 : 0, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found."
      });
    }

    res.json({
      success: true,
      message: "Staff status updated successfully."
    });

  } catch (error) {
    console.error("Staff status error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update staff status."
    });
  }
};

// Soft delete staff member by deactivating
const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID."
      });
    }

    const [result] = await pool.query(
      `UPDATE staff
       SET is_active = 0
       WHERE id = ? AND is_active = 1`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Active staff member not found."
      });
    }

    res.json({
      success: true,
      message: "Staff member deactivated successfully."
    });

  } catch (error) {
    console.error("Delete staff error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to deactivate staff member."
    });
  }
};

module.exports = {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  updateStaffStatus,
  deleteStaff
};
