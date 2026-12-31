
const pool = require("../config/database");

const allowedStages = [
  "New",
  "Shortlisted",
  "Interview scheduled",
  "Interview completed",
  "Selected",
  "Hired",
  "Rejected",
  "Active",
  "Inactive"
];

const candidateFields = [
  "full_name",
  "email",
  "phone",
  "whatsapp_number",
  "country",
  "city",
  "applied_job_id",
  "stage",
  "resume_path",
  "notes",
  "assigned_staff_id",
  "nationality",
  "preferred_destination",
  "preferred_category",
  "experience",
  "skills",
  "education",
  "follow_up_on",
  "origin",
  "employee_enquiry_id",
  "employer_enquiry_id"
];

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Get all candidates
const getAllCandidates = async (req, res) => {
  try {
    const [candidates] = await pool.query(`
      SELECT
        c.*,
        j.job_title,
        s.name AS assigned_staff_name
      FROM candidates c
      LEFT JOIN jobs j ON c.applied_job_id = j.id
      LEFT JOIN staff s ON c.assigned_staff_id = s.id
      WHERE c.deleted_at IS NULL
      ORDER BY c.created_at DESC
    `);

    res.json({
      success: true,
      total: candidates.length,
      data: candidates
    });

  } catch (error) {
    console.error("Get candidates error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch candidates."
    });
  }
};

// Get candidate by ID
const getCandidateById = async (req, res) => {
  try {
    const { id } = req.params;

    const [candidates] = await pool.query(
      `SELECT
        c.*,
        j.job_title,
        s.name AS assigned_staff_name
       FROM candidates c
       LEFT JOIN jobs j ON c.applied_job_id = j.id
       LEFT JOIN staff s ON c.assigned_staff_id = s.id
       WHERE c.id = ? AND c.deleted_at IS NULL`,
      [id]
    );

    if (candidates.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    res.json({
      success: true,
      data: candidates[0]
    });

  } catch (error) {
    console.error("Get candidate error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch candidate."
    });
  }
};

// Create candidate
const createCandidate = async (req, res) => {
  try {
    const data = req.body;

    if (
      typeof data.full_name !== "string" ||
      !data.full_name.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Candidate name is required."
      });
    }

    if (
      data.email &&
      (typeof data.email !== "string" ||
        !isValidEmail(data.email.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (data.stage && !allowedStages.includes(data.stage)) {
      return res.status(400).json({
        success: false,
        message: "Invalid candidate stage."
      });
    }

    if (data.employee_enquiry_id && data.employer_enquiry_id) {
      return res.status(400).json({
        success: false,
        message: "A candidate can be linked to only one enquiry."
      });
    }

    const fields = candidateFields.filter(
      field => data[field] !== undefined
    );

    const values = fields.map(field => {
      if (field === "full_name") {
        return data[field].trim();
      }

      if (field === "email" && data[field]) {
        return data[field].trim().toLowerCase();
      }

      return data[field] ?? null;
    });

    const placeholders = fields.map(() => "?").join(", ");

    const [result] = await pool.query(
      `INSERT INTO candidates
       (${fields.map(field => `\`${field}\``).join(", ")})
       VALUES (${placeholders})`,
      values
    );

    res.status(201).json({
      success: true,
      message: "Candidate created successfully.",
      candidateId: result.insertId
    });

  } catch (error) {
    console.error("Create candidate error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create candidate."
    });
  }
};

// Update candidate
const updateCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const updates = {};

    for (const field of candidateFields) {
      if (data[field] !== undefined) {
        updates[field] = data[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided."
      });
    }

    if (
      updates.full_name !== undefined &&
      (typeof updates.full_name !== "string" ||
        !updates.full_name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Candidate name must be a valid non-empty string."
      });
    }

    if (
      updates.email &&
      (typeof updates.email !== "string" ||
        !isValidEmail(updates.email.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (
      updates.stage !== undefined &&
      !allowedStages.includes(updates.stage)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid candidate stage."
      });
    }

    const [existing] = await pool.query(
      `SELECT employee_enquiry_id, employer_enquiry_id
       FROM candidates
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    const employeeEnquiryId =
      updates.employee_enquiry_id !== undefined
        ? updates.employee_enquiry_id
        : existing[0].employee_enquiry_id;

    const employerEnquiryId =
      updates.employer_enquiry_id !== undefined
        ? updates.employer_enquiry_id
        : existing[0].employer_enquiry_id;

    if (employeeEnquiryId && employerEnquiryId) {
      return res.status(400).json({
        success: false,
        message: "A candidate can be linked to only one enquiry."
      });
    }

    const fields = Object.keys(updates);

    const values = fields.map(field => {
      if (field === "full_name" || field === "email") {
        return updates[field].trim().toLowerCase() === undefined
          ? null
          : updates[field].trim();
      }

      return updates[field] ?? null;
    });

    const setClause = fields
      .map(field => `\`${field}\` = ?`)
      .join(", ");

    await pool.query(
      `UPDATE candidates
       SET ${setClause}
       WHERE id = ? AND deleted_at IS NULL`,
      [...values, id]
    );

    res.json({
      success: true,
      message: "Candidate updated successfully."
    });

  } catch (error) {
    console.error("Update candidate error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update candidate."
    });
  }
};

// Update candidate stage
const updateCandidateStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { stage } = req.body;

    if (!allowedStages.includes(stage)) {
      return res.status(400).json({
        success: false,
        message: "Invalid candidate stage."
      });
    }

    const [result] = await pool.query(
      `UPDATE candidates
       SET stage = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [stage, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    res.json({
      success: true,
      message: "Candidate stage updated successfully."
    });

  } catch (error) {
    console.error("Update candidate stage error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update candidate stage."
    });
  }
};

// Soft delete candidate
const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      `UPDATE candidates
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    res.json({
      success: true,
      message: "Candidate deleted successfully."
    });

  } catch (error) {
    console.error("Delete candidate error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete candidate."
    });
  }
};

// Add candidate remark
const addCandidateRemark = async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req.body;

    if (typeof body !== "string" || !body.trim()) {
      return res.status(400).json({
        success: false,
        message: "Remark cannot be empty."
      });
    }

    const [candidate] = await pool.query(
      `SELECT id FROM candidates
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (candidate.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO remarks
       (remarkable_type, remarkable_id, body)
       VALUES (?, ?, ?)`,
      ["Candidate", id, body.trim()]
    );

    res.status(201).json({
      success: true,
      message: "Remark added successfully.",
      remarkId: result.insertId
    });

  } catch (error) {
    console.error("Add remark error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to add remark."
    });
  }
};

// Get candidate remarks
const getCandidateRemarks = async (req, res) => {
  try {
    const { id } = req.params;

    const [candidate] = await pool.query(
      `SELECT id FROM candidates
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (candidate.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    const [remarks] = await pool.query(
      `SELECT r.id, r.body, r.created_at, r.updated_at
       FROM remarks r
       WHERE r.remarkable_type = 'Candidate'
       AND r.remarkable_id = ?
       ORDER BY r.created_at DESC`,
      [id]
    );

    res.json({
      success: true,
      data: remarks
    });

  } catch (error) {
    console.error("Get remarks error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch remarks."
    });
  }
};

module.exports = {
  getAllCandidates,
  getCandidateById,
  createCandidate,
  updateCandidate,
  updateCandidateStage,
  deleteCandidate,
  addCandidateRemark,
  getCandidateRemarks
};
