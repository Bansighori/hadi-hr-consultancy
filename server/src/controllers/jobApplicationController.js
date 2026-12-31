
const pool = require("../config/database");

const fs = require("fs");

const allowedStatuses = [
  "new",
  "under_review",
  "shortlisted",
  "interview_scheduled",
  "interview",
  "selected",
  "rejected",
  "completed",
  "closed"
];

// Validate positive integer IDs
const isValidId = (id) => {
  return (
    (typeof id === "number" || 
      (typeof id === "string" && /^\d+$/.test(id))) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0
  );
};

// Validate optional notes
const isValidNotes = (notes) => {
  return notes === null || typeof notes === "string";
};

// Get all job applications
const getAllApplications = async (req, res) => {
  try {
    const [applications] = await pool.query(`
      SELECT
        ja.*,
        c.full_name AS candidate_name,
        c.email AS candidate_email,
c.phone AS candidate_phone,
c.city AS candidate_city,
c.country AS candidate_country,
c.experience AS candidate_experience,
c.preferred_destination,
c.preferred_category,
c.resume_path,
        j.job_title,
        s.name AS assigned_staff_name
      FROM job_applications ja
      LEFT JOIN candidates c
        ON ja.candidate_id = c.id
        AND c.deleted_at IS NULL
      LEFT JOIN jobs j
        ON ja.vacancy_id = j.id
        AND j.deleted_at IS NULL
      LEFT JOIN staff s
        ON ja.staff_member_id = s.id
      WHERE ja.deleted_at IS NULL
      ORDER BY ja.created_at DESC
    `);

    res.json({
      success: true,
      total: applications.length,
      data: applications
    });

  } catch (error) {
    console.error("Get applications error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch applications."
    });
  }
};

// Get one application
const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const [applications] = await pool.query(`
      SELECT
        ja.*,
        c.full_name AS candidate_name,
        c.email AS candidate_email,
c.phone AS candidate_phone,
c.city AS candidate_city,
c.country AS candidate_country,
c.experience AS candidate_experience,
c.preferred_destination,
c.preferred_category,
c.resume_path,
        j.job_title,
        s.name AS assigned_staff_name
      FROM job_applications ja
      LEFT JOIN candidates c
        ON ja.candidate_id = c.id
        AND c.deleted_at IS NULL
      LEFT JOIN jobs j
        ON ja.vacancy_id = j.id
        AND j.deleted_at IS NULL
      LEFT JOIN staff s
        ON ja.staff_member_id = s.id
      WHERE ja.id = ? AND ja.deleted_at IS NULL
    `, [id]);

    if (applications.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    res.json({
      success: true,
      data: applications[0]
    });

  } catch (error) {
    console.error("Get application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch application."
    });
  }
};

/* =========================================
   PUBLIC WEBSITE - CREATE APPLICATION
========================================= */

