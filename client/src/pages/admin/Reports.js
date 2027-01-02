
import React, { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import "./Reports.css";

const APPLICATION_STATUSES = [
  { label: "New", value: "new" },
  { label: "Under Review", value: "under_review" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Interview Scheduled", value: "interview_scheduled" },
  { label: "Interview", value: "interview" },
  { label: "Selected", value: "selected" },
  { label: "Rejected", value: "rejected" },
  { label: "Completed", value: "completed" },
  { label: "Closed", value: "closed" }
];

const CANDIDATE_STAGES = [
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

const EMPTY_SUMMARY = {
  jobs: [],
  candidates: [],
  employeeEnquiries: [],
  employerEnquiries: [],
  applications: [],
  staff: []
};

const TABS = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "enquiries", label: "Enquiries", icon: "✉" },
  { id: "recruitment", label: "Recruitment", icon: "♙" },
  { id: "staff", label: "Staff Performance", icon: "♧" }
];

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const countByField = (items, field, value) => {
  return items.filter(
    (item) =>
      String(item[field] || "").toLowerCase() ===
      String(value).toLowerCase()
  ).length;
};

const Reports = () => {
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [activeTab, setActiveTab] = useState("overview");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [appliedDates, setAppliedDates] = useState({
    start_date: "",
    end_date: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all report records using the existing backend endpoints.
  const loadReports = useCallback(async (dates = {}) => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (dates.start_date) {
        params.start_date = dates.start_date;
      }

      if (dates.end_date) {
        params.end_date = dates.end_date;
      }

      const [
        jobsResponse,
        candidatesResponse,
        employeeResponse,
        employerResponse,
        applicationsResponse,
        staffResponse
      ] = await Promise.all([
        api.get("/reports/jobs", { params }),
        api.get("/reports/candidates", { params }),
        api.get("/reports/employee-enquiries", { params }),
        api.get("/reports/employer-enquiries", { params }),
        api.get("/reports/applications", { params }),
        api.get("/reports/staff", { params })
      ]);

      setSummary({
        jobs: jobsResponse.data?.data || [],
        candidates: candidatesResponse.data?.data || [],
        employeeEnquiries: employeeResponse.data?.data || [],
        employerEnquiries: employerResponse.data?.data || [],
        applications: applicationsResponse.data?.data || [],
        staff: staffResponse.data?.data || []
      });
    } catch (err) {
      console.error("Reports loading error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load reports. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  // Combined enquiry records. Keep the original record data,
  // and add only a display label identifying its source module.
  const allEnquiries = useMemo(
    () => [
      ...summary.employeeEnquiries.map((item) => ({
        ...item,
        reportType: "Employee"
      })),
      ...summary.employerEnquiries.map((item) => ({
        ...item,
        reportType: "Employer"
      }))
    ].sort(
      (a, b) =>
        new Date(b.created_at || 0) -
        new Date(a.created_at || 0)
    ),
    [summary.employeeEnquiries, summary.employerEnquiries]
  );

  const totalEnquiries = allEnquiries.length;

  // Enquiries by service.
  const serviceReport = useMemo(() => {
    const counts = {};

    allEnquiries.forEach((item) => {
      const service =
        item.service ||
        item.industry ||
        item.recruitment_requirements ||
        "Not specified";

      counts[service] = (counts[service] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([service, total]) => ({ service, total }))
      .sort((a, b) => b.total - a.total);
  }, [allEnquiries]);

  // Application status breakdown. This remains in Overview.
  const applicationStatusCounts = APPLICATION_STATUSES.map((item) => ({
    label: item.label,
    count: countByField(
      summary.applications,
      "status",
      item.value
    )
  }));

  // Candidate stage breakdown. This remains in Recruitment.
  const candidateStageCounts = CANDIDATE_STAGES.map((stage) => ({
    label: stage,
    count: countByField(summary.candidates, "stage", stage)
  }));

  const hiredCandidates = countByField(
    summary.candidates,
    "stage",
    "Hired"
  );

  const publishedJobs = countByField(
    summary.jobs,
    "status",
    "Published"
  );

  const activeStaffCount = summary.staff.filter(
    (item) => Number(item.is_active) === 1
  ).length;

  const inactiveStaffCount =
    summary.staff.length - activeStaffCount;

  // Apply date filter to every report.
  const handleApplyFilter = () => {
    if (startDate && endDate && startDate > endDate) {
      setError("Start date cannot be after end date.");
      return;
    }

    const dates = {
      start_date: startDate,
      end_date: endDate
    };

    setAppliedDates(dates);
    loadReports(dates);
  };

  // Reset every report using unfiltered requests.
  const handleReset = () => {
    setStartDate("");
    setEndDate("");

    const dates = {
      start_date: "",
      end_date: ""
    };

    setAppliedDates(dates);
    loadReports(dates);
  };

  const handleRefresh = () => {
    loadReports(appliedDates);
  };

  const renderSummaryCard = (label, value, icon, color) => (
    <article className="rpt-stat-card" key={label}>
      <div className={`rpt-stat-icon ${color}`}>
        {icon}
      </div>

      <div className="rpt-stat-info">
        <span>{label}</span>
        <strong>{Number(value || 0).toLocaleString("en-IN")}</strong>
      </div>
    </article>
  );

  const renderProgressList = (items, total) => (
    <div className="rpt-progress-list">
      {items.map((item) => {
        const percentage = total
          ? (item.count / total) * 100
          : 0;

        return (
          <div className="rpt-progress-row" key={item.label}>
            <span className="rpt-progress-label">
              {item.label}
            </span>

            <div className="rpt-progress-track">
              <div
                className="rpt-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <strong>{item.count}</strong>
          </div>
        );
      })}
    </div>
  );

  const renderEmpty = (message) => (
    <div className="rpt-empty">
      <span className="rpt-empty-icon">▤</span>
      <strong>No records found</strong>
      <p>{message}</p>
    </div>
  );

  return (
    <main className="reports-page">
      {/* PAGE HEADER */}
      <header className="rpt-heading">
        <div>
          <span className="rpt-eyebrow">
            HADI-AL-RUHYA MANAGEMENT CONSULTANCY
          </span>

          <h1>Reports &amp; Analytics</h1>

          <p>
            Review business activity and recruitment performance.
          </p>
        </div>

        <button
          type="button"
          className="rpt-refresh-btn"
          onClick={handleRefresh}
          disabled={loading}
        >
          <span className={loading ? "rpt-refreshing" : ""}>
            ↻
          </span>
          Refresh
        </button>
      </header>

      {/* DATE FILTER */}
      <section className="rpt-filter-panel">
        <div className="rpt-filter-intro">
          <strong>Report Period</strong>
          <span>Filter records by creation date</span>
        </div>

        <div className="rpt-filter-controls">
          <label>
            <span>From</span>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>

          <label>
            <span>To</span>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>

          <button
            type="button"
            className="rpt-primary-btn"
            onClick={handleApplyFilter}
            disabled={loading}
          >
            Apply Filter
          </button>

          <button
            type="button"
            className="rpt-secondary-btn"
            onClick={handleReset}
            disabled={loading}
          >
            Reset
          </button>
        </div>
      </section>

      {error && (
        <div className="rpt-error">
          <span>!</span>
          {error}
        </div>
      )}

      {/* REPORT TABS */}
      <nav className="rpt-tabs" aria-label="Report sections">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {loading ? (
        <div className="rpt-loading">
          <span className="rpt-spinner" />
          <p>Loading reports...</p>
        </div>
      ) : (
        <div className="rpt-content">
          {/* ======================================
              OVERVIEW
          ====================================== */}
          {activeTab === "overview" && (
            <>
              <div className="rpt-stats-grid">
                {renderSummaryCard(
                  "Total Enquiries",
                  totalEnquiries,
                  "✉",
                  "blue"
                )}

                {renderSummaryCard(
                  "Total Jobs",
                  summary.jobs.length,
                  "▣",
                  "gold"
                )}

                {renderSummaryCard(
                  "Total Candidates",
                  summary.candidates.length,
                  "♙",
                  "purple"
                )}

                {renderSummaryCard(
                  "Total Applications",
                  summary.applications.length,
                  "▤",
                  "green"
                )}

                {renderSummaryCard(
                  "Hired Candidates",
                  hiredCandidates,
                  "✓",
                  "teal"
                )}
              </div>

              {/* Application status stays in Overview.
                  Enquiry status is intentionally not displayed. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Application Status</h2>
                    <p>
                      Current recruitment application distribution
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {summary.applications.length} total
                  </span>
                </div>

                {summary.applications.length === 0
                  ? renderEmpty(
                      "Application status information will appear here."
                    )
                  : renderProgressList(
                      applicationStatusCounts,
                      summary.applications.length
                    )}
              </section>

              {/* BUSINESS SNAPSHOT - RESTORED */}
              <section className="rpt-panel rpt-business-snapshot">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Business Snapshot</h2>
                    <p>
                      A quick summary of your business records
                    </p>
                  </div>

                  <span className="rpt-snapshot-icon">▦</span>
                </div>

                <div className="rpt-snapshot-grid">
                  <div className="rpt-snapshot-item">
                    <span className="rpt-snapshot-label">
                      Employee Enquiries
                    </span>
                    <strong>
                      {summary.employeeEnquiries.length}
                    </strong>
                  </div>

                  <div className="rpt-snapshot-item">
                    <span className="rpt-snapshot-label">
                      Employer Enquiries
                    </span>
                    <strong>
                      {summary.employerEnquiries.length}
                    </strong>
                  </div>

                  <div className="rpt-snapshot-item">
                    <span className="rpt-snapshot-label">
                      Published Jobs
                    </span>
                    <strong>{publishedJobs}</strong>
                  </div>

                  <div className="rpt-snapshot-item">
                    <span className="rpt-snapshot-label">
                      Active Staff
                    </span>
                    <strong>{activeStaffCount}</strong>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ======================================
              ENQUIRIES
          ====================================== */}
          {activeTab === "enquiries" && (
            <>
              <div className="rpt-stats-grid rpt-three-cards">
                {renderSummaryCard(
                  "Total Enquiries",
                  totalEnquiries,
                  "✉",
                  "blue"
                )}

                {renderSummaryCard(
                  "Employee Enquiries",
                  summary.employeeEnquiries.length,
                  "♙",
                  "purple"
                )}

                {renderSummaryCard(
                  "Employer Enquiries",
                  summary.employerEnquiries.length,
                  "▣",
                  "gold"
                )}
              </div>

              {/* Keep service breakdown only */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Enquiries by Service</h2>
                    <p>
                      Services requested by employees and employers
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {totalEnquiries} total
                  </span>
                </div>

                {serviceReport.length === 0 ? (
                  renderEmpty("No enquiry service records found.")
                ) : (
                  <div className="rpt-table-wrap">
                    <table className="rpt-table">
                      <thead>
                        <tr>
                          <th>Service</th>
                          <th className="rpt-number-cell">
                            Total Enquiries
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {serviceReport.map((item) => (
                          <tr key={item.service}>
                            <td className="rpt-main-cell">
                              {item.service}
                            </td>

                            <td className="rpt-number-cell">
                              <span className="rpt-count-pill">
                                {item.total}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Keep ALL enquiry rows.
                  Only status and assigned staff columns are removed. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Enquiry Records</h2>
                    <p>
                      Complete employee and employer enquiry records
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {totalEnquiries} records
                  </span>
                </div>

                {allEnquiries.length === 0 ? (
                  renderEmpty("No enquiry records found.")
                ) : (
                  <div className="rpt-table-wrap">
                    <table className="rpt-table">
                      <thead>
                        <tr>
                          <th>Enquiry Name</th>
                          <th>Type</th>
                          <th>Service</th>
                          <th>Date</th>
                        </tr>
                      </thead>

                      <tbody>
                        {allEnquiries.map((item, index) => (
                          <tr
                            key={`${item.reportType}-${item.id || index}`}
                          >
                            <td className="rpt-main-cell">
                              {item.full_name ||
                                item.contact_person ||
                                item.company_name ||
                                item.name ||
                                "—"}
                            </td>

                            <td>
                              <span
                                className={`rpt-type-pill ${
                                  item.reportType === "Employee"
                                    ? "employee"
                                    : "employer"
                                }`}
                              >
                                {item.reportType}
                              </span>
                            </td>

                            <td>
                              {item.service ||
                                item.industry ||
                                item.recruitment_requirements ||
                                "—"}
                            </td>

                            <td>{formatDate(item.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {/* ======================================
              RECRUITMENT
          ====================================== */}
          {activeTab === "recruitment" && (
            <>
              <div className="rpt-stats-grid rpt-two-cards">
                {renderSummaryCard(
                  "Total Candidates",
                  summary.candidates.length,
                  "♙",
                  "purple"
                )}

                {renderSummaryCard(
                  "Total Applications",
                  summary.applications.length,
                  "▤",
                  "green"
                )}
              </div>

              {/* Candidate stage breakdown remains.
                  Candidate country report is removed entirely. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Candidate Recruitment Stages</h2>
                    <p>
                      Distribution of candidates across recruitment stages
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {summary.candidates.length} candidates
                  </span>
                </div>

                {summary.candidates.length === 0
                  ? renderEmpty(
                      "Candidate stage information will appear here."
                    )
                  : renderProgressList(
                      candidateStageCounts,
                      summary.candidates.length
                    )}
              </section>

              {/* Keep ALL candidate rows.
                  Country, stage and assigned staff columns removed. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Candidate Records</h2>
                    <p>Registered candidate information</p>
                  </div>

                  <span className="rpt-panel-total">
                    {summary.candidates.length} records
                  </span>
                </div>

                {summary.candidates.length === 0 ? (
                  renderEmpty("No candidate records found.")
                ) : (
                  <div className="rpt-table-wrap">
                    <table className="rpt-table">
                      <thead>
                        <tr>
                          <th>Candidate Name</th>
                          <th>Email</th>
                          <th>Registration Date</th>
                        </tr>
                      </thead>

                      <tbody>
                        {summary.candidates.map((item, index) => (
                          <tr key={item.id || index}>
                            <td className="rpt-main-cell">
                              {item.full_name || "—"}
                            </td>

                            <td>{item.email || "—"}</td>

                            <td>{formatDate(item.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Keep ALL application rows.
                  Status and assigned staff columns removed. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Application Records</h2>
                    <p>
                      Applications submitted for available jobs
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {summary.applications.length} records
                  </span>
                </div>

                {summary.applications.length === 0 ? (
                  renderEmpty("No application records found.")
                ) : (
                  <div className="rpt-table-wrap">
                    <table className="rpt-table">
                      <thead>
                        <tr>
                          <th>Candidate</th>
                          <th>Job Title</th>
                          <th>Application Date</th>
                        </tr>
                      </thead>

                      <tbody>
                        {summary.applications.map((item, index) => (
                          <tr key={item.id || index}>
                            <td className="rpt-main-cell">
                              {item.candidate_name || "—"}
                            </td>

                            <td>{item.job_title || "—"}</td>

                            <td>{formatDate(item.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {/* ======================================
              STAFF PERFORMANCE
          ====================================== */}
          {activeTab === "staff" && (
            <>
              <div className="rpt-stats-grid rpt-three-cards">
                {renderSummaryCard(
                  "Total Staff",
                  summary.staff.length,
                  "♧",
                  "blue"
                )}

                {renderSummaryCard(
                  "Active Staff",
                  activeStaffCount,
                  "✓",
                  "green"
                )}

                {renderSummaryCard(
                  "Inactive Staff",
                  inactiveStaffCount,
                  "−",
                  "gold"
                )}
              </div>

              {/* Keep ALL staff rows.
                  Assignment/candidate/application columns removed. */}
              <section className="rpt-panel">
                <div className="rpt-panel-heading">
                  <div>
                    <h2>Staff Details</h2>
                    <p>
                      Staff member information and account status
                    </p>
                  </div>

                  <span className="rpt-panel-total">
                    {summary.staff.length} staff members
                  </span>
                </div>

                {summary.staff.length === 0 ? (
                  renderEmpty("No staff records found.")
                ) : (
                  <div className="rpt-table-wrap">
                    <table className="rpt-table">
                      <thead>
                        <tr>
                          <th>Staff Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Designation</th>
                          <th>Account Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {summary.staff.map((item, index) => {
                          const isActive = Number(item.is_active) === 1;

                          return (
                            <tr key={item.id || index}>
                              <td className="rpt-main-cell">
                                {item.name || "—"}
                              </td>

                              <td>{item.email || "—"}</td>

                              <td>{item.phone || "—"}</td>

                              <td>{item.designation || "—"}</td>

                              <td>
                                <span
                                  className={`rpt-status-pill ${
                                    isActive ? "active" : "inactive"
                                  }`}
                                >
                                  <span />
                                  {isActive ? "Active" : "Inactive"}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}
    </main>
  );
};

export default Reports;
