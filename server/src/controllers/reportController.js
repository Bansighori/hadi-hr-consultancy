
const pool = require("../config/database");

// Validate YYYY-MM-DD and actual calendar date
const isValidDate = (date) => {
  if (typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
};

// Validate optional date filters
const getDateFilters = (req, res) => {
  const { start_date, end_date } = req.query;

  if (
    (start_date && !isValidDate(start_date)) ||
    (end_date && !isValidDate(end_date))
  ) {
    res.status(400).json({
      success: false,
      message: "Please provide valid dates in YYYY-MM-DD format."
    });

    return null;
  }

  if (start_date && end_date && start_date > end_date) {
    res.status(400).json({
      success: false,
      message: "Start date cannot be after end date."
    });

    return null;
  }

  return { start_date, end_date };
};

// Add date filters to SQL query
const addDateConditions = (sql, params, column, dates) => {
  if (dates.start_date) {
    sql += ` AND ${column} >= ?`;
    params.push(`${dates.start_date} 00:00:00`);
  }

  if (dates.end_date) {
    sql += ` AND ${column} < DATE_ADD(?, INTERVAL 1 DAY)`;
    params.push(`${dates.end_date} 00:00:00`);
  }

  return sql;
};

// Get job report
const getJobReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        id,
        job_title,
        company_name,
        country,
        city,
        status,
        vacancies,
        created_at
      FROM jobs
      WHERE deleted_at IS NULL
    `;

    const params = [];

    sql = addDateConditions(sql, params, "created_at", dates);

    sql += " ORDER BY created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json({
      success: true,
      total: rows.length,
      data: rows
    });

  } catch (error) {
    console.error("Job report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate job report."
    });
  }
};

// Get candidate report
const getCandidateReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        c.id,
        c.full_name,
        c.email,
        c.phone,
        c.country,
        c.city,
        c.stage,
        j.job_title,
        s.name AS assigned_staff_name,
        c.created_at
      FROM candidates c
      LEFT JOIN jobs j
        ON c.applied_job_id = j.id
        AND j.deleted_at IS NULL
      LEFT JOIN staff s
        ON c.assigned_staff_id = s.id
      WHERE c.deleted_at IS NULL
    `;

    const params = [];

    sql = addDateConditions(sql, params, "c.created_at", dates);

    sql += " ORDER BY c.created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json({
      success: true,
      total: rows.length,
      data: rows
    });

  } catch (error) {
    console.error("Candidate report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate candidate report."
    });
  }
};

// Get job application report
const getApplicationReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        ja.id,
        ja.candidate_id,
        c.full_name AS candidate_name,
        ja.vacancy_id,
        j.job_title,
        ja.status,
        ja.staff_member_id,
        s.name AS assigned_staff_name,
        ja.created_at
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
    `;

    const params = [];

    sql = addDateConditions(sql, params, "ja.created_at", dates);

    sql += " ORDER BY ja.created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json({
      success: true,
      total: rows.length,
      data: rows
    });

  } catch (error) {
    console.error("Application report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate application report."
    });
  }
};

// Get employee enquiry report
const getEmployeeEnquiryReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        e.*,
        s.name AS assigned_staff_name
      FROM employee_enquiries e
      LEFT JOIN staff s
        ON e.assigned_staff_id = s.id
      WHERE e.deleted_at IS NULL
    `;

    const params = [];

    sql = addDateConditions(sql, params, "e.created_at", dates);

    sql += " ORDER BY e.created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json({
      success: true,
      total: rows.length,
      data: rows
    });

  } catch (error) {
    console.error("Employee enquiry report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate employee enquiry report."
    });
  }
};

// Get employer enquiry report
const getEmployerEnquiryReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        e.*,
        s.name AS assigned_staff_name
      FROM employer_enquiries e
      LEFT JOIN staff s
        ON e.assigned_staff_id = s.id
      WHERE e.deleted_at IS NULL
    `;

    const params = [];

    sql = addDateConditions(sql, params, "e.created_at", dates);

    sql += " ORDER BY e.created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json({
      success: true,
      total: rows.length,
      data: rows
    });

  } catch (error) {
    console.error("Employer enquiry report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate employer enquiry report."
    });
  }
};

// Get staff report
const getStaffReport = async (req, res) => {
  try {
    const dates = getDateFilters(req, res);
    if (!dates) return;

    let sql = `
      SELECT
        s.id,
        s.name,
        s.email,
        s.phone,
        s.designation,
        s.is_active,

        COUNT(DISTINCT c.id) AS assigned_candidates,

        COUNT(DISTINCT e.id) AS assigned_employee_enquiries,

        COUNT(DISTINCT ee.id) AS assigned_employer_enquiries,

        COUNT(DISTINCT a.id) AS assigned_applications

      FROM staff s

      LEFT JOIN candidates c
        ON c.assigned_staff_id = s.id
        AND c.deleted_at IS NULL

      LEFT JOIN employee_enquiries e
        ON e.assigned_staff_id = s.id
        AND e.deleted_at IS NULL

      LEFT JOIN employer_enquiries ee
        ON ee.assigned_staff_id = s.id
        AND ee.deleted_at IS NULL

      LEFT JOIN job_applications a
        ON a.staff_member_id = s.id
        AND a.deleted_at IS NULL
    `;

    const params = [];

    if (dates.start_date || dates.end_date) {
      sql += " WHERE 1 = 1";

      if (dates.start_date) {
        sql += " AND s.created_at >= ?";
        params.push(`${dates.start_date} 00:00:00`);
      }

      if (dates.end_date) {
        sql += " AND s.created_at < DATE_ADD(?, INTERVAL 1 DAY)";
        params.push(`${dates.end_date} 00:00:00`);
      }
    }

    sql += `
      GROUP BY s.id
      ORDER BY s.name ASC
    `;

    const [rows] = await pool.query(sql, params);

    const formattedRows = rows.map(row => ({
      ...row,
      id: Number(row.id),
      is_active: Number(row.is_active),
      assigned_candidates: Number(row.assigned_candidates),
      assigned_employee_enquiries: Number(row.assigned_employee_enquiries),
      assigned_employer_enquiries: Number(row.assigned_employer_enquiries),
      assigned_applications: Number(row.assigned_applications)
    }));

    res.json({
      success: true,
      total: formattedRows.length,
      data: formattedRows
    });

  } catch (error) {
    console.error("Staff report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate staff report."
    });
  }
};

module.exports = {
  getJobReport,
  getCandidateReport,
  getApplicationReport,
  getEmployeeEnquiryReport,
  getEmployerEnquiryReport,
  getStaffReport
};


//What this controller supports:
//- Job report
//- Candidate report
// Application report
//- Employee enquiry report
//- Employer enquiry report
//- Staff report
//- Optional date filtering for the first five reports