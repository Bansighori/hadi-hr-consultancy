
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./CandidateForm.css";

const initialForm = {
  full_name: "",
  email: "",
  phone: "",
  applied_job_id: "",
  stage: "New"
};

const stages = [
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

const AddCandidate = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs");
        setJobs(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load job vacancies."
        );
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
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

    if (!form.full_name.trim()) {
      setError("Candidate full name is required.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        applied_job_id: form.applied_job_id
          ? Number(form.applied_job_id)
          : null,
        stage: form.stage
      };

      const response = await api.post("/candidates", payload);

      if (response.data.success) {
        navigate("/admin/candidates", {
          state: {
            successMessage: "Candidate added successfully."
          }
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add candidate."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="candidate-form-page">

      <button
        type="button"
        className="candidate-back-link"
        onClick={() => navigate("/admin/candidates")}
      >
        ← Back
      </button>

      <div className="candidate-form-heading">
        <h2>Add candidate</h2>
      </div>

      {error && (
        <div className="candidate-form-error">
          {error}
        </div>
      )}

      <form
        className="candidate-form-card"
        onSubmit={handleSubmit}
      >

        <div className="candidate-form-grid">

          <div className="candidate-form-field">
            <label>Full name *</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </div>

          <div className="candidate-form-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          <div className="candidate-form-field">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="candidate-form-field">
            <label>Applied job title</label>
            <select
              name="applied_job_id"
              value={form.applied_job_id}
              onChange={handleChange}
            >
              <option value="">Select job vacancy</option>

              {jobs.map(item => (
                <option key={item.id} value={item.id}>
                  {item.job_title}
                  {item.country ? ` - ${item.country}` : ""}
                </option>
              ))}
            </select>

            {!loadingJobs && jobs.length === 0 && (
              <small>No job vacancies available.</small>
            )}
          </div>

          <div className="candidate-form-field">
            <label>Stage</label>
            <select
              name="stage"
              value={form.stage}
              onChange={handleChange}
            >
              {stages.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="candidate-form-footer">

          <button
            type="button"
            className="candidate-cancel-btn"
            onClick={() => navigate("/admin/candidates")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="candidate-save-btn"
            disabled={loading || loadingJobs}
          >
            {loading ? "Saving..." : "Save"}
          </button>

        </div>

      </form>
    </div>
  );
};

export default AddCandidate;
