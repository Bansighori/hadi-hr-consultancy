
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  X,
  FileText,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  User
} from "lucide-react";

import api from "../../services/api";
import "./Applications.css";

const statuses = [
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

const formatStatus = (status) =>
  (status || "new")
    .replaceAll("_", " ")
    .replace(/\b\w/g, letter => letter.toUpperCase());

const Applications = () => {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/job-applications");

      if (response.data.success) {
        setApplications(response.data.data || []);
      } else {
        setError("Unable to load applications.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const jobs = useMemo(() => {
    return [
      ...new Map(
        applications
          .filter(item => item.vacancy_id)
          .map(item => [
            item.vacancy_id,
            {
              id: item.vacancy_id,
              title: item.job_title || `Job #${item.vacancy_id}`
            }
          ])
      ).values()
    ];
  }, [applications]);

  const filteredApplications = applications.filter(item => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (item.candidate_name || "").toLowerCase().includes(searchText) ||
      (item.job_title || "").toLowerCase().includes(searchText) ||
      String(item.candidate_id || "").includes(searchText) ||
      String(item.id || "").includes(searchText);

    const matchesStatus = !status || item.status === status;
    const matchesJob = !job || String(item.vacancy_id) === job;

    return matchesSearch && matchesStatus && matchesJob;
  });

  const updateStatus = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);
      setError("");
      setSuccess("");

      await api.put(`/job-applications/${applicationId}`, {
        status: newStatus
      });

      setApplications(prev =>
        prev.map(item =>
          item.id === applicationId
            ? { ...item, status: newStatus }
            : item
        )
      );

      if (selectedApplication?.id === applicationId) {
        setSelectedApplication(prev => ({
          ...prev,
          status: newStatus
        }));
      }

      setSuccess("Application status updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update application."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteApplication = async (application) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setUpdatingId(application.id);
      setError("");
      setSuccess("");

      await api.delete(`/job-applications/${application.id}`);

      setApplications(prev =>
        prev.filter(item => item.id !== application.id)
      );

      setSelectedApplication(null);
      setSuccess("Application deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete application."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const viewDetails = async (applicationId) => {
    try {
      setDetailsLoading(true);
      setError("");

      const response = await api.get(
        `/job-applications/${applicationId}`
      );

      setSelectedApplication(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load application details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const getResumeUrl = (resumePath) => {
    if (!resumePath) return "";

    const baseUrl = (
      process.env.REACT_APP_API_URL || "http://localhost:5000/api"
    ).replace(/\/api\/?$/, "");

    return `${baseUrl}${resumePath.startsWith("/") ? "" : "/"}${resumePath}`;
  };

  return (
    <div className="applications-page">

      <div className="applications-heading">
        <div>
          <h2>Applications Management</h2>
          <p>
            Manage job applications, review candidate progress
            and update application statuses.
          </p>
        </div>

        <button
          className="application-add-btn"
          onClick={() => navigate("/admin/applications/add")}
        >
          + Add Application
        </button>
      </div>

      {success && (
        <div className="application-alert application-success">
          {success}
        </div>
      )}

      {error && (
        <div className="application-alert application-error">
          {error}
        </div>
      )}

      <div className="application-summary">
        <div className="application-summary-card">
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        <div className="application-summary-card">
          <span>Under Review</span>
          <strong>
            {applications.filter(item => item.status === "under_review").length}
          </strong>
        </div>

        <div className="application-summary-card">
          <span>Shortlisted</span>
          <strong>
            {applications.filter(item => item.status === "shortlisted").length}
          </strong>
        </div>

        <div className="application-summary-card">
          <span>Selected</span>
          <strong>
            {applications.filter(item => item.status === "selected").length}
          </strong>
        </div>
      </div>

      <div className="application-filters">
        <input
          type="text"
          placeholder="Search candidate or job"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={job} onChange={e => setJob(e.target.value)}>
          <option value="">All jobs</option>
          {jobs.map(item => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map(item => (
            <option key={item} value={item}>
              {formatStatus(item)}
            </option>
          ))}
        </select>

        <button
          className="application-filter-btn"
          onClick={() => {
            setSearch("");
            setJob("");
            setStatus("");
          }}
        >
          Reset
        </button>
      </div>

      <div className="application-table-card">
        {loading ? (
          <div className="application-message">Loading applications...</div>
        ) : filteredApplications.length === 0 ? (
          <div className="application-message">No applications found.</div>
        ) : (
          <div className="application-table-wrapper">
            <table className="application-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Candidate name</th>
                  <th>Job title</th>
                  <th>Application date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map(item => (
                  <tr key={item.id}>
                    <td>APP-{String(item.id).padStart(4, "0")}</td>

                    <td>
                      <strong>
                        {item.candidate_name || `Candidate #${item.candidate_id}`}
                      </strong>
                    </td>

                    <td>
                      {item.job_title || `Job #${item.vacancy_id}`}
                    </td>

                    <td>
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>
                      <select
                        className={`application-status-select status-${(item.status || "new").toLowerCase()}`}
                        value={item.status || "new"}
                        disabled={updatingId === item.id}
                        onChange={e => updateStatus(item.id, e.target.value)}
                      >
                        {statuses.map(option => (
                          <option key={option} value={option}>
                            {formatStatus(option)}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="application-actions">
                      <button
                        className="application-view-btn"
                        onClick={() => viewDetails(item.id)}
                        title="View application details"
                      >
                        <Eye size={16} />
                        View
                      </button>

                      <button
                        className="application-delete-btn"
                        disabled={updatingId === item.id}
                        onClick={() => deleteApplication(item)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="application-results-count">
        Showing {filteredApplications.length} of {applications.length} applications
      </div>

      {detailsLoading && (
        <div className="application-modal-overlay">
          <div className="application-details-modal">
            Loading application details...
          </div>
        </div>
      )}

      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-details-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="application-modal-header">
              <div>
                <span>APPLICATION DETAILS</span>
                <h2>
                  APP-{String(selectedApplication.id).padStart(4, "0")}
                </h2>
              </div>

              <button
                className="application-modal-close"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close details"
              >
                <X size={22} />
              </button>
            </div>

            <div className="application-modal-body">

              <h3>Candidate Information</h3>

              <div className="application-details-grid">
                <div>
                  <User size={17} />
                  <span>Full Name</span>
                  <strong>{selectedApplication.candidate_name || "—"}</strong>
                </div>

                <div>
                  <Mail size={17} />
                  <span>Email</span>
                  <strong>{selectedApplication.candidate_email || "—"}</strong>
                </div>

                <div>
                  <Phone size={17} />
                  <span>Phone</span>
                  <strong>{selectedApplication.candidate_phone || "—"}</strong>
                </div>

                <div>
                  <MapPin size={17} />
                  <span>Current Location</span>
                  <strong>
                    {[selectedApplication.candidate_city, selectedApplication.candidate_country]
                      .filter(Boolean).join(", ") || "—"}
                  </strong>
                </div>


                <div>
                  <Briefcase size={17} />
                  <span>Work Experience</span>
                  <strong>{selectedApplication.candidate_experience || "—"}</strong>
                </div>

                <div>
                  <Calendar size={17} />
                  <span>Application Date</span>
                  <strong>
                    {selectedApplication.created_at
                      ? new Date(selectedApplication.created_at).toLocaleDateString()
                      : "—"}
                  </strong>
                </div>
              </div>

              <h3>Job Information</h3>

              <div className="application-detail-box">
                <span>Applied Job</span>
                <strong>{selectedApplication.job_title || "—"}</strong>
                <span>Application Status</span>
                <strong>{formatStatus(selectedApplication.status)}</strong>
              </div>

              <h3>Cover Letter / Additional Information</h3>

              <div className="application-cover-letter">
                {selectedApplication.notes || "No cover letter provided."}
              </div>

              <h3>Resume</h3>

              {selectedApplication.resume_path ? (
                <a
                  className="application-resume-link"
                  href={getResumeUrl(selectedApplication.resume_path)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={18} />
                  View / Download Resume
                </a>
              ) : (
                <p>No resume uploaded.</p>
              )}

            </div>

            <div className="application-modal-footer">
              <button
                onClick={() => setSelectedApplication(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Applications;
