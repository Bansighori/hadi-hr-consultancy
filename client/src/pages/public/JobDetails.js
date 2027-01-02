
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowLeft,
  Send,
  Building2,
  CheckCircle2,
  GraduationCap,
  CalendarDays,
  Users,
  Wallet,
  LoaderCircle
} from "lucide-react";

import api from "../../services/api";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";
import "./JobDetails.css";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Convert multiline text into a list.
  const toList = (value) => {
    if (!value) return [];

    return value
      .split(/\r?\n/)
      .map((item) =>
        item.replace(/^\s*[-•*]\s*/, "").trim()
      )
      .filter(Boolean);
  };

  // Get the correct image URL from the backend.
  const getJobImageUrl = (imagePath) => {
    if (!imagePath) return "";

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    const baseURL = api.defaults?.baseURL || "";
    const serverURL = baseURL
      .replace(/\/api\/?$/, "")
      .replace(/\/$/, "");

    return `${serverURL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  };

  // Fetch selected published job.
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/public/${id}`);

        if (response.data.success && response.data.data) {
          setJob(response.data.data);
        } else {
          setError("Job listing not found.");
        }
      } catch (err) {
        console.error("Failed to load job:", err);

        setError(
          err.response?.data?.message ||
          "This job listing may no longer be available."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const responsibilities = toList(job?.responsibilities);
  const requirements = toList(job?.requirements);

  const location = [job?.city, job?.country]
    .filter(Boolean)
    .join(", ");

  const imageUrl = getJobImageUrl(job?.image_path);

  // Loading screen.
  if (loading) {
    return (
      <div className="job-details-page">
        <PublicHeader />

        <div className="job-not-found">
          <LoaderCircle size={40} className="job-loading-icon" />
          <h2>Loading Job Details...</h2>
          <p>Please wait while we load the job information.</p>
        </div>

        <PublicFooter />
      </div>
    );
  }

  // Job not found or unavailable.
  if (error || !job) {
    return (
      <div className="job-details-page">
        <PublicHeader />

        <div className="job-not-found">
          <BriefcaseBusiness size={45} />

          <h2>Job Not Found</h2>

          <p>
            {error || "This job listing may no longer be available."}
          </p>

          <Link to="/careers" className="job-back-button">
            <ArrowLeft size={16} />
            Back to Careers
          </Link>
        </div>

        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <PublicHeader />

      <main>
        <section className="job-details-hero">
          <div className="job-details-container">

            <Link to="/careers" className="job-breadcrumb">
              <ArrowLeft size={15} />
              Back to Careers
            </Link>

            <motion.div
              className="job-details-heading"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="job-details-eyebrow">
                CAREER OPPORTUNITY
              </span>

              <h1>{job.job_title}</h1>

              <div className="job-details-meta">
                {location && (
                  <span>
                    <MapPin size={16} />
                    {location}
                  </span>
                )}

                {job.industry && (
                  <span>
                    <BriefcaseBusiness size={16} />
                    {job.industry}
                  </span>
                )}

                {job.employment_type && (
                  <span>
                    <Clock size={16} />
                    {job.employment_type}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="job-details-content">
          <div className="job-details-container job-details-layout">

            {/* MAIN CONTENT */}
            <motion.div
              className="job-details-main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >

              {/* Job Image */}
              {imageUrl && (
                <div className="job-details-image">
                  <img
                    src={imageUrl}
                    alt={job.job_title}
                    onError={(e) => {
  e.currentTarget.style.display = "none";
  e.currentTarget.parentElement.classList.add("job-image-error");
}}
                  />
                </div>
              )}

              {/* Job Overview */}
              <div className="job-info-card">
                <h2>Job Overview</h2>

                <p>
                  {job.job_description ||
                    "No job overview has been provided."}
                </p>
              </div>

              {/* Key Responsibilities */}
              {responsibilities.length > 0 && (
                <div className="job-info-card">
                  <h2>Key Responsibilities</h2>

                  <ul>
                    {responsibilities.map((item, index) => (
                      <li key={index}>
                        <CheckCircle2 size={17} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {requirements.length > 0 && (
                <div className="job-info-card">
                  <h2>Requirements</h2>

                  <ul>
                    {requirements.map((item, index) => (
                      <li key={index}>
                        <CheckCircle2 size={17} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </motion.div>

            {/* SIDEBAR */}
            <motion.aside
              className="job-details-sidebar"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >

              <div className="job-apply-card">

                <div className="job-company-icon">
  <img
    src="/images/hadi-al-ruhya-logo.png"
    alt="HADI-AL-RUHYA"
  />
</div>

                <h3>HADI-AL-RUHYA MANAGEMENT CONSULTANCY</h3>

                <p>
                  Interested in this opportunity?
                  Submit your application for consideration.
                </p>

                <Link
                  to={`/jobs/${job.id}/apply`}
                  className="job-apply-button"
                >
                  Apply for This Job
                  <Send size={16} />
                </Link>

                <div className="job-apply-note">
                  <CheckCircle2 size={15} />
                  Application details will be reviewed.
                </div>

              </div>

              {/* Job Information */}
              <div className="job-sidebar-note">
                <h4>Job Information</h4>

                {job.salary && (
                  <div className="job-extra-info">
                    <Wallet size={17} />
                    <div>
                      <strong>Salary</strong>
                      <span>{job.salary}</span>
                    </div>
                  </div>
                )}

                {job.experience && (
                  <div className="job-extra-info">
                    <Clock size={17} />
                    <div>
                      <strong>Experience</strong>
                      <span>{job.experience}</span>
                    </div>
                  </div>
                )}

                {job.education && (
                  <div className="job-extra-info">
                    <GraduationCap size={17} />
                    <div>
                      <strong>Education</strong>
                      <span>{job.education}</span>
                    </div>
                  </div>
                )}

                {job.vacancies && (
                  <div className="job-extra-info">
                    <Users size={17} />
                    <div>
                      <strong>Vacancies</strong>
                      <span>{job.vacancies}</span>
                    </div>
                  </div>
                )}

                {job.application_deadline && (
                  <div className="job-extra-info">
                    <CalendarDays size={17} />
                    <div>
                      <strong>Application Deadline</strong>
                      <span>
                        {new Date(
                          `${String(job.application_deadline).slice(0, 10)}T00:00:00`
                        ).toLocaleDateString("en-GB")}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="job-sidebar-note">
                <h4>Important Note</h4>

                <p>
                  Please verify the job details and eligibility
                  before submitting an application.
                </p>
              </div>

            </motion.aside>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default JobDetails;
