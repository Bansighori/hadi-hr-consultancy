
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "./JobForm.css";

const initialForm = {
  job_title: "",
  status: "Draft",
  job_description: "",
  responsibilities: "",
  country: "United Arab Emirates",
  city: "",
  company_name: "",
  industry: "",
  salary: "",
  employment_type: "Full Time",
  experience: "",
  education: "",
  vacancies: 1,
  application_deadline: "",
  requirements: ""
};

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const serverBase = (
    process.env.REACT_APP_API_URL || "http://localhost:5000/api"
  ).replace(/\/api\/?$/, "");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        if (!response.data.success) {
          setError("Job not found.");
          return;
        }

        const job = response.data.data;

        setForm({
          job_title: job.job_title || "",
          status: job.status || "Draft",
          job_description: job.job_description || "",
          responsibilities: job.responsibilities || "",
          country: job.country || "",
          city: job.city || "",
          company_name: job.company_name || "",
          industry: job.industry || "",
          salary: job.salary || "",
          employment_type: job.employment_type || "Full Time",
          experience: job.experience || "",
          education: job.education || "",
          vacancies: job.vacancies ?? 1,
          application_deadline: job.application_deadline
            ? String(job.application_deadline).slice(0, 10)
            : "",
          requirements: job.requirements || ""
        });

        setExistingImage(job.image_path || "");
      } catch (err) {
        console.error("Failed to load job:", err);
        setError(
          err.response?.data?.message ||
          "Failed to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("Image size must not exceed 4 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeNewImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.job_title.trim()) {
      setError("Please enter a job title.");
      return;
    }

    if (
      !Number.isInteger(Number(form.vacancies)) ||
      Number(form.vacancies) < 1
    ) {
      setError("Vacancies must be a positive whole number.");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value ?? "");
      });

      if (image) {
        formData.append("job_image", image);
      }

      const response = await api.put(
        `/jobs/${id}`,
        formData
      );

      if (response.data.success) {
        navigate("/admin/jobs", {
          state: {
            successMessage: "Job updated successfully."
          }
        });
      } else {
        setError(
          response.data.message || "Failed to update job."
        );
      }
    } catch (err) {
      console.error("Update job error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to update job."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="job-form-page">
        <div className="job-form-card">
          Loading job details...
        </div>
      </div>
    );
  }

  if (error && !form.job_title) {
    return (
      <div className="job-form-page">
        <div className="job-form-error">{error}</div>

        <button
          type="button"
          className="job-cancel-btn"
          onClick={() => navigate("/admin/jobs")}
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="job-form-page">
      <div className="job-form-heading">
        <h2>Edit Job</h2>
        <p>Update the existing job vacancy details.</p>
      </div>

      {error && (
        <div className="job-form-error">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="job-form-card">
        <div className="job-form-grid">

          <div className="job-field">
            <label>Job Title *</label>
            <input
              type="text"
              name="job_title"
              value={form.job_title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="job-field">
            <label>Job Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="job-field full-width">
            <label>Job Overview</label>
            <textarea
              name="job_description"
              value={form.job_description}
              onChange={handleChange}
              rows="4"
              placeholder="Enter job overview and description"
            />
          </div>

          <div className="job-field full-width">
            <label>Key Responsibilities</label>
            <textarea
              name="responsibilities"
              value={form.responsibilities}
              onChange={handleChange}
              rows="5"
              placeholder="Enter each responsibility on a new line"
            />
            <small>
              Enter each responsibility on a separate line.
            </small>
          </div>

          <div className="job-field full-width">
            <label>Requirements</label>
            <textarea
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              rows="5"
              placeholder="Enter each requirement on a new line"
            />
            <small>
              Enter each requirement on a separate line.
            </small>
          </div>

          <div className="job-field">
            <label>Country</label>
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
            />
          </div>

          <div className="job-field">
            <label>City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
            />
          </div>

          <div className="job-field">
            <label>Employer Name</label>
            <input
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
            />
          </div>

          <div className="job-field">
            <label>Industry</label>
            <input
              name="industry"
              value={form.industry}
              onChange={handleChange}
            />
          </div>

          <div className="job-field">
            <label>Salary Range</label>
            <input
              name="salary"
              value={form.salary}
              onChange={handleChange}
              placeholder="e.g. 5000-7000 AED"
            />
          </div>

          <div className="job-field">
            <label>Employment Type</label>
            <select
              name="employment_type"
              value={form.employment_type}
              onChange={handleChange}
            >
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Contract">Contract</option>
              <option value="Temporary">Temporary</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="job-field">
            <label>Required Experience</label>
            <input
              name="experience"
              value={form.experience}
              onChange={handleChange}
              placeholder="e.g. 2-4 Years"
            />
          </div>

          <div className="job-field">
            <label>Education</label>
            <input
              name="education"
              value={form.education}
              onChange={handleChange}
              placeholder="e.g. Bachelor's Degree"
            />
          </div>

          <div className="job-field">
            <label>Number of Vacancies</label>
            <input
              type="number"
              name="vacancies"
              min="1"
              step="1"
              value={form.vacancies}
              onChange={handleChange}
            />
          </div>

          <div className="job-field">
            <label>Application Deadline</label>
            <input
              type="date"
              name="application_deadline"
              value={form.application_deadline}
              onChange={handleChange}
            />
          </div>

          {/* JOB IMAGE */}
          <div className="job-field full-width">
            <label>Job Image</label>

            {preview ? (
              <div className="job-image-preview">
                <img src={preview} alt="New job preview" />

                <button
                  type="button"
                  onClick={removeNewImage}
                >
                  Remove New Image
                </button>
              </div>
            ) : existingImage ? (
              <div className="job-image-preview">
                <img
                  src={
                    existingImage.startsWith("http")
                      ? existingImage
                      : `${serverBase}${existingImage}`
                  }
                  alt="Current job"
                />
                <span>Current Job Image</span>
              </div>
            ) : (
              <p>No image uploaded yet.</p>
            )}

            <label className="job-upload-box">
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleImageChange}
                hidden
              />
              <span>+ Upload a New Job Image</span>
            </label>

            <small>
              JPG, PNG or WEBP. Maximum 4 MB.
              Leave empty to keep the existing image.
            </small>
          </div>
        </div>

        <div className="job-form-footer">
          <button
            type="button"
            className="job-cancel-btn"
            onClick={() => navigate("/admin/jobs")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="job-save-btn"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Job"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditJob;
