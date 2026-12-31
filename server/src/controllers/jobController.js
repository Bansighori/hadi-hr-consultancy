
const pool = require("../config/database");

// Get all jobs with applicant count
const getAllJobs = async (req, res) => {
  try {
    const [jobs] = await pool.query(`
      SELECT
        j.*,
        (
          SELECT COUNT(*)
          FROM job_applications ja
          WHERE ja.vacancy_id = j.id
            AND ja.deleted_at IS NULL
        ) AS applicant_count
      FROM jobs j
      WHERE j.deleted_at IS NULL
      ORDER BY j.created_at DESC
    `);

    res.json({
      success: true,
      data: jobs
    });
  } catch (error) {
    console.error("Get jobs error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs."
    });
  }
};


// Get one job for admin editing
const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const [jobs] = await pool.query(
      `SELECT * FROM jobs
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (jobs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    res.json({
      success: true,
      data: jobs[0]
    });
  } catch (error) {
    console.error("Get job error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job."
    });
  }
};


/* =========================================
   PUBLIC WEBSITE - PUBLISHED JOBS
========================================= */

// Get published jobs for Careers page
const getPublishedJobs = async (req, res) => {
  try {
    const [jobs] = await pool.query(`
      SELECT
        id,
        job_title,
        company_name,
        country,
        city,
        job_description,
        responsibilities,
        requirements,
        employment_type,
        salary,
        vacancies,
        application_deadline,
        industry,
        experience,
        education,
        image_path,
        created_at
      FROM jobs
      WHERE status = 'Published'
        AND deleted_at IS NULL
        AND (
          application_deadline IS NULL
          OR application_deadline >= CURDATE()
        )
      ORDER BY created_at DESC
    `);

    res.json({
      success: true,
      data: jobs
    });
  } catch (error) {
    console.error("Get published jobs error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch published jobs."
    });
  }
};


// Get one published job for public Job Details page
const getPublishedJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const [jobs] = await pool.query(
      `SELECT
        id,
        job_title,
        company_name,
        country,
        city,
        job_description,
        responsibilities,
        requirements,
        employment_type,
        salary,
        vacancies,
        application_deadline,
        industry,
        experience,
        education,
        image_path,
        created_at
       FROM jobs
       WHERE id = ?
         AND status = 'Published'
         AND deleted_at IS NULL
         AND (
           application_deadline IS NULL
           OR application_deadline >= CURDATE()
         )`,
      [id]
    );

    if (jobs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Published job not found."
      });
    }

    res.json({
      success: true,
      data: jobs[0]
    });
  } catch (error) {
    console.error("Get published job error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job details."
    });
  }
};


// Create job
const createJob = async (req, res) => {
  try {
    const {
      job_title,
      company_name,
      country,
      city,
      job_description,
      responsibilities,
      requirements,
      employment_type,
      salary,
      vacancies,
      application_deadline,
      status,
      industry,
      experience,
      education,
      image_path
    } = req.body;

    if (
      !job_title ||
      typeof job_title !== "string" ||
      !job_title.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Job title is required."
      });
    }

    const allowedStatuses = ["Draft", "Published", "Closed"];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job status."
      });
    }

    const vacancyCount =
      vacancies === undefined || vacancies === ""
        ? 1
        : Number(vacancies);

    if (
      !Number.isInteger(vacancyCount) ||
      vacancyCount < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Vacancies must be a positive whole number."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO jobs (
        job_title,
        company_name,
        country,
        city,
        job_description,
        responsibilities,
        requirements,
        employment_type,
        salary,
        vacancies,
        application_deadline,
        status,
        industry,
        experience,
        education,
        image_path
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        job_title.trim(),
        company_name || null,
        country || null,
        city || null,
        job_description || null,
        responsibilities || null,
        requirements || null,
        employment_type || null,
        salary || null,
        vacancyCount,
        application_deadline || null,
        status || "Draft",
        industry || null,
        experience || null,
        education || null,
        image_path || null
      ]
    );
    // Save activity log after successful job creation
// Save activity log after successful job creation
const adminId = req.admin?.id || req.user?.id || null;

await pool.query(
  `INSERT INTO admin_activity_logs
   (admin_id, action, module, description, ip_address)
   VALUES (?, ?, ?, ?, ?)`,
  [
    adminId,
    "Created",
    "Job Management",
    "A new job vacancy was created",
    req.ip
  ]
);

    res.status(201).json({
      success: true,
      message: "Job created successfully.",
      jobId: result.insertId
    });
  } catch (error) {
    console.error("Create job error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create job."
    });
  }
};


// Update job
const updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "job_title",
      "company_name",
      "country",
      "city",
      "job_description",
      "responsibilities",
      "requirements",
      "employment_type",
      "salary",
      "vacancies",
      "application_deadline",
      "status",
      "industry",
      "experience",
      "education",
      "image_path"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided."
      });
    }

    if (
      updates.job_title !== undefined &&
      (
        typeof updates.job_title !== "string" ||
        !updates.job_title.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Job title must be a valid non-empty string."
      });
    }

    if (
      updates.status !== undefined &&
      !["Draft", "Published", "Closed"].includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid job status."
      });
    }

    if (updates.vacancies !== undefined) {
      const vacancyCount = Number(updates.vacancies);

      if (
        !Number.isInteger(vacancyCount) ||
        vacancyCount < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Vacancies must be a positive whole number."
        });
      }

      updates.vacancies = vacancyCount;
    }

    const [existing] = await pool.query(
      `SELECT id FROM jobs
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    const fields = Object.keys(updates);

    const setClause = fields
      .map(field => `\`${field}\` = ?`)
      .join(", ");

    await pool.query(
      `UPDATE jobs
       SET ${setClause}
       WHERE id = ? AND deleted_at IS NULL`,
      [...Object.values(updates), id]
    );

    res.json({
      success: true,
      message: "Job updated successfully."
    });
  } catch (error) {
    console.error("Update job error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update job."
    });
  }
};


// Soft delete job
const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      `UPDATE jobs
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ? AND deleted_at IS NULL`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    res.json({
      success: true,
      message: "Job deleted successfully."
    });
  } catch (error) {
    console.error("Delete job error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete job."
    });
  }
};


module.exports = {
  getAllJobs,
  getJobById,
  getPublishedJobs,
  getPublishedJobById,
  createJob,
  updateJob,
  deleteJob
};
