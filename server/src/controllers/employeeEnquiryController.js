
const pool = require("../config/database");

const allowedTypes = [
  "Contact",
  "Recruitment",
  "Visa Consultancy"
];

const allowedSources = ["Website", "Personal"];

const allowedStatuses = [
  "New",
  "Connected",
  "Follow-up",
  "Converted",
  "Rejected"
];

const isValidEmail = (email) =>
  !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const getPhone = (body) =>
  body.phone ||
  body.calling_number ||
  body.whatsapp_number ||
  null;

const validateStaff = async (staffId) => {
  if (!staffId) return true;

  const [rows] = await pool.query(
    "SELECT id FROM staff WHERE id = ? AND is_active = 1",
    [staffId]
  );

  return rows.length > 0;
};

// =========================================
// GET: ALL ENQUIRIES
// =========================================

const getAllEnquiries = async (req, res) => {
  try {
    const {
      search = "",
      type = "",
      source = "",
      job_status = ""
    } = req.query;

    let sql = `
      SELECT
        e.*,
        s.name AS assigned_staff_name
      FROM employee_enquiries e
      LEFT JOIN staff s ON e.assigned_staff_id = s.id
      WHERE e.deleted_at IS NULL
    `;

    const values = [];

    if (search.trim()) {
      const term = `%${search.trim()}%`;

      sql += `
        AND (
          e.full_name LIKE ?
          OR e.email LIKE ?
          OR e.calling_number LIKE ?
          OR e.whatsapp_number LIKE ?
          OR e.service LIKE ?
          OR e.message LIKE ?
          OR e.additional_info LIKE ?
          OR e.current_location LIKE ?
          OR e.preferred_job LIKE ?
          OR e.country LIKE ?
        )
      `;

      values.push(...Array(10).fill(term));
    }

    if (allowedTypes.includes(type)) {
      sql += " AND e.inquiry_type = ?";
      values.push(type);
    }

    if (allowedSources.includes(source)) {
      sql += " AND e.source = ?";
      values.push(source);
    }

    if (allowedStatuses.includes(job_status)) {
      sql += " AND e.job_status = ?";
      values.push(job_status);
    }

    sql += " ORDER BY e.created_at DESC";

    const [rows] = await pool.query(sql, values);

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    console.error("Get enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch employee enquiries."
    });
  }
};

// =========================================
// SHARED CREATE FUNCTION
// =========================================

const saveEnquiry = async (req, res, source) => {
  try {
    const body = req.body;

    const fullName = body.full_name?.trim();
    const email = body.email?.trim() || null;
    const phone = getPhone(body);
    const inquiryType = body.inquiry_type;
    const status = body.job_status || "New";

    if (!fullName || !inquiryType) {
      return res.status(400).json({
        success: false,
        message: "Full name and enquiry category are required."
      });
    }

    if (!allowedTypes.includes(inquiryType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry category."
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry stage."
      });
    }

    if (body.assigned_staff_id) {
      const validStaff = await validateStaff(
        body.assigned_staff_id
      );

      if (!validStaff) {
        return res.status(400).json({
          success: false,
          message: "Selected staff member is not active or does not exist."
        });
      }
    }

    const resumePath = req.file
      ? `/uploads/resumes/${req.file.filename}`
      : body.resume_path || null;

    const enquiryMessage =
      String(body.message || "").trim() || null;

    const submittedAdditionalInfo =
      String(body.additional_info || "").trim() || null;

    const additionalInfo =
      submittedAdditionalInfo ||
      (
        inquiryType === "Contact"
          ? enquiryMessage
          : null
      );

    const [result] = await pool.query(
      `INSERT INTO employee_enquiries (
        full_name,
        email,
        calling_number,
        whatsapp_number,
        country,
        service,
        inquiry_type,
        source,
        job_status,
        message,
        current_location,
        preferred_job,
        experience,
        resume_path,
        additional_info,
        assigned_staff_id,
        follow_up_date
      )
      VALUES (?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        email,
        phone,
        body.country || null,
        body.service || body.preferred_job || null,
        inquiryType,
        source,
        status,
        enquiryMessage,
        body.current_location || null,
        body.preferred_job || null,
        body.experience || null,
        resumePath,
        additionalInfo,
        body.assigned_staff_id || null,
        body.follow_up_date || null
      ]
    );

    res.status(201).json({
      success: true,
      message: "Employee enquiry created successfully.",
      enquiryId: result.insertId
    });

  } catch (error) {
    console.error("Create enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create employee enquiry."
    });
  }
};

// =========================================
// PUBLIC WEBSITE: SOURCE = WEBSITE
// =========================================

const createEnquiry = async (req, res) => {
  return saveEnquiry(req, res, "Website");
};

// =========================================
// ADMIN: SOURCE = PERSONAL
// =========================================

const createAdminEnquiry = async (req, res) => {
  return saveEnquiry(req, res, "Personal");
};

// =========================================
// GET: ONE ENQUIRY
// =========================================

const getEnquiryById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        e.*,
        s.name AS assigned_staff_name
       FROM employee_enquiries e
       LEFT JOIN staff s
         ON e.assigned_staff_id = s.id
       WHERE e.id = ?
         AND e.deleted_at IS NULL
       LIMIT 1`,
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "Employee enquiry not found."
      });
    }

    res.json({
      success: true,
      data: rows[0]
    });

  } catch (error) {
    console.error("Get enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch employee enquiry."
    });
  }
};