const createPublicApplication = async (req, res) => {
  let connection;

  try {
    const {
  full_name,
  email,
  phone,
  location,
  experience,
  preferred_destination,
  preferred_category,
  cover_letter,
  vacancy_id
} = req.body;

    // Validate required fields
    if (
      !full_name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !location?.trim() ||
      !experience?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (!isValidId(vacancy_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job selection."
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload your resume."
      });
    }

    const locationParts = location.split(",");
    const city = locationParts[0].trim();
    const country = locationParts.slice(1).join(",").trim() || null;

    const resumePath = `/uploads/resumes/${req.file.filename}`;

    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Confirm the selected job is published and available
    const [jobs] = await connection.query(
      `SELECT id
       FROM jobs
       WHERE id = ?
         AND status = 'Published'
         AND deleted_at IS NULL
         AND (
           application_deadline IS NULL
           OR application_deadline >= CURDATE()
         )`,
      [vacancy_id]
    );

    if (jobs.length === 0) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "This job is no longer available."
      });
    }

    // Find existing candidate using email
    const [existingCandidates] = await connection.query(
      `SELECT id
       FROM candidates
       WHERE LOWER(email) = ?
         AND deleted_at IS NULL
       LIMIT 1
       FOR UPDATE`,
      [cleanEmail]
    );

    let candidateId;

    if (existingCandidates.length > 0) {
      // Reuse existing candidate profile
      candidateId = existingCandidates[0].id;

      await connection.query(
        `UPDATE candidates
SET full_name = ?,
    phone = ?,
    city = ?,
    country = ?,
    applied_job_id = ?,
    experience = ?,
    preferred_destination = ?,
    preferred_category = ?,
    resume_path = ?
WHERE id = ?`,
        [
  full_name.trim(),
  phone.trim(),
  city,
  country,
  vacancy_id,
  experience.trim(),
  preferred_destination || null,
  preferred_category || null,
  resumePath,
  candidateId
]
      );
    } else {
      // Create a new candidate profile
      const [candidateResult] = await connection.query(
  `INSERT INTO candidates (
    full_name,
    email,
    phone,
    city,
    country,
    applied_job_id,
    experience,
    preferred_destination,
    preferred_category,
    resume_path,
    stage
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
  [
    full_name.trim(),
    cleanEmail,
    phone.trim(),
    city,
    country,
    vacancy_id,
    experience.trim(),
    preferred_destination || null,
    preferred_category || null,
    resumePath
  ]
);

candidateId = candidateResult.insertId;
    }

    // Create application linked to candidate
    const [applicationResult] = await connection.query(
      `INSERT INTO job_applications (
        candidate_id,
        vacancy_id,
        status,
        notes
      ) VALUES (?, ?, 'new', ?)`,
      [
        candidateId,
        vacancy_id,
        cover_letter?.trim() || null
      ]
    );

    await connection.commit();

    return res.status(201).json({
      success: true,
      message: "Your application has been submitted successfully.",
      candidateId,
      applicationId: applicationResult.insertId
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    // Remove uploaded resume if database operation fails
    if (req.file) {
      fs.unlink(
        req.file.path,
        (unlinkError) => {
          if (unlinkError) {
            console.error("Resume cleanup error:", unlinkError.message);
          }
        }
      );
    }

    console.error("Public application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to submit application. Please try again."
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// Create job application
const createApplication = async (req, res) => {
  try {
    const {
      candidate_id,
      vacancy_id = null,
      status = "new",
      notes = null,
      staff_member_id = null
    } = req.body;

    // Validate candidate ID
    if (!isValidId(candidate_id)) {
      return res.status(400).json({
        success: false,
        message: "A valid candidate ID is required."
      });
    }

    // Validate job ID when provided
    if (vacancy_id !== null && !isValidId(vacancy_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID."
      });
    }

    // Validate staff ID when provided
    if (staff_member_id !== null && !isValidId(staff_member_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff member ID."
      });
    }

    // Validate application status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status."
      });
    }

    // Validate notes
    if (!isValidNotes(notes)) {
      return res.status(400).json({
        success: false,
        message: "Notes must be valid text."
      });
    }

    // Check candidate
    const [candidate] = await pool.query(
      `SELECT id
       FROM candidates
       WHERE id = ? AND deleted_at IS NULL`,
      [candidate_id]
    );

    if (candidate.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found."
      });
    }

    // Check job when provided
    if (vacancy_id !== null) {
      const [job] = await pool.query(
        `SELECT id
         FROM jobs
         WHERE id = ? AND deleted_at IS NULL`,
        [vacancy_id]
      );

      if (job.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Job not found."
        });
      }
    }

    // Check staff when provided
    if (staff_member_id !== null) {
      const [staff] = await pool.query(
        `SELECT id
         FROM staff
         WHERE id = ? AND is_active = 1`,
        [staff_member_id]
      );

      if (staff.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Active staff member not found."
        });
      }
    }

    const [result] = await pool.query(
      `INSERT INTO job_applications
       (candidate_id, vacancy_id, status, notes, staff_member_id)
       VALUES (?, ?, ?, ?, ?)`,
      [
        candidate_id,
        vacancy_id,
        status,
        notes,
        staff_member_id
      ]
    );

    res.status(201).json({
      success: true,
      message: "Application created successfully.",
      applicationId: result.insertId
    });

  } catch (error) {
    console.error("Create application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create application."
    });
  }
};

// Update job application
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const { status, notes, staff_member_id } = req.body;

    const updates = {};

    // Validate status when provided
    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status."
        });
      }

      updates.status = status;
    }

    // Validate notes when provided
    if (notes !== undefined) {
      if (!isValidNotes(notes)) {
        return res.status(400).json({
          success: false,
          message: "Notes must be valid text."
        });
      }

      updates.notes = notes;
    }

    // Validate staff assignment when provided
    if (staff_member_id !== undefined) {
      if (staff_member_id !== null && !isValidId(staff_member_id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid staff member ID."
        });
      }

      if (staff_member_id !== null) {
        const [staff] = await pool.query(
          `SELECT id
           FROM staff
           WHERE id = ? AND is_active = 1`,
          [staff_member_id]
        );

        if (staff.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Active staff member not found."
          });
        }
      }

      updates.staff_member_id = staff_member_id;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided."
      });
    }

    // Check application exists
    const [application] = await pool.query(
      `SELECT id
       FROM job_applications
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (application.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    const fields = Object.keys(updates);

    const setClause = fields
      .map(field => `\`${field}\` = ?`)
      .join(", ");

    await pool.query(
      `UPDATE job_applications
       SET ${setClause}
       WHERE id = ? AND deleted_at IS NULL`,
      [...Object.values(updates), id]
    );

    res.json({
      success: true,
      message: "Application updated successfully."
    });

  } catch (error) {
    console.error("Update application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update application."
    });
  }
};

// Soft delete job application
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const [result] = await pool.query(
      `UPDATE job_applications
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    res.json({
      success: true,
      message: "Application deleted successfully."
    });

  } catch (error) {
    console.error("Delete application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete application."
    });
  }
};


module.exports = {
  getAllApplications,
  getApplicationById,
  createApplication,
  createPublicApplication,
  updateApplication,
  deleteApplication
};

