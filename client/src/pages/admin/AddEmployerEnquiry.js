import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Save,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import api from "../../services/api";
import "./AddEmployerEnquiry.css";

const INDUSTRIES = [
  "Construction",
  "Hospitality",
  "Healthcare",
  "Logistics",
  "Manufacturing",
  "Retail",
  "Other",
];

const AddEmployerEnquiry = () => {
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    company_location: "",
    industry: "",
    number_of_positions: "",
    recruitment_requirements: "",
  });

  

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const positions = Number(formData.number_of_positions);

    if (!Number.isInteger(positions) || positions <= 0) {
      setError("Please enter a valid number of positions.");
      return;
    }

    if (!formData.company_name.trim()) {
      setError("Company name is required.");
      return;
    }

    if (!formData.contact_person.trim()) {
      setError("Contact person is required.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!formData.industry) {
      setError("Please select an industry.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        company_name: formData.company_name.trim(),
        contact_person: formData.contact_person.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company_location: formData.company_location.trim(),
        industry: formData.industry,
        number_of_positions: positions,
        recruitment_requirements:
          formData.recruitment_requirements.trim(),
      };

      await api.post("/employer-enquiries/admin", payload);

      navigate("/admin/employer-enquiries", {
        state: {
          success: "Employer enquiry added successfully.",
        },
      });
    } catch (err) {
      console.error("Error adding employer enquiry:", err);

      setError(
        err.response?.data?.message ||
          "Unable to add employer enquiry. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="employer-detail-page">
      <div className="employer-detail-header">
        <div>
          <button
            type="button"
            className="employer-detail-back"
            onClick={() => navigate("/admin/employer-enquiries")}
          >
            <ArrowLeft size={16} />
            Back to Employer Enquiries
          </button>

          <span className="employer-detail-eyebrow">
            EMPLOYER MANAGEMENT
          </span>

          <h1>Add Employer Enquiry</h1>

          <p>
            Add a new company recruitment enquiry to the system.
          </p>
        </div>
      </div>

      {error && (
        <div className="employer-detail-alert employer-detail-alert-error">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      <section className="employer-detail-card employer-add-card">
        <div className="employer-detail-card-heading">
          <div className="employer-detail-heading-icon">
            <Building2 size={19} />
          </div>

          <div>
            <h2>Company Information</h2>
            <p>Enter the company and recruitment details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="employer-add-form-grid">
            <div className="employer-detail-form-group">
              <label htmlFor="company_name">
                Company Name <span>*</span>
              </label>

              <input
                id="company_name"
                name="company_name"
                type="text"
                placeholder="Enter company name"
                value={formData.company_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="contact_person">
                Contact Person <span>*</span>
              </label>

              <input
                id="contact_person"
                name="contact_person"
                type="text"
                placeholder="Enter contact person"
                value={formData.contact_person}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="email">
                Email Address <span>*</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="company_location">
                Company Location
              </label>

              <input
                id="company_location"
                name="company_location"
                type="text"
                placeholder="Enter city or country"
                value={formData.company_location}
                onChange={handleChange}
              />
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="industry">
                Industry <span>*</span>
              </label>

              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                required
              >
                <option value="">Select industry</option>

                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            <div className="employer-detail-form-group">
              <label htmlFor="number_of_positions">
                Number of Positions <span>*</span>
              </label>

              <input
                id="number_of_positions"
                name="number_of_positions"
                type="number"
                min="1"
                step="1"
                placeholder="Enter number of positions"
                value={formData.number_of_positions}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="employer-detail-form-group employer-add-requirements">
            <label htmlFor="recruitment_requirements">
              Recruitment Requirements
            </label>

            <textarea
              id="recruitment_requirements"
              name="recruitment_requirements"
              rows="5"
              placeholder="Describe the recruitment requirements..."
              value={formData.recruitment_requirements}
              onChange={handleChange}
            />
          </div>

          

          <div className="employer-detail-form-actions">
            <button
              type="button"
              className="employer-detail-cancel"
              onClick={() => navigate("/admin/employer-enquiries")}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="employer-detail-save"
              disabled={saving}
            >
              {saving ? (
                <>
                  <RefreshCw
                    size={16}
                    className="employer-loading-icon"
                  />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Enquiry
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default AddEmployerEnquiry;