// =========================================
// UPDATE: ENQUIRY
// =========================================

const updateEnquiry = async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;

    const allowedFields = [
      "full_name",
      "email",
      "calling_number",
      "whatsapp_number",
      "country",
      "service",
      "inquiry_type",
      "job_status",
      "message",
      "current_location",
      "preferred_job",
      "experience",
      "additional_info",
      "assigned_staff_id",
      "follow_up_date"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updates[field] =
          body[field] === "" ? null : body[field];
      }
    });

    if (body.phone !== undefined) {
      updates.calling_number = body.phone || null;
    }

    if (req.file) {
      updates.resume_path =
        `/uploads/resumes/${req.file.filename}`;
    }

    if (!Object.keys(updates).length) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided."
      });
    }

    if (
      updates.full_name !== undefined &&
      !String(updates.full_name || "").trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Full name is required."
      });
    }

    if (
      updates.email !== undefined &&
      !isValidEmail(updates.email)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (
      updates.inquiry_type &&
      !allowedTypes.includes(updates.inquiry_type)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry category."
      });
    }

    if (
      updates.job_status &&
      !allowedStatuses.includes(updates.job_status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry stage."
      });
    }

    if (updates.assigned_staff_id) {
      const validStaff = await validateStaff(
        updates.assigned_staff_id
      );

      if (!validStaff) {
        return res.status(400).json({
          success: false,
          message: "Selected staff member is not active or does not exist."
        });
      }
    }

    const [existing] = await pool.query(
      `SELECT id
       FROM employee_enquiries
       WHERE id = ?
         AND deleted_at IS NULL`,
      [id]
    );

    if (!existing.length) {
      return res.status(404).json({
        success: false,
        message: "Employee enquiry not found."
      });
    }

    const fields = Object.keys(updates);
    const values = Object.values(updates);

    const setClause = fields
      .map((field) => `\`${field}\` = ?`)
      .join(", ");

    const [result] = await pool.query(
      `UPDATE employee_enquiries
       SET ${setClause}
       WHERE id = ?
         AND deleted_at IS NULL`,
      [...values, id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Employee enquiry not found."
      });
    }

    res.json({
      success: true,
      message: "Employee enquiry updated successfully."
    });

  } catch (error) {
    console.error("Update enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update employee enquiry."
    });
  }
};

// =========================================
// DELETE: SOFT DELETE
// =========================================

const deleteEnquiry = async (req, res) => {
  try {
    const [result] = await pool.query(
      `UPDATE employee_enquiries
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ?
         AND deleted_at IS NULL`,
      [req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Employee enquiry not found."
      });
    }

    res.json({
      success: true,
      message: "Employee enquiry deleted successfully."
    });

  } catch (error) {
    console.error("Delete enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete employee enquiry."
    });
  }
};

// =========================================
// EXPORTS
// =========================================

module.exports = {
  getAllEnquiries,
  createEnquiry,
  createAdminEnquiry,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry
};
