import React, {
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";
import {
  Activity,
  BriefcaseBusiness,
  Users,
  FileText,
  MessageSquare,
  RefreshCw,
  TrendingUp,
  ArrowUpRight
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";
import "./Dashboard.css";

const formatDate = (date) => {
  if (!date) return "—";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? "—"
    : parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
};

const Dashboard = () => {
  const { admin } = useContext(AuthContext);
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [period, setPeriod] = useState(6);

  const fetchStats = useCallback(async (months = period) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/dashboard/stats", {
        params: { months }
      });

      if (!response.data?.success) {
        throw new Error("Unable to load dashboard statistics.");
      }

      setStats(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const enquiries = stats?.enquiries || {};
  const jobs = stats?.jobs || {};
  const candidates = stats?.candidates || {};
  const applications = stats?.applications || {};

  const openEnquiries =
    Number(enquiries.pending || 0);

  const cards = [
    {
      title: "Total Enquiries",
      value: enquiries.total,
      description: "Employee and employer enquiries",
      icon: MessageSquare,
      color: "blue",
      path: "/admin/employee-enquiries"
    },
    {
      title: "Open Enquiries",
      value: openEnquiries,
      description: "New and follow-up enquiries",
      icon: Activity,
      color: "amber",
      path: "/admin/employee-enquiries"
    },
    {
      title: "Total Jobs",
      value: jobs.total_jobs,
      description: `${jobs.published_jobs || 0} published`,
      icon: BriefcaseBusiness,
      color: "purple",
      path: "/admin/jobs"
    },
    {
      title: "Total Candidates",
      value: candidates.total_candidates,
      description: `${candidates.new_candidates || 0} new candidates`,
      icon: Users,
      color: "green",
      path: "/admin/candidates"
    },
    {
      title: "Total Applications",
      value: applications.total_applications,
      description: `${applications.shortlisted_applications || 0} shortlisted`,
      icon: FileText,
      color: "rose",
      path: "/admin/applications"
    },
    {
      title: "Hired Candidates",
      value: candidates.hired_candidates,
      description: "Successfully hired",
      icon: TrendingUp,
      color: "teal",
      path: "/admin/candidates"
    }
  ];

  const monthlyData = (stats?.monthlyTrend || []).map((item) => ({
    month: item.month,
    employee: Number(item.employee_enquiries || 0),
    employer: Number(item.employer_enquiries || 0)
  }));

  const recruitmentStages = [
    ["New", candidates.new_candidates],
    ["Shortlisted", candidates.shortlisted_candidates],
    ["Interview", Number(candidates.interview_scheduled || 0) +
      Number(candidates.interview_completed || 0)],
    ["Selected", candidates.selected_candidates],
    ["Hired", candidates.hired_candidates],
    ["Rejected", candidates.rejected_candidates]
  ].map(([label, value]) => ({
    label,
    value: Number(value || 0)
  }));

  const applicationStages = [
    ["New", applications.new_applications],
    ["Under Review", applications.under_review],
    ["Shortlisted", applications.shortlisted_applications],
    ["Interview", applications.interview_scheduled],
    ["Selected", applications.selected_applications],
    ["Rejected", applications.rejected_applications]
  ].map(([label, value]) => ({
    label,
    value: Number(value || 0)
  }));

  const maxPipelineValue = Math.max(
    1,
    ...recruitmentStages.map((item) => item.value),
    ...applicationStages.map((item) => item.value)
  );

  if (loading && !stats) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-loading">
          <span className="dashboard-spinner" />
          <p>Preparing your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">HADI-AL-RUHYA MANAGEMENT CONSULTANCY</span>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {admin?.name || "Administrator"}.
            Here is your business overview.
          </p>
        </div>

        <div className="dashboard-actions">
          <select
            value={period}
            onChange={(event) => {
              const value = Number(event.target.value);
              setPeriod(value);
              fetchStats(value);
            }}
            aria-label="Enquiry trend period"
            disabled={loading}
          >
            <option value={3}>Last 3 months</option>
            <option value={6}>Last 6 months</option>
            <option value={12}>Last 12 months</option>
          </select>

          <button
            className="dashboard-refresh"
            onClick={() => fetchStats()}
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "refresh-spinning" : ""}
            />
            Refresh
          </button>
        </div>
      </header>

      {error && (
        <div className="dashboard-error">
          <span>{error}</span>
          <button onClick={() => fetchStats()}>Try again</button>
        </div>
      )}

      {stats && (
        <>
          <section className="dashboard-stats-grid">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <button
                  type="button"
                  className="dashboard-stat-card"
                  key={card.title}
                  onClick={() => navigate(card.path)}
                >
                  <div className="stat-card-top">
                    <span className={`stat-icon ${card.color}`}>
                      <Icon size={20} />
                    </span>
                    <ArrowUpRight size={17} className="stat-open-icon" />
                  </div>

                  <span className="stat-label">{card.title}</span>
                  <strong className="stat-value">
                    {Number(card.value || 0).toLocaleString("en-IN")}
                  </strong>
                  <span className="stat-description">{card.description}</span>
                </button>
              );
            })}
          </section>

          <section className="dashboard-main-grid">
            <article className="dashboard-panel dashboard-trend-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">ENQUIRY ANALYTICS</span>
                  <h2>Enquiry Overview</h2>
                  <p>Monthly employee and employer enquiries</p>
                </div>
                <span className="panel-icon">
                  <TrendingUp size={19} />
                </span>
              </div>

              {monthlyData.length ? (
                <div className="dashboard-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={monthlyData}
                      margin={{ top: 12, right: 15, left: -18, bottom: 4 }}
                    >
                      <CartesianGrid
                        stroke="#edf0f4"
                        strokeDasharray="4 4"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#7c8798", fontSize: 11 }}
                      />
                      <YAxis
                        allowDecimals={false}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#7c8798", fontSize: 11 }}
                      />
                      <Tooltip
                        contentStyle={{
                          border: "1px solid #e7eaf0",
                          borderRadius: 10,
                          boxShadow: "0 8px 25px rgba(20,35,60,.08)"
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="employee"
                        name="Employee"
                        stroke="#c49a50"
                        strokeWidth={3}
                        dot={{ r: 3, fill: "#c49a50" }}
                        activeDot={{ r: 5 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="employer"
                        name="Employer"
                        stroke="#344f78"
                        strokeWidth={3}
                        dot={{ r: 3, fill: "#344f78" }}
                        activeDot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="dashboard-empty">
                  No enquiry trend data available.
                </div>
              )}
            </article>

            <article className="dashboard-panel pipeline-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">RECRUITMENT</span>
                  <h2>Recruitment Pipeline</h2>
                  <p>Current candidate and application progress</p>
                </div>
                <span className="panel-icon">
                  <Users size={19} />
                </span>
              </div>

              <div className="pipeline-section">
                <div className="pipeline-title">
                  <strong>Candidate stages</strong>
                  <span>{candidates.total_candidates || 0} total</span>
                </div>

                {recruitmentStages.map((item) => (
                  <div className="pipeline-row" key={item.label}>
                    <span>{item.label}</span>
                    <div className="pipeline-track">
                      <div
                        className="pipeline-fill gold-fill"
                        style={{
                          width: `${(item.value / maxPipelineValue) * 100}%`
                        }}
                      />
                    </div>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>

              <div className="pipeline-divider" />

              <div className="pipeline-section">
                <div className="pipeline-title">
                  <strong>Application status</strong>
                  <span>{applications.total_applications || 0} total</span>
                </div>

                {applicationStages.map((item) => (
                  <div className="pipeline-row" key={item.label}>
                    <span>{item.label}</span>
                    <div className="pipeline-track">
                      <div
                        className="pipeline-fill navy-fill"
                        style={{
                          width: `${(item.value / maxPipelineValue) * 100}%`
                        }}
                      />
                    </div>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="dashboard-bottom-grid">
            <article className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">JOB MANAGEMENT</span>
                  <h2>Latest Jobs</h2>
                  <p>Recently added vacancies</p>
                </div>
                <button
                  className="panel-link"
                  onClick={() => navigate("/admin/jobs")}
                >
                  View all <ArrowUpRight size={15} />
                </button>
              </div>

              {stats.latestJobs?.length ? (
                <div className="dashboard-table-wrap">
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Job</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Added</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.latestJobs.slice(0, 5).map((job) => (
                        <tr key={job.id}>
                          <td>
                            <strong>{job.job_title || "Untitled job"}</strong>
                            <small>HAI-AL-RUHYA MANAGEMENTCONSULTANCY</small>
                          </td>
                          <td>
                            {[job.city, job.country].filter(Boolean).join(", ") || "—"}
                          </td>
                          <td>
                            <span className={`dashboard-status status-${String(
                              job.status || ""
                            ).toLowerCase()}`}>
                              {job.status || "—"}
                            </span>
                          </td>
                          <td>{formatDate(job.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="dashboard-empty">No jobs have been added yet.</div>
              )}
            </article>

            <article className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">ADMINISTRATION</span>
                  <h2>Recent Activity</h2>
                  <p>Latest recorded administrative actions</p>
                </div>
                <span className="panel-icon">
                  <Activity size={19} />
                </span>
              </div>

              {stats.recentActivity?.length ? (
                <div className="activity-list">
                  {stats.recentActivity.slice(0, 5).map((item) => (
                    <div className="activity-item" key={item.id}>
                      <span className="activity-dot" />
                      <div>
                        <strong>
                          {item.description || item.action || "Activity recorded"}
                        </strong>
                        <p>
                          {item.admin_name || "Administrator"}
                          {item.module ? ` · ${item.module}` : ""}
                        </p>
                        <small>{formatDate(item.created_at)}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">No recent activity available.</div>
              )}
            </article>
          </section>
        </>
      )}
    </main>
  );
};

export default Dashboard;