
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./ApplicationForm.css";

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
  status.replaceAll("_", " ").replace(/\b\w/g, letter => letter.toUpperCase());

const AddApplication = () => {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [form, setForm] = useState({
    candidate_id: "",
    vacancy_id: "",
    status: "new"
  });

  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoadingData(true);

        const [candidateRes, jobRes] = await Promise.all([
          api.get("/candidates"),
          api.get("/jobs")
        ]);

        setCandidates(candidateRes.data.data || []);
        setJobs(jobRes.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load candidates or jobs."
        );
      } finally {
        setLoadingData(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.candidate_id) {
      setError("Please select a candidate.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        candidate_id: Number(form.candidate_id),
        vacancy_id: form.vacancy_id
          ? Number(form.vacancy_id)
          : null,
        status: form.status
      };

      const response = await api.post("/job-applications", payload);

      if (response.data.success) {
        navigate("/admin/applications", {
          state: {
            successMessage: "Application created successfully."
          }
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to create application."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loadingData) {
    return (
      <div className="application-form-page">
        Loading application form...
      </div>
    );
  }

  return (
    <div className="application-form-page">

      <button
        type="button"
        className="application-back-link"
        onClick={() => navigate("/admin/applications")}
      >
        ← Back to Applications
      </button>

      <div className="application-form-heading">
        <h2>Add Application</h2>
        <p>Create a new job application for an existing candidate.</p>
      </div>

      {error && (
        <div className="application-form-error">
          {error}
        </div>
      )}

      <form
        className="application-form-card"
        onSubmit={handleSubmit}
      >

        <div className="application-form-grid">

          <div className="application-form-field">
            <label>Candidate *</label>
            <select
              name="candidate_id"
              value={form.candidate_id}
              onChange={handleChange}
              required
            >
              <option value="">Select candidate</option>

              {candidates.map(candidate => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.full_name}
                  {candidate.email ? ` - ${candidate.email}` : ""}
                </option>
              ))}
            </select>

            {candidates.length === 0 && (
              <small>No candidates available. Add a candidate first.</small>
            )}
          </div>

          <div className="application-form-field">
            <label>Job vacancy</label>
            <select
              name="vacancy_id"
              value={form.vacancy_id}
              onChange={handleChange}
            >
              <option value="">No job selected</option>

              {jobs.map(job => (
                <option key={job.id} value={job.id}>
                  {job.job_title} - {job.country || "Location not specified"}
                </option>
              ))}
            </select>

            {jobs.length === 0 && (
              <small>No jobs available. You can add a job first.</small>
            )}
          </div>

          <div className="application-form-field">
            <label>Application status *</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              {statuses.map(item => (
                <option key={item} value={item}>
                  {formatStatus(item)}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="application-form-footer">

          <button
            type="button"
            className="application-cancel-btn"
            onClick={() => navigate("/admin/applications")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="application-save-btn"
            disabled={saving || candidates.length === 0}
          >
            {saving ? "Saving..." : "Save Application"}
          </button>

        </div>

      </form>
    </div>
  );
};

export default AddApplication;
