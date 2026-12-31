const db = require("../config/database");

// ============================================
// GET ALL EMPLOYER ENQUIRIES
// ============================================

const getAllEmployerEnquiries = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT
          e.*,
          s.name AS assigned_staff_name
       FROM employer_enquiries e
       LEFT JOIN staff s
          ON e.assigned_staff_id = s.id
       WHERE e.deleted_at IS NULL
       ORDER BY e.created_at DESC`
    );

    return res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get employer enquiries error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch employer enquiries.",
    });
  }
};

// ============================================
// VALIDATE EMPLOYER ENQUIRY
// ============================================

const validateEmployerEnquiry = (data) => {
  const {
    company_name,
    contact_person,
    email,
    number_of_positions,
  } = data;

  if (!company_name || !company_name.trim()) {
    return "Company name is required.";
  }

  if (!contact_person || !contact_person.trim()) {
    return "Contact person is required.";
  }

  if (!email || !email.trim()) {
    return "Email address is required.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  const positions = Number(number_of_positions);

  if (!Number.isInteger(positions) || positions <= 0) {
    return "Number of positions must be a positive integer.";
  }

  return null;
};

// ============================================
// CREATE PUBLIC EMPLOYER ENQUIRY
// ============================================

const createEmployerEnquiry = async (req, res) => {
  try {
    const validationError = validateEmployerEnquiry(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const {
      company_name,
      contact_person,
      email,
      phone,
      company_location,
      industry,
      number_of_positions,
      recruitment_requirements,
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO employer_enquiries (
          company_name,
          contact_person,
          email,
          phone,
          company_location,
          industry,
          number_of_positions,
          recruitment_requirements,
          source,
          job_status,
          assigned_staff_id,
          follow_up_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        company_name.trim(),
        contact_person.trim(),
        email.trim(),
        phone || null,
        company_location || null,
        industry || null,
        Number(number_of_positions),
        recruitment_requirements || null,
        "Website",
        "New",
        null,
        null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Employer enquiry submitted successfully.",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    console.error("Create public employer enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit employer enquiry.",
    });
  }
};

// ============================================
// CREATE ADMIN EMPLOYER ENQUIRY
// ============================================

const createAdminEmployerEnquiry = async (req, res) => {
  try {
    const validationError = validateEmployerEnquiry(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const {
      company_name,
      contact_person,
      email,
      phone,
      company_location,
      industry,
      number_of_positions,
      recruitment_requirements,
      job_status,
      assigned_staff_id,
      follow_up_date,
    } = req.body;

    const allowedStatuses = [
      "New",
      "Connected",
      "Follow-up",
      "Converted",
      "Rejected",
    ];

    const status = job_status || "New";

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const [result] = await db.query(
      `INSERT INTO employer_enquiries (
          company_name,
          contact_person,
          email,
          phone,
          company_location,
          industry,
          number_of_positions,
          recruitment_requirements,
          source,
          job_status,
          assigned_staff_id,
          follow_up_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        company_name.trim(),
        contact_person.trim(),
        email.trim(),
        phone || null,
        company_location || null,
        industry || null,
        Number(number_of_positions),
        recruitment_requirements || null,
        "Personal",
        status,
        assigned_staff_id || null,
        follow_up_date || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Employer enquiry added successfully.",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    console.error("Create admin employer enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add employer enquiry.",
    });
  }
};

// ============================================
// GET EMPLOYER ENQUIRY BY ID
// ============================================

const getEmployerEnquiryById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `SELECT
          e.*,
          s.name AS assigned_staff_name
       FROM employer_enquiries e
       LEFT JOIN staff s
          ON e.assigned_staff_id = s.id
       WHERE e.id = ?
         AND e.deleted_at IS NULL
       LIMIT 1`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employer enquiry not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get employer enquiry details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch employer enquiry details.",
    });
  }
};

// ============================================
// UPDATE EMPLOYER ENQUIRY
// Only internal management fields are editable
// ============================================

const updateEmployerEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      job_status,
      assigned_staff_id,
      follow_up_date,
    } = req.body;

    const allowedStatuses = [
      "New",
      "Connected",
      "Follow-up",
      "Converted",
      "Rejected",
    ];

    if (job_status && !allowedStatuses.includes(job_status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const [existing] = await db.query(
      `SELECT id
       FROM employer_enquiries
       WHERE id = ?
         AND deleted_at IS NULL
       LIMIT 1`,
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employer enquiry not found.",
      });
    }

    const updates = [];
    const values = [];

    if (job_status !== undefined) {
      updates.push("job_status = ?");
      values.push(job_status);
    }

    if (assigned_staff_id !== undefined) {
      updates.push("assigned_staff_id = ?");
      values.push(assigned_staff_id || null);
    }

    if (follow_up_date !== undefined) {
      updates.push("follow_up_date = ?");
      values.push(follow_up_date || null);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update.",
      });
    }

    values.push(id);

    await db.query(
      `UPDATE employer_enquiries
       SET ${updates.join(", ")}
       WHERE id = ?
         AND deleted_at IS NULL`,
      values
    );

    return res.status(200).json({
      success: true,
      message: "Employer enquiry updated successfully.",
    });
  } catch (error) {
    console.error("Update employer enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update employer enquiry.",
    });
  }
};

// ============================================
// SOFT DELETE EMPLOYER ENQUIRY
// ============================================

const deleteEmployerEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      `UPDATE employer_enquiries
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ?
         AND deleted_at IS NULL`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Employer enquiry not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employer enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Delete employer enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete employer enquiry.",
    });
  }
};

// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
  getAllEmployerEnquiries,
  createEmployerEnquiry,
  createAdminEmployerEnquiry,
  getEmployerEnquiryById,
  updateEmployerEnquiry,
  deleteEmployerEnquiry,
};