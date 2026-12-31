import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Users,
  FileText,
  CalendarDays,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import api from "../../services/api";
import "./EmployerEnquiryDetails.css";

const STATUSES = [
  "New",
  "Connected",
  "Follow-up",
  "Converted",
  "Rejected",
];

const EmployerEnquiryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [enquiry, setEnquiry] = useState(null);
  const [staff, setStaff] = useState([]);
  const [formData, setFormData] = useState({
    assigned_staff_id: "",
    follow_up_date: "",
    job_status: "New",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [enquiryResponse, staffResponse] = await Promise.all([
        api.get(`/employer-enquiries/${id}`),
        api.get("/staff"),
      ]);

      const enquiryData =
        enquiryResponse.data?.data ||
        enquiryResponse.data?.enquiry ||
        enquiryResponse.data;

      const staffData =
        staffResponse.data?.data ||
        staffResponse.data?.staff ||
        staffResponse.data;

      setEnquiry(enquiryData);

      setStaff(Array.isArray(staffData) ? staffData : []);

      setFormData({
        assigned_staff_id: enquiryData.assigned_staff_id || "",
        follow_up_date: enquiryData.follow_up_date
          ? String(enquiryData.follow_up_date).slice(0, 10)
          : "",
        job_status: enquiryData.job_status || "New",
      });
    } catch (err) {
      console.error("Error fetching employer enquiry:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load employer enquiry details."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        assigned_staff_id: formData.assigned_staff_id || null,
        follow_up_date: formData.follow_up_date || null,
        job_status: formData.job_status,
      };

      await api.put(`/employer-enquiries/${id}`, payload);

      setSuccess("Employer enquiry updated successfully.");
      await fetchDetails();
    } catch (err) {
      console.error("Error updating employer enquiry:", err);
      setError(
        err.response?.data?.message ||
          "Unable to update employer enquiry."
      );
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not provided";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const DetailField = ({ icon: Icon, label, value }) => (
    <div className="employer-detail-field">
      <div className="employer-detail-label">
        <Icon size={15} />
        <span>{label}</span>
      </div>

      <div className="employer-detail-value">
        {value || "Not provided"}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="employer-detail-loading">
        <RefreshCw className="employer-loading-icon" size={25} />
        <p>Loading employer enquiry...</p>
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="employer-detail-page">
        <div className="employer-detail-error">
          <AlertCircle size={20} />
          <span>{error || "Employer enquiry not found."}</span>
        </div>

        <button
          type="button"
          className="employer-detail-back"
          onClick={() => navigate("/admin/employer-enquiries")}
        >
          <ArrowLeft size={16} />
          Back to Employer Enquiries
        </button>
      </div>
    );
  }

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

          <h1>Employer Enquiry Details</h1>

          <p>
            View company information and manage enquiry follow-up.
          </p>
        </div>

        <span className="employer-detail-id">
          Enquiry #{enquiry.id}
        </span>
      </div>

      {error && (
        <div className="employer-detail-alert employer-detail-alert-error">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {success && (
        <div className="employer-detail-alert employer-detail-alert-success">
          <CheckCircle size={17} />
          {success}
        </div>
      )}

      <div className="employer-detail-layout">
        <section className="employer-detail-card">
          <div className="employer-detail-card-heading">
            <div className="employer-detail-heading-icon">
              <Building2 size={19} />
            </div>

            <div>
              <h2>Company Information</h2>
              <p>Information submitted by the company.</p>
            </div>
          </div>

          <div className="employer-detail-grid">
            <DetailField
              icon={Building2}
              label="Company Name"
              value={enquiry.company_name}
            />

            <DetailField
              icon={User}
              label="Contact Person"
              value={enquiry.contact_person}
            />

            <DetailField
              icon={Mail}
              label="Email Address"
              value={enquiry.email}
            />

            <DetailField
              icon={Phone}
              label="Phone Number"
              value={enquiry.phone}
            />

            <DetailField
              icon={MapPin}
              label="Company Location"
              value={enquiry.company_location}
            />

            <DetailField
              icon={BriefcaseBusiness}
              label="Industry"
              value={enquiry.industry}
            />

            <DetailField
              icon={Users}
              label="Number of Positions"
              value={enquiry.number_of_positions}
            />

            <DetailField
              icon={CalendarDays}
              label="Submitted On"
              value={formatDate(enquiry.created_at)}
            />
          </div>

          <div className="employer-detail-requirements">
            <div className="employer-detail-label">
              <FileText size={15} />
              <span>Recruitment Requirements</span>
            </div>

            <p>
              {enquiry.recruitment_requirements || "Not provided"}
            </p>
          </div>
        </section>

        
      </div>
    </div>
  );
};

export default EmployerEnquiryDetails;