
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Download
} from "lucide-react";

import api from "../../services/api";
import "./EmployeeEnquiryDetails.css";

const EmployeeEnquiryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/employee-enquiries/${id}`
        );

        if (!response.data?.success || !response.data?.data) {
          throw new Error("Enquiry not found.");
        }

        setEnquiry(response.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load enquiry details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const isContact = enquiry?.inquiry_type === "Contact";

  const formatValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return "—";
    }

    return value;
  };

  const formatDateTime = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(
      String(date).replace(" ", "T")
    );

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  const getResumeUrl = () => {
    if (!enquiry?.resume_path) return "";

    if (
      enquiry.resume_path.startsWith("http://") ||
      enquiry.resume_path.startsWith("https://")
    ) {
      return enquiry.resume_path;
    }

    return `http://localhost:5000${
      enquiry.resume_path.startsWith("/") ? "" : "/"
    }${enquiry.resume_path}`;
  };

  if (loading) {
    return (
      <div className="add-enquiry-page">
        <p>Loading enquiry details...</p>
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="add-enquiry-page">
        <button
          type="button"
          className="add-enquiry-back"
          onClick={() => navigate("/admin/employee-enquiries")}
        >
          <ArrowLeft size={17} />
          Back to enquiries
        </button>

        <div className="add-enquiry-error">
          {error || "Enquiry not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="add-enquiry-page">

      <button
        type="button"
        className="add-enquiry-back"
        onClick={() => navigate("/admin/employee-enquiries")}
      >
        <ArrowLeft size={17} />
        Back to enquiries
      </button>

      <div className="add-enquiry-heading">
        <span className="add-enquiry-eyebrow">
          HADI-AL-RUHYA MANAGEMENT CONSULTANCY
        </span>

        <h1>View Enquiry</h1>

        <p>Enquiry details. Enquiry ID: #{id}</p>
      </div>

      {error && (
        <div className="add-enquiry-error">
          {error}
        </div>
      )}

      <div className="add-enquiry-form">

        <div className="add-enquiry-grid">

          <div className="add-field">
            <label>Enquiry Submitted On</label>
            <input
              value={formatDateTime(enquiry.created_at)}
              readOnly
            />
          </div>

          <div className="add-field">
            <label>Enquiry Category</label>
            <input
              value={formatValue(enquiry.inquiry_type)}
              readOnly
            />
          </div>

          <div className="add-field">
            <label>Full Name</label>
            <input
              value={formatValue(enquiry.full_name)}
              readOnly
            />
          </div>

          <div className="add-field">
            <label>Email Address</label>
            <input
              value={formatValue(enquiry.email)}
              readOnly
            />
          </div>

          <div className="add-field">
            <label>Phone / WhatsApp Number</label>
            <input
              value={formatValue(
                enquiry.calling_number ||
                enquiry.whatsapp_number
              )}
              readOnly
            />
          </div>

          <div className="add-field">
            <label>Preferred Country</label>
            <input
              value={formatValue(enquiry.country)}
              readOnly
            />
          </div>

          {isContact ? (
  <div className="add-field">
    <label>Enquiry Type / Service</label>
    <input
      value={formatValue(enquiry.service)}
      readOnly
    />
  </div>
) : (
  <>
    <div className="add-field">
      <label>Preferred Job Role</label>
      <input
        value={formatValue(enquiry.preferred_job)}
        readOnly
      />
    </div>

    <div className="add-field">
      <label>Resume</label>

      {enquiry.resume_path ? (
        <a
          href={getResumeUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="add-resume-link"
        >
          <FileText size={16} />
          View / Download Resume
          <Download size={15} />
        </a>
      ) : (
        <input
          value="No resume uploaded"
          readOnly
        />
      )}
    </div>
  </>
)}

          

          {enquiry.assigned_staff_name && (
            <div className="add-field">
              <label>Assigned Staff</label>
              <input
                value={formatValue(enquiry.assigned_staff_name)}
                readOnly
              />
            </div>
          )}

          {enquiry.follow_up_date && (
            <div className="add-field">
              <label>Follow-up Date</label>
              <input
                value={formatDateTime(enquiry.follow_up_date)}
                readOnly
              />
            </div>
          )}

        </div>

        <div className="add-field add-full-field">
          <label>
            {isContact ? "Your Message" : "Additional Information"}
          </label>

          <textarea
            rows="5"
            value={formatValue(
              isContact
                ? enquiry.message
                : enquiry.additional_info || enquiry.message
            )}
            readOnly
          />
        </div>

      </div>
    </div>
  );
};

export default EmployeeEnquiryDetails;
