
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "./CandidateForm.css";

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

const EditCandidate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    applied_job_title: "",
    stage: "New"
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/candidates/${id}`);

        if (!response.data.success) {
          setError("Candidate not found.");
          return;
        }

        const candidate = response.data.data;

        setForm({
          full_name: candidate.full_name || "",
          email: candidate.email || "",
          phone: candidate.phone || "",
          applied_job_title:
            candidate.job_title ||
            candidate.applied_job_title ||
            "",
          stage: candidate.stage || "New"
        });

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load candidate details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSaving(true);

      // Only Stage is updated.
      const payload = {
        stage: form.stage
      };

      const response = await api.put(
        `/candidates/${id}`,
        payload
      );

      if (response.data.success) {
        navigate("/admin/candidates", {
          state: {
            successMessage: "Candidate stage updated successfully."
          }
        });
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update candidate stage."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="candidate-form-page">
        Loading candidate details...
      </div>
    );
  }

  if (error && !form.full_name) {
    return (
      <div className="candidate-form-page">
        <div className="candidate-form-error">
          {error}
        </div>

        <button
          className="candidate-cancel-btn"
          onClick={() => navigate("/admin/candidates")}
        >
          Back to Candidates
        </button>
      </div>
    );
  }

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
        <h2>Edit candidate</h2>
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
            <label>Full name</label>
            <input
              type="text"
              value={form.full_name}
              readOnly
            />
          </div>

          <div className="candidate-form-field">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              readOnly
            />
          </div>

          <div className="candidate-form-field">
            <label>Phone</label>
            <input
              type="tel"
              value={form.phone}
              readOnly
            />
          </div>

          <div className="candidate-form-field">
            <label>Applied job title</label>
            <input
              type="text"
              value={form.applied_job_title}
              readOnly
            />
          </div>

          <div className="candidate-form-field">
            <label>Stage</label>
            <select
              name="stage"
              value={form.stage}
              onChange={(e) =>
                setForm(prev => ({
                  ...prev,
                  stage: e.target.value
                }))
              }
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
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Candidate"}
          </button>

        </div>

      </form>
    </div>
  );
};

export default EditCandidate;
