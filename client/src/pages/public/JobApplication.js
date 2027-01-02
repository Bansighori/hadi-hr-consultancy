import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Send,
} from "lucide-react";

import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";
import api from "../../services/api";
import "./JobApplication.css";

const JobApplication = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loadingJob, setLoadingJob] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  coverLetter: ""
});
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoadingJob(true);

        const response = await api.get(`/jobs/public/${id}`);
        const jobData =
          response.data.job ||
          response.data.data ||
          response.data;

        setJob(jobData?.id ? jobData : null);
      } catch (error) {
        console.error("Job loading error:", error);
        setJob(null);
      } finally {
        setLoadingJob(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    const allowedExtensions = /\.(pdf|doc|docx)$/i;

    if (
      !allowedTypes.includes(file.type) ||
      !allowedExtensions.test(file.name)
    ) {
      setResume(null);
      setMessage("Please select a PDF, DOC or DOCX file.");
      setMessageType("error");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResume(null);
      setMessage("Resume must not exceed 5 MB.");
      setMessageType("error");
      event.target.value = "";
      return;
    }

    setResume(file);
    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!resume) {
      setMessage("Please upload your resume.");
      setMessageType("error");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const applicationData = new FormData();

      applicationData.append("full_name", formData.fullName.trim());
      applicationData.append("email", formData.email.trim());
      applicationData.append("phone", formData.phone.trim());
      applicationData.append("location", formData.location.trim());
      applicationData.append("experience", formData.experience);
      applicationData.append(
        "cover_letter",
        formData.coverLetter.trim()
      );

      // Automatically attach the selected published vacancy.
      applicationData.append("vacancy_id", String(job.id));
      applicationData.append("resume", resume);

      const response = await api.post(
        "/job-applications/public",
        applicationData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setSubmitted(true);
      setMessage(
        response.data.message ||
        "Your application has been submitted successfully."
      );
      setMessageType("success");

    } catch (error) {
      console.error("Application submission error:", error);

      setMessage(
        error.response?.data?.message ||
        "Unable to submit your application. Please try again."
      );
      setMessageType("error");

    } finally {
      setSubmitting(false);
    }
  };

  const jobTitle = job?.job_title || "Position";

  const jobLocation = [job?.city, job?.country]
    .filter(Boolean)
    .join(", ");

  if (loadingJob) {
    return (
      <div className="job-application-page">
        <PublicHeader />
        <div className="application-not-found">
          <p>Loading job details...</p>
        </div>
        <PublicFooter />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-application-page">
        <PublicHeader />

        <div className="application-not-found">
          <h2>Job Not Found</h2>
          <p>
            This job may no longer be available.
            Please select a published job from our Careers page.
          </p>
          <Link to="/careers">Back to Careers</Link>
        </div>

        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="job-application-page">
      <PublicHeader />

      <main>
        <section className="application-hero">
          <div className="application-container">
            <Link to={`/jobs/${job.id}`} className="application-back">
              <ArrowLeft size={15} />
              Back to Job Details
            </Link>

            <span className="application-eyebrow">
              JOIN OUR TALENT NETWORK
            </span>

            <h1>Apply for This Position</h1>

            <p>
              Complete the application form with your details
              and professional information.
            </p>
          </div>
        </section>

        <section className="application-section">
          <div className="application-container application-layout">
            <motion.div
              className="application-form-card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="application-form-heading">
                <h2>Candidate Application</h2>
                <p>Fields marked with * are required.</p>
              </div>

              {submitted ? (
                <div className="application-message success" role="status">
                  {message}

                  <p>
                    Thank you for your interest in HADI-AL-RUHYA MANAGEMENT CONSULTANCY.
                  </p>

                  <Link to="/careers">Explore More Jobs</Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="application-field">
                    <label htmlFor="fullName">Full Name *</label>
                    <div className="application-input">
                      <User size={17} />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="application-two-columns">
                    <div className="application-field">
                      <label htmlFor="email">Email Address *</label>
                      <div className="application-input">
                        <Mail size={17} />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="application-field">
                      <label htmlFor="phone">Phone Number *</label>
                      <div className="application-input">
                        <Phone size={17} />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="application-field">
                    <label htmlFor="location">Current Location *</label>
                    <div className="application-input">
                      <MapPin size={17} />
                      <input
                        id="location"
                        name="location"
                        type="text"
                        placeholder="City, Country"
                        value={formData.location}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>


                  

                  <div className="application-field">
                    <label htmlFor="experience">Work Experience *</label>

                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-3 years">1-3 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="5-10 years">5-10 years</option>
                      <option value="More than 10 years">
                        More than 10 years
                      </option>
                    </select>
                  </div>

                  <div className="application-field">
                    <label htmlFor="resume">Upload Resume *</label>

                    <label className="application-upload" htmlFor="resume">
                      <Upload size={24} />
                      <strong>
                        {resume ? resume.name : "Choose your resume"}
                      </strong>
                      <span>PDF, DOC or DOCX · Maximum 5 MB</span>
                    </label>

                    <input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeChange}
                      required
                    />
                  </div>

                  <div className="application-field">
                    <label htmlFor="coverLetter">
                      Cover Letter / Additional Information
                    </label>

                    <textarea
                      id="coverLetter"
                      name="coverLetter"
                      rows="5"
                      placeholder="Tell us briefly about yourself..."
                      value={formData.coverLetter}
                      onChange={handleChange}
                    />
                  </div>

                  {message && (
                    <div
                      className={`application-message ${messageType}`}
                      role="alert"
                    >
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="application-submit"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                    <Send size={16} />
                  </button>

                  <p className="application-privacy">
                    Your information is intended for recruitment purposes.
                    Submission does not guarantee employment or visa approval.
                  </p>
                </form>
              )}
            </motion.div>

            <aside className="application-job-card">
              <div className="application-job-icon">
                <FileText size={25} />
              </div>

              <span className="application-job-label">
                APPLYING FOR
              </span>

              <h3>{jobTitle}</h3>

              <p>
                <MapPin size={15} />
                {jobLocation || "Location to be confirmed"}
              </p>

              <Link
                to={`/jobs/${job.id}`}
                className="application-job-link"
              >
                View Job Details
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default JobApplication;
