
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowRight,
  Building2
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import api from "../../services/api";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import "./Careers.css";

const careersContent = {
  en: {
    eyebrow: "CAREER OPPORTUNITIES",
    title: "Find an Opportunity That Moves You Forward.",
    description:
      "Explore employment opportunities and discover possibilities for your professional journey.",
    sectionEyebrow: "EXPLORE OPPORTUNITIES",
    sectionTitle: "Available Positions",
    sectionDescription:
      "Explore currently published employment opportunities.",
    salary: "Salary",
    vacancies: "Vacancies",
    viewDetails: "View Details",
    noAvailableJobs: "No vacancies are currently available.",
    noAvailableJobsDescription:
      "Please check again later for new opportunities.",
    loading: "Loading available jobs...",
    errorTitle: "Unable to load jobs",
    errorDescription:
      "Something went wrong while loading job listings. Please try again.",
    retry: "Try Again",
    closingTitle: "Didn't Find the Right Opportunity?",
    closingDescription:
      "Contact our team to discuss your career interests.",
    closingButton: "Contact Our Team",
    disclaimer:
      "Only published vacancies are displayed. Eligibility, availability, employment terms and application procedures must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Applying does not guarantee employment or visa approval.",
    locationNotSpecified: "Location not specified"
  },

  ar: {
    eyebrow: "الفرص المهنية",
    title: "اعثر على فرصة تدفعك نحو التقدم.",
    description:
      "استكشف فرص العمل واكتشف إمكانيات جديدة لمسيرتك المهنية.",
    sectionEyebrow: "استكشف الفرص",
    sectionTitle: "الوظائف المتاحة",
    sectionDescription:
      "استكشف فرص العمل المنشورة حالياً.",
    salary: "الراتب",
    vacancies: "عدد الشواغر",
    viewDetails: "عرض التفاصيل",
    noAvailableJobs: "لا توجد وظائف متاحة حالياً.",
    noAvailableJobsDescription:
      "يرجى التحقق مرة أخرى لاحقاً للاطلاع على الفرص الجديدة.",
    loading: "جارٍ تحميل الوظائف المتاحة...",
    errorTitle: "تعذر تحميل الوظائف",
    errorDescription:
      "حدث خطأ أثناء تحميل الوظائف. يرجى المحاولة مرة أخرى.",
    retry: "إعادة المحاولة",
    closingTitle: "لم تجد الفرصة المناسبة؟",
    closingDescription:
      "تواصل مع فريقنا لمناقشة اهتماماتك المهنية.",
    closingButton: "تواصل مع فريقنا",
    disclaimer:
      "يتم عرض الوظائف المنشورة فقط. يجب التأكد من الأهلية والتوافر وشروط العمل وإجراءات التقديم مع شركة هادي للاستشارات. التقديم لا يضمن الحصول على وظيفة أو الموافقة على التأشيرة.",
    locationNotSpecified: "الموقع غير محدد"
  }
};

const getJobLocation = (job, fallback) => {
  return [job.city, job.country]
    .filter(Boolean)
    .join(", ") || fallback;
};

// Convert backend image path into a complete image URL.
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

const Careers = () => {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";
  const data = isArabic ? careersContent.ar : careersContent.en;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await api.get("/jobs/public");

      if (response.data.success) {
        setJobs(
          Array.isArray(response.data.data)
            ? response.data.data
            : []
        );
      } else {
        setJobs([]);
        setError(true);
      }
    } catch (err) {
      console.error("Failed to fetch published jobs:", err);
      setError(true);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="careers-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>
        {/* HERO */}
        <section className="careers-hero">
          <div className="careers-hero-overlay" />

          <motion.div
            className="careers-container careers-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="careers-eyebrow">
              {data.eyebrow}
            </span>

            <h1>{data.title}</h1>

            <p>{data.description}</p>
          </motion.div>
        </section>

        {/* JOB LISTINGS */}
        <section className="careers-listings">
          <div className="careers-container">

            <motion.div
              className="careers-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="careers-section-eyebrow">
                {data.sectionEyebrow}
              </span>

              <h2>{data.sectionTitle}</h2>

              <p>{data.sectionDescription}</p>
            </motion.div>

            {loading ? (
              <div className="careers-empty-state">
                <p>{data.loading}</p>
              </div>
            ) : error ? (
              <div className="careers-empty-state">
                <h3>{data.errorTitle}</h3>
                <p>{data.errorDescription}</p>

                <button
                  type="button"
                  className="careers-search-button"
                  onClick={fetchJobs}
                >
                  {data.retry}
                </button>
              </div>
            ) : jobs.length === 0 ? (
              <div className="careers-empty-state">
                <BriefcaseBusiness size={35} />
                <h3>{data.noAvailableJobs}</h3>
                <p>{data.noAvailableJobsDescription}</p>
              </div>
            ) : (
              <>
                <div className="careers-job-grid">
                  {jobs.map((job, index) => {
                    const imageUrl = getJobImageUrl(
                      job.image_path
                    );

                    return (
                      <motion.article
                        className="careers-job-card"
                        key={job.id}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.08
                        }}
                      >
                        {/* JOB IMAGE */}
                        <div className="careers-job-image">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={job.job_title}
                              onError={(event) => {
  event.currentTarget.style.display = "none";

  const placeholder = document.createElement("div");
  placeholder.className = "careers-job-image-placeholder";
  placeholder.innerHTML = "No Image Available";

  event.currentTarget.parentElement.appendChild(placeholder);
}}
                            />
                          ) : (
                            <div className="careers-job-image-placeholder">
                              <BriefcaseBusiness size={35} />
                            </div>
                          )}
                        </div>

                        <div className="careers-job-top">
                          <span className="careers-job-icon">
                            <BriefcaseBusiness size={24} />
                          </span>
                        </div>

                        <h3>{job.job_title}</h3>

                        <p className="careers-job-description">
                          {job.job_overview ||
                            job.job_description ||
                            job.requirements ||
                            ""}
                        </p>

                        <div className="careers-job-meta">
                          <span>
                            <MapPin size={15} />
                            {getJobLocation(
                              job,
                              data.locationNotSpecified
                            )}
                          </span>

                          {job.industry && (
                            <span>
                              <Building2 size={15} />
                              {job.industry}
                            </span>
                          )}

                          {job.employment_type && (
                            <span>
                              <Clock size={15} />
                              {job.employment_type}
                            </span>
                          )}

                          {job.salary && (
                            <span>
                              {data.salary}: {job.salary}
                            </span>
                          )}

                          {job.vacancies && (
                            <span>
                              {data.vacancies}: {job.vacancies}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/jobs/${job.id}`}
                          className="careers-job-link"
                        >
                          {data.viewDetails}
                          <ArrowRight size={16} />
                        </Link>
                      </motion.article>
                    );
                  })}
                </div>

                <p className="careers-disclaimer">
                  {data.disclaimer}
                </p>
              </>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="careers-closing">
          <div className="careers-container">
            <h2>{data.closingTitle}</h2>
            <p>{data.closingDescription}</p>

            <Link
              to="/contact"
              className="careers-button"
            >
              {data.closingButton}
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Careers;


