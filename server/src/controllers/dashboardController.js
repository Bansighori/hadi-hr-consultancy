
const pool = require("../config/database");

const formatStatistics = (row = {}) =>
  Object.fromEntries(
    Object.entries(row).map(([key, value]) => [
      key,
      Number(value || 0)
    ])
  );

const getDashboardStats = async (req, res) => {
  let connection;

  try {
    connection = await pool.getConnection();

    const requestedMonths = Number(req.query.months || 6);

if (![3, 6, 12].includes(requestedMonths)) {
  return res.status(400).json({
    success: false,
    message: "Months must be 3, 6, or 12."
  });
}

const months = requestedMonths;
const monthsBack = months - 1;

const monthNumbers = Array.from(
  { length: months },
  (_, index) => `SELECT ${index} AS month_offset`
).join(" UNION ALL ");

    const queries = [
      // 1. Job statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_jobs,
          COALESCE(SUM(status = 'Published'), 0) AS published_jobs,
          COALESCE(SUM(status = 'Draft'), 0) AS draft_jobs,
          COALESCE(SUM(status = 'Closed'), 0) AS closed_jobs
        FROM jobs
        WHERE deleted_at IS NULL
      `),

      // 2. Candidate statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_candidates,
          COALESCE(SUM(stage = 'New'), 0) AS new_candidates,
          COALESCE(SUM(stage = 'Shortlisted'), 0) AS shortlisted_candidates,
          COALESCE(SUM(stage = 'Interview scheduled'), 0) AS interview_scheduled,
          COALESCE(SUM(stage = 'Interview completed'), 0) AS interview_completed,
          COALESCE(SUM(stage = 'Selected'), 0) AS selected_candidates,
          COALESCE(SUM(stage = 'Hired'), 0) AS hired_candidates,
          COALESCE(SUM(stage = 'Rejected'), 0) AS rejected_candidates,
          COALESCE(SUM(stage = 'Active'), 0) AS active_candidates,
          COALESCE(SUM(stage = 'Inactive'), 0) AS inactive_candidates
        FROM candidates
        WHERE deleted_at IS NULL
      `),

      // 3. Application statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_applications,
          COALESCE(SUM(status = 'new'), 0) AS new_applications,
          COALESCE(SUM(status = 'under_review'), 0) AS under_review,
          COALESCE(SUM(status = 'shortlisted'), 0) AS shortlisted_applications,
          COALESCE(SUM(status = 'interview_scheduled'), 0) AS interview_scheduled,
          COALESCE(SUM(status = 'selected'), 0) AS selected_applications,
          COALESCE(SUM(status = 'rejected'), 0) AS rejected_applications
        FROM job_applications
        WHERE deleted_at IS NULL
      `),

      // 4. Employee enquiry statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_employee_enquiries,
          COALESCE(SUM(source = 'Website'), 0) AS website_enquiries,
          COALESCE(SUM(source = 'Personal'), 0) AS personal_enquiries,
          COALESCE(SUM(job_status = 'New'), 0) AS new_employee_enquiries,
          COALESCE(SUM(job_status = 'Connected'), 0) AS connected_employee_enquiries,
          COALESCE(SUM(job_status = 'Follow-up'), 0) AS follow_up_employee_enquiries,
          COALESCE(SUM(job_status = 'Converted'), 0) AS converted_employee_enquiries,
          COALESCE(SUM(job_status = 'Rejected'), 0) AS rejected_employee_enquiries,
          COALESCE(SUM(
            follow_up_date IS NOT NULL
            AND follow_up_date <= CURDATE()
            AND job_status NOT IN ('Converted', 'Rejected')
          ), 0) AS due_follow_ups
        FROM employee_enquiries
        WHERE deleted_at IS NULL
      `),

      // 5. Employer enquiry statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_employer_enquiries,
          COALESCE(SUM(source = 'Website'), 0) AS website_enquiries,
          COALESCE(SUM(source = 'Personal'), 0) AS personal_enquiries,
          COALESCE(SUM(job_status = 'New'), 0) AS new_employer_enquiries,
          COALESCE(SUM(job_status = 'Connected'), 0) AS connected_employer_enquiries,
          COALESCE(SUM(job_status = 'Follow-up'), 0) AS follow_up_employer_enquiries,
          COALESCE(SUM(job_status = 'Converted'), 0) AS converted_employer_enquiries,
          COALESCE(SUM(job_status = 'Rejected'), 0) AS rejected_employer_enquiries,
          COALESCE(SUM(
            follow_up_date IS NOT NULL
            AND follow_up_date <= CURDATE()
            AND job_status NOT IN ('Converted', 'Rejected')
          ), 0) AS due_follow_ups
        FROM employer_enquiries
        WHERE deleted_at IS NULL
      `),

      // 6. Staff statistics
      connection.query(`
        SELECT
          COUNT(*) AS total_staff,
          COALESCE(SUM(is_active = 1), 0) AS active_staff,
          COALESCE(SUM(is_active = 0), 0) AS inactive_staff
        FROM staff
      `),

      
// 7. Monthly enquiry trend - selected period
connection.query(`
  SELECT
    DATE_FORMAT(months.month_date, '%b %Y') AS month,
    COALESCE(employee.total, 0) AS employee_enquiries,
    COALESCE(employer.total, 0) AS employer_enquiries
  FROM (
    SELECT
      DATE_FORMAT(
        DATE_SUB(CURDATE(), INTERVAL numbers.month_offset MONTH),
        '%Y-%m-01'
      ) AS month_date
    FROM (
      ${monthNumbers}
    ) numbers
  ) months
  LEFT JOIN (
    SELECT
      DATE_FORMAT(created_at, '%Y-%m-01') AS month_date,
      COUNT(*) AS total
    FROM employee_enquiries
    WHERE deleted_at IS NULL
      AND created_at >= DATE_SUB(
        CURDATE(), INTERVAL ${monthsBack} MONTH
      )
    GROUP BY DATE_FORMAT(created_at, '%Y-%m-01')
  ) employee
    ON employee.month_date = months.month_date
  LEFT JOIN (
    SELECT
      DATE_FORMAT(created_at, '%Y-%m-01') AS month_date,
      COUNT(*) AS total
    FROM employer_enquiries
    WHERE deleted_at IS NULL
      AND created_at >= DATE_SUB(
        CURDATE(), INTERVAL ${monthsBack} MONTH
      )
    GROUP BY DATE_FORMAT(created_at, '%Y-%m-01')
  ) employer
    ON employer.month_date = months.month_date
  ORDER BY months.month_date ASC
`),


      // 8. Enquiry source distribution
      connection.query(`
        SELECT
          source,
          COUNT(*) AS total
        FROM (
          SELECT source
          FROM employee_enquiries
          WHERE deleted_at IS NULL

          UNION ALL

          SELECT source
          FROM employer_enquiries
          WHERE deleted_at IS NULL
        ) enquiries
        GROUP BY source
      `),

      // 9. Staff workload
      connection.query(`
        SELECT
          s.id,
          s.name,
          s.designation,
          (
            SELECT COUNT(*)
            FROM employee_enquiries e
            WHERE e.assigned_staff_id = s.id
              AND e.deleted_at IS NULL
          ) +
          (
            SELECT COUNT(*)
            FROM employer_enquiries e
            WHERE e.assigned_staff_id = s.id
              AND e.deleted_at IS NULL
          ) +
          (
            SELECT COUNT(*)
            FROM candidates c
            WHERE c.assigned_staff_id = s.id
              AND c.deleted_at IS NULL
          ) +
          (
            SELECT COUNT(*)
            FROM job_applications a
            WHERE a.staff_member_id = s.id
              AND a.deleted_at IS NULL
          ) AS assigned_tasks
        FROM staff s
        WHERE s.is_active = 1
        ORDER BY assigned_tasks DESC, s.name ASC
      `),

      // 10. Latest active jobs
      connection.query(`
        SELECT
          id,
          job_title,
          company_name,
          country,
          city,
          status,
          created_at
        FROM jobs
        WHERE deleted_at IS NULL
        ORDER BY created_at DESC
        LIMIT 5
      `),

      // 11. Recent admin activity
connection.query(`
  SELECT
    logs.id,
    logs.action,
    logs.module,
    logs.description,
    logs.created_at,
    COALESCE(admins.name, 'Administrator') AS admin_name
  FROM admin_activity_logs AS logs
  LEFT JOIN admin_users AS admins
    ON admins.id = logs.admin_id
  ORDER BY logs.created_at DESC, logs.id DESC
  LIMIT 8
`)
    ];

    const results = await Promise.all(queries);

    const [
      jobs,
      candidates,
      applications,
      employeeEnquiries,
      employerEnquiries,
      staff,
      monthlyTrend,
      enquirySources,
      staffWorkload,
      latestJobs,
      recentActivity
    ] = results;

    const employee = formatStatistics(employeeEnquiries[0][0]);
    const employer = formatStatistics(employerEnquiries[0][0]);

    const totalEnquiries =
      employee.total_employee_enquiries +
      employer.total_employer_enquiries;

    const websiteEnquiries =
      employee.website_enquiries +
      employer.website_enquiries;

    const personalEnquiries =
      employee.personal_enquiries +
      employer.personal_enquiries;

    const connectedEnquiries =
      employee.connected_employee_enquiries +
      employer.connected_employer_enquiries;

    const pendingEnquiries =
      employee.new_employee_enquiries +
      employer.new_employer_enquiries +
      employee.follow_up_employee_enquiries +
      employer.follow_up_employer_enquiries;

    const convertedEnquiries =
      employee.converted_employee_enquiries +
      employer.converted_employer_enquiries;

    const rejectedEnquiries =
      employee.rejected_employee_enquiries +
      employer.rejected_employer_enquiries;

    const dueFollowUps =
      employee.due_follow_ups +
      employer.due_follow_ups;

    res.json({
      success: true,
      data: {
        jobs: formatStatistics(jobs[0][0]),
        candidates: formatStatistics(candidates[0][0]),
        applications: formatStatistics(applications[0][0]),

        employeeEnquiries: employee,
        employerEnquiries: employer,

        staff: formatStatistics(staff[0][0]),

        enquiries: {
          total: totalEnquiries,
          website: websiteEnquiries,
          personal: personalEnquiries,
          connected: connectedEnquiries,
          pending: pendingEnquiries,
          followUpsDue: dueFollowUps,
          converted: convertedEnquiries,
          rejected: rejectedEnquiries
        },

        monthlyTrend: monthlyTrend[0],
        enquirySources: enquirySources[0],
        staffWorkload: staffWorkload[0],
        latestJobs: latestJobs[0],
        recentActivity: recentActivity[0]
      }
    });

  } catch (error) {
    console.error("Dashboard statistics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard statistics."
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};

module.exports = { getDashboardStats };


//What this API calculates:
//- Jobs: total, published, draft and closed.
//- Candidates: total, new, hired and rejected.
//- Applications: total, new, shortlisted, selected and rejected.
//- Employee enquiries: total, new, connected and converted.
//- Employer enquiries: total, new, connected and converted.
//- Staff: total, active and inactive.