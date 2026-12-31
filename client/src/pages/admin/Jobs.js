
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./Jobs.css";

const Jobs = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const serverBase = (
    process.env.REACT_APP_API_URL || "http://localhost:5000/api"
  ).replace(/\/api\/?$/, "");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs");

      if (response.data.success) {
        setJobs(response.data.data || []);
      } else {
        setError("Unable to load jobs.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const countries = useMemo(() => {
    return [...new Set(
      jobs.map(job => job.country).filter(Boolean)
    )].sort();
  }, [jobs]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = (job.job_title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = !statusFilter ||
      job.status === statusFilter;

    const matchesCountry = !countryFilter ||
      job.country === countryFilter;

    return matchesSearch && matchesStatus && matchesCountry;
  });

  const updateStatus = async (job, newStatus) => {
    const confirmed = window.confirm(
      `Are you sure you want to change "${job.job_title}" to ${newStatus}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(job.id);
      setError("");
      setSuccess("");

      await api.put(`/jobs/${job.id}`, {
        status: newStatus
      });

      setSuccess(`Job ${newStatus.toLowerCase()} successfully.`);
      await fetchJobs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update job status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteJob = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${job.job_title}"?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(job.id);
      setError("");
      setSuccess("");

      await api.delete(`/jobs/${job.id}`);

      setSuccess("Job deleted successfully.");
      await fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete job.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusClass = (status) => {
    return (status || "Draft").toLowerCase();
  };

  return (
    <div className="jobs-page">
      <div className="jobs-heading">
        <div>
          <h2>Job Management</h2>
          <p>Manage your job vacancies and applications.</p>
        </div>

        <button
          className="jobs-add-btn"
          onClick={() => navigate("/admin/jobs/add")}
        >
          + Add a job
        </button>
      </div>

      {success && (
        <div className="jobs-alert jobs-success">
          {success}
        </div>
      )}

      {error && (
        <div className="jobs-alert jobs-error">
          {error}
        </div>
      )}

      <div className="jobs-filter-panel">
        <input
          type="text"
          placeholder="Search job title"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={countryFilter}
          onChange={e => setCountryFilter(e.target.value)}
        >
          <option value="">All countries</option>
          {countries.map(country => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <button
          className="jobs-filter-btn"
          onClick={() => {
            // Filters are applied automatically.
          }}
        >
          Filter
        </button>

        <button
          className="jobs-reset-btn"
          onClick={() => {
            setSearch("");
            setStatusFilter("");
            setCountryFilter("");
          }}
        >
          Reset
        </button>
      </div>

      <div className="jobs-table-card">
        {loading ? (
          <div className="jobs-message">Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="jobs-message">
            No jobs found.
          </div>
        ) : (
          <div className="jobs-table-wrapper">
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>Job title</th>
                  <th>Country</th>
                  <th>Applicants</th>
                  <th>Job status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map(job => (
                  <tr key={job.id}>
                    <td>
                      <div className="jobs-title-cell">
                        {job.image_path ? (
                          <img
                            src={
                              job.image_path.startsWith("http")
                                ? job.image_path
                                : `${serverBase}${job.image_path}`
                            }
                            alt={job.job_title}
                            className="jobs-image"
                          />
                        ) : (
                          <div className="jobs-image-placeholder">
                            JOB
                          </div>
                        )}

                        <div>
                          <strong>{job.job_title}</strong>
                          <span>{job.city || job.company_name || "—"}</span>
                        </div>
                      </div>
                    </td>

                    <td>{job.country || "—"}</td>

                    <td>
                      <span className="jobs-applicant-count">
                        {job.applicant_count ?? 0}
                      </span>
                    </td>

                    <td>
                      <span className={`jobs-status ${getStatusClass(job.status)}`}>
                        {job.status || "Draft"}
                      </span>
                    </td>

                    <td>
                      <div className="jobs-actions">
                        <button
                          className="jobs-action-edit"
                          onClick={() =>
                            navigate(`/admin/jobs/edit/${job.id}`)
                          }
                        >
                          Edit
                        </button>

                        {job.status === "Published" && (
                          <>
                            <button
                              className="jobs-action-link"
                              disabled={updatingId === job.id}
                              onClick={() => updateStatus(job, "Draft")}
                            >
                              Unpublish
                            </button>

                            <button
                              className="jobs-action-link"
                              disabled={updatingId === job.id}
                              onClick={() => updateStatus(job, "Closed")}
                            >
                              Mark as closed
                            </button>
                          </>
                        )}

                        {job.status === "Draft" && (
                          <button
                            className="jobs-action-link"
                            disabled={updatingId === job.id}
                            onClick={() => updateStatus(job, "Published")}
                          >
                            Publish
                          </button>
                        )}

                        {job.status === "Closed" && (
                          <button
                            className="jobs-action-link"
                            disabled={updatingId === job.id}
                            onClick={() => updateStatus(job, "Published")}
                          >
                            Publish again
                          </button>
                        )}

                        <button
                          className="jobs-action-delete"
                          disabled={updatingId === job.id}
                          onClick={() => deleteJob(job)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="jobs-results-count">
        Showing {filteredJobs.length} of {jobs.length} jobs
      </div>
    </div>
  );
};

export default Jobs;
