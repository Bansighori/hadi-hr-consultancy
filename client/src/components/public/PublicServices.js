
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Globe2,
  Users,
  Plane,
  FileCheck2,
  Stamp,
  ShieldCheck,
  ClipboardCheck,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import "./PublicServices.css";

const categories = {
  en: [
    {
      key: "recruitment",
      title: "Recruitment & Employment",
      description:
        "Connecting ambitious professionals with meaningful opportunities across international markets.",
      number: "01",
      tag: "GLOBAL CAREERS",
    },
    {
      key: "visas",
      title: "Visit Visa Consultancy",
      description:
        "Clear guidance and documentation support for journeys across the world.",
      number: "02",
      tag: "TRAVEL WITH CONFIDENCE",
    },
    {
      key: "additional",
      title: "Professional Assistance",
      description:
        "Practical documentation, clearance and administrative support when it matters.",
      number: "03",
      tag: "PERSONAL SUPPORT",
    },
  ],
  ar: [
    {
      key: "recruitment",
      title: "التوظيف والعمل",
      description: "ربط المهنيين الطموحين بالفرص المناسبة في الأسواق الدولية.",
      number: "01",
      tag: "المهن العالمية",
    },
    {
      key: "visas",
      title: "استشارات تأشيرات الزيارة",
      description: "إرشادات واضحة ودعم للمستندات للرحلات حول العالم.",
      number: "02",
      tag: "سافر بثقة",
    },
    {
      key: "additional",
      title: "المساعدة المهنية",
      description: "دعم عملي للمستندات والتصاريح والإجراءات الإدارية.",
      number: "03",
      tag: "دعم شخصي",
    },
  ],
};

const getPublicSection = (service) => {
  const category = service.category || "";
  const title = (service.title || "").toLowerCase();

  if (category === "services-additional") return "additional";
  if (category === "services-uae-visa") return "visas";

  if (category === "services-international") {
    const visaKeywords = ["visa", "visit", "schengen", "renewal"];

    return visaKeywords.some((word) => title.includes(word))
      ? "visas"
      : "recruitment";
  }

  if (category === "services-recruitment") return "recruitment";

  return null;
};

