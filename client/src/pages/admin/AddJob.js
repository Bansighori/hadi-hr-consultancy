
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./JobForm.css";

const initialForm = {
  job_title: "",
  status: "Draft",
  job_description: "",
  responsibilities: "",
  country: "United Arab Emirates",
  city: "",
  company_name: "HADI-AL-RUHYA MANAGEMENT CONSULTANCY",
  industry: "",
  salary: "",
  employment_type: "Full Time",
  experience: "",
  education: "",
  vacancies: 1,
  application_deadline: "",
  requirements: ""
};

const AddJob = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

  const handleRemoveImage = () => {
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
      setLoading(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (image) {
        formData.append("job_image", image);
      }

      const response = await api.post("/jobs", formData);

      if (response.data.success) {
        navigate("/admin/jobs", {
          state: {
            successMessage: "Job created successfully."
          }
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create job."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-form-page">
      <div className="job-form-heading">
        <div>
          <h2>Add a job</h2>
          <p>Create and publish a new job vacancy.</p>
        </div>
      </div>

      {error && (
        <div className="job-form-error">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="job-form-card">
        <div className="job-form-grid">

          <div className="job-field">
            <label>Job title *</label>
            <input
              type="text"
              name="job_title"
              value={form.job_title}
              onChange={handleChange}
              placeholder="Enter job title"
              required
            />
          </div>

          <div className="job-field">
            <label>Job status</label>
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
              placeholder="Enter job overview"
            />
          </div>

          <div className="job-field full-width">
            <label>Key Responsibilities</label>
            <textarea
              name="responsibilities"
              value={form.responsibilities}
              onChange={handleChange}
              rows="5"
              placeholder={"Enter key responsibilities, one per line:\nManage daily operations\nCoordinate with team members\nPrepare reports"}
            />
            <small>Enter each responsibility on a separate line.</small>
          </div>

          <div className="job-field full-width">
            <label>Requirements</label>
            <textarea
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              rows="5"
              placeholder={"Enter job requirements, one per line:\nGood communication skills\nRelevant work experience\nKnowledge of required tools"}
            />
            <small>Enter each requirement on a separate line.</small>
          </div>

          <div className="job-field">
            <label>Country</label>
            <input
              type="text"
              name="country"
              value={form.country}
              onChange={handleChange}
              placeholder="Enter country"
            />
          </div>

          <div className="job-field">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter city"
            />
          </div>

          <div className="job-field">
            <label>Employer name</label>
            <input
              type="text"
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
              placeholder="Enter employer name"
            />
          </div>

          <div className="job-field">
            <label>Industry</label>
            <input
              type="text"
              name="industry"
              value={form.industry}
              onChange={handleChange}
              placeholder="Enter industry"
            />
          </div>

          <div className="job-field">
            <label>Salary range</label>
            <input
              type="text"
              name="salary"
              value={form.salary}
              onChange={handleChange}
              placeholder="e.g. 5000-7000 AED"
            />
          </div>

          <div className="job-field">
            <label>Employment type</label>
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
            <label>Required experience</label>
            <input
              type="text"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              placeholder="e.g. 2-4 Years"
            />
          </div>

          <div className="job-field">
            <label>Education</label>
            <input
              type="text"
              name="education"
              value={form.education}
              onChange={handleChange}
              placeholder="e.g. Bachelor's Degree"
            />
          </div>

          <div className="job-field">
            <label>Number of vacancies</label>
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
            <label>Application deadline</label>
            <input
              type="date"
              name="application_deadline"
              value={form.application_deadline}
              onChange={handleChange}
            />
          </div>

          <div className="job-field full-width">
            <label>Job image</label>

            <label className="job-upload-box">
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleImageChange}
                hidden
              />
              <span>+ Upload a job image</span>
            </label>

            <small>
              JPG, PNG or WEBP. Maximum 4 MB.
              This image will appear on the public job card.
            </small>

            {preview && (
              <div className="job-image-preview">
                <img src={preview} alt="Job preview" />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                >
                  Remove image
                </button>
              </div>
            )}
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
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddJob;