const getServiceIcon = (service) => {
  const title = (service.title || "").toLowerCase();

  if (title.includes("visa") || title.includes("visit")) return Plane;
  if (title.includes("document")) return FileCheck2;
  if (title.includes("clearance") || title.includes("fine")) return ShieldCheck;
  if (title.includes("passport")) return Stamp;
  if (title.includes("pro service")) return ClipboardCheck;
  if (title.includes("international") || title.includes("europe")) return Globe2;
  if (title.includes("employment")) return BriefcaseBusiness;
  if (title.includes("consultant")) return Building2;

  return Users;
};

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const PublicServices = () => {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  const currentCategories = isArabic ? categories.ar : categories.en;

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/services/public");

        if (active && response.data.success) {
          setServices(response.data.data || []);
        }
      } catch (err) {
        console.error("Home services error:", err);

        if (active) {
          setError(
            isArabic
              ? "تعذر تحميل الخدمات."
              : "Unable to load services."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchServices();

    return () => {
      active = false;
    };
  }, [language, isArabic]);

  const getServiceImage = (imagePath) => {
    if (!imagePath) return "";

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    const apiUrl =
      process.env.REACT_APP_API_URL || "http://localhost:5000/api";

    const serverUrl = apiUrl.replace(/\/api\/?$/, "");

    return `${serverUrl}/${imagePath.replace(/^\/+/, "")}`;
  };

  const groupedServices = currentCategories.map((category) => ({
    ...category,
    services: services
      .filter((service) => getPublicSection(service) === category.key)
      .sort(
        (a, b) =>
          Number(a.display_order || 0) -
          Number(b.display_order || 0)
      ),
  }));

  return (
    <section
      className={`public-services ${isArabic ? "services-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="services"
    >
      {/* Animated atmosphere */}
      <div className="services-atmosphere" aria-hidden="true">
        <div className="services-glow services-glow-one" />
        <div className="services-glow services-glow-two" />
        <div className="services-glow services-glow-three" />

        <div className="services-grid-lines" />
        <div className="services-orbit services-orbit-one" />
        <div className="services-orbit services-orbit-two" />

        <div className="services-particles">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              style={{
                "--particle-index": index,
                "--particle-x": `${(index * 37) % 100}%`,
                "--particle-delay": `${(index % 7) * -1.8}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="public-services-container">
        {/* Intro */}
        <motion.div
          className="services-intro"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="services-intro-left">
            <span className="services-eyebrow">
              <span className="services-eyebrow-line" />
              {isArabic ? "حلولنا وخدماتنا" : "WHAT WE BRING TO YOU"}
            </span>

            <h2>
              {isArabic ? (
                <>
                  فرص عالمية.
                  <span> حلول احترافية.</span>
                </>
              ) : (
                <>
                  Beyond Borders.
                  <span> Beyond Expectations.</span>
                </>
              )}
            </h2>

            <p>
              {isArabic
                ? "نقدم خدمات التوظيف والاستشارات والدعم المهني لمساعدتك على اتخاذ خطوتك التالية بثقة."
                : "From international recruitment to visa consultancy, we help people and businesses move forward with confidence."}
            </p>
          </div>

          <div className="services-intro-side">
            <div className="services-globe-mark">
              <Globe2 size={42} strokeWidth={1} />
              <span className="globe-ring globe-ring-a" />
              <span className="globe-ring globe-ring-b" />
            </div>

            <div className="services-intro-side-text">
              <span>{isArabic ? "رؤيتنا" : "OUR APPROACH"}</span>
              <strong>
                {isArabic
                  ? "ربط الفرص بالعالم"
                  : "Connecting people to possibilities"}
              </strong>
            </div>
          </div>
        </motion.div>

        {/* Moving information strip */}
        <div className="services-marquee" aria-hidden="true">
          <div className="services-marquee-track">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="services-marquee-group" key={index}>
                <span>GLOBAL RECRUITMENT</span>
                <Sparkles size={15} />
                <span>INTERNATIONAL OPPORTUNITIES</span>
                <Sparkles size={15} />
                <span>PROFESSIONAL CONSULTANCY</span>
                <Sparkles size={15} />
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic service categories */}
        {loading ? (
          <div className="services-status">
            <span className="services-loader" />
            {isArabic ? "جاري تحميل الخدمات..." : "Preparing our services..."}
          </div>
        ) : error ? (
          <div className="services-status services-status-error">{error}</div>
        ) : services.length === 0 ? (
          <div className="services-status">
            {isArabic
              ? "لا توجد خدمات منشورة حالياً."
              : "No published services available."}
          </div>
        ) : (
          <div className="services-experience">
            {groupedServices.map((category, categoryIndex) => {
              if (category.services.length === 0) return null;

              return (
                <section
                  className="services-experience-group"
                  key={category.key}
                >
                  <motion.div
                    className="services-category-intro"
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <div className="services-category-index">
                      <span>{category.number}</span>
                      <i />
                      <span>{category.tag}</span>
                    </div>

                    <div className="services-category-title-row">
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>
                  </motion.div>

                  <div className="services-feature-grid">
                    {category.services.map((service, index) => {
                      const Icon = getServiceIcon(service);

                      return (
                        <motion.article
                          className={`service-feature-card ${
                            index === 0 ? "service-feature-primary" : ""
                          }`}
                          key={service.id}
                          initial={{
                            opacity: 0,
                            y: 55,
                            scale: 0.97,
                          }}
                          whileInView={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }}
                          viewport={{ once: true, amount: 0.12 }}
                          transition={{
                            duration: 0.75,
                            delay: Math.min(index * 0.1, 0.3),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{
                            y: -9,
                            transition: { duration: 0.3 },
                          }}
                        >
                          <div className="service-feature-image">
                            {service.image_path ? (
                              <img
                                src={getServiceImage(service.image_path)}
                                alt={service.title}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            ) : (
                              <div className="service-image-fallback">
                                <Icon size={70} strokeWidth={0.8} />
                              </div>
                            )}
                          </div>

                          <div className="service-feature-shade" />

                          <div className="service-feature-top">
                            <span>
                              {String(
                                service.display_order || index + 1
                              ).padStart(2, "0")}
                            </span>

                            <div className="service-feature-icon">
                              <Icon size={23} strokeWidth={1.5} />
                            </div>
                          </div>

                          <div className="service-feature-content">
                            <span className="service-feature-label">
                              {category.tag}
                            </span>

                            <h4>{service.title}</h4>

                            <p>
                              {service.description ||
                                (isArabic
                                  ? "تواصل معنا لمعرفة المزيد."
                                  : "Contact our team to learn more.")}
                            </p>

                            <Link
                              to="/services"
                              className="service-feature-link"
                            >
                              <span>
                                {isArabic ? "اكتشف الخدمة" : "Discover Service"}
                              </span>
                              <MoveUpRight size={18} />
                            </Link>
                          </div>

                          <div className="service-card-corner" />
                        </motion.article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Bottom call to action */}
        <motion.div
          className="services-bottom-banner"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="services-bottom-decoration">
            <Globe2 size={90} strokeWidth={0.7} />
          </div>

          <div>
            <span>
              {isArabic ? "خطوتك التالية تبدأ هنا" : "YOUR NEXT CHAPTER STARTS HERE"}
            </span>

            <h3>
              {isArabic
                ? "دعنا نساعدك في الوصول إلى فرصتك التالية."
                : "Ready to explore your next opportunity?"}
            </h3>
          </div>

          <Link to="/contact" className="services-bottom-button">
            {isArabic ? "تواصل معنا" : "Let's Talk"}
            <ArrowUpRight size={19} />
          </Link>
        </motion.div>

        <p className="services-disclaimer">
          {isArabic
            ? "التوظيف غير مضمون. يعتمد التوظيف على تأكيد صاحب العمل للشاغر."
            : "Employment is not guaranteed. Recruitment depends on the employer confirming a vacancy."}
        </p>
      </div>
    </section>
  );
};

export default PublicServices;
