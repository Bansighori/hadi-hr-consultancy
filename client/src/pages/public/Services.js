import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";
import {
  ArrowRight,
  Users,
  BriefcaseBusiness,
  Globe2,
  Handshake,
  Plane,
  FileCheck2,
  Stamp,
  ShieldCheck,
  FileText,
  ClipboardCheck,
  MessageSquareText,
  UserCheck,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import "./Services.css";

const pageContent = {
  en: {
    eyebrow: "WHAT WE DO",
    title: "Recruitment & Visa Consultancy Solutions.",
    description:
      "Explore our recruitment, employment, visa consultancy and documentation support services.",
    heroButton: "Contact Our Team",

    sectionEyebrow: "OUR EXPERTISE",
    sectionTitle: "Our Services",
    sectionDescription:
      "We support candidates and businesses by understanding their requirements and discussing relevant services.",

    categories: [
      {
        title: "Recruitment & Employment",
        description:
          "Recruitment coordination and employment support for candidates and employers.",
        services: [
          {
            number: "01",
            title: "UAE Manpower Recruitment",
            description:
              "Recruitment coordination for businesses seeking suitable manpower for their workforce requirements in the UAE.",
            icon: Users,
          },
          {
            number: "02",
            title: "Direct Employment in UAE",
            description:
              "Guidance and coordination for candidates exploring direct employment opportunities in the UAE.",
            icon: BriefcaseBusiness,
          },
          {
            number: "03",
            title: "Direct Employment in Europe",
            description:
              "Support for candidates exploring employment opportunities in European markets, subject to eligibility and applicable requirements.",
            icon: Globe2,
          },
          {
            number: "04",
            title: "International Recruitment",
            description:
              "Recruitment support connecting employer requirements with relevant candidate profiles across markets.",
            icon: Handshake,
          },
        ],
      },
      {
        title: "Visit Visa Consultancy",
        description:
          "Consultancy and documentation support for individuals exploring visit visa options.",
        services: [
          {
            number: "05",
            title: "UAE Visit Visa",
            description:
              "Consultancy and guidance for individuals exploring UAE visit visa options and related requirements.",
            icon: Plane,
          },
          {
            number: "06",
            title: "Europe / Schengen Visit Visa",
            description:
              "Guidance on Schengen visit visa procedures, documentation and applicable requirements.",
            icon: Globe2,
          },
          {
            number: "07",
            title: "USA Visit Visa",
            description:
              "Consultancy support for individuals exploring USA visit visa applications and documentation.",
            icon: FileCheck2,
          },
          {
            number: "08",
            title: "Canada Visit Visa",
            description:
              "Guidance for individuals exploring Canadian visit visa options and application requirements.",
            icon: Globe2,
          },
          {
            number: "09",
            title: "Japan Visit Visa",
            description:
              "Consultancy and documentation guidance for individuals exploring Japan visit visa options.",
            icon: Plane,
          },
          {
            number: "10",
            title: "UK Visit Visa",
            description:
              "Guidance on UK visit visa documentation, procedures and applicable requirements.",
            icon: FileText,
          },
        ],
      },
      {
        title: "Additional Services",
        description:
          "Additional assistance with documentation, clearances and related procedures.",
        services: [
          {
            number: "11",
            title: "PRO Services",
            description:
              "Administrative and documentation coordination support for relevant business and government procedures.",
            icon: ClipboardCheck,
          },
          {
            number: "12",
            title: "Document Clearance",
            description:
              "Assistance with document-related procedures and coordination based on individual requirements.",
            icon: FileCheck2,
          },
          {
            number: "13",
            title: "UAE Fine Clearance",
            description:
              "Guidance and assistance with UAE fine clearance procedures, subject to applicable rules.",
            icon: ShieldCheck,
          },
          {
            number: "14",
            title: "White Passport Assistance",
            description:
              "Guidance regarding white passport-related procedures and applicable documentation requirements.",
            icon: Stamp,
          },
        ],
      },
    ],

    processEyebrow: "OUR APPROACH",
    processTitle: "How We Support Your Requirements",
    processDescription:
      "A structured approach helps us understand each enquiry and discuss suitable next steps.",

    steps: [
      {
        title: "Understand",
        description:
          "We begin by understanding your requirements and objectives.",
        icon: MessageSquareText,
      },
      {
        title: "Review",
        description:
          "Relevant information and requirements are reviewed.",
        icon: ClipboardCheck,
      },
      {
        title: "Coordinate",
        description:
          "We discuss relevant services and applicable requirements.",
        icon: Users,
      },
      {
        title: "Next Steps",
        description:
          "Applicable procedures and further steps are discussed.",
        icon: UserCheck,
      },
    ],

    note:
      "Services, eligibility, fees and timelines depend on the specific service and applicable requirements. Employment, visa issuance and visa approval are not guaranteed.",

    closingTitle: "Looking for Recruitment or Visa Support?",
    closingDescription:
      "Tell us what you need. Our team is ready to discuss your requirements.",
    closingButton: "Send an Enquiry",
  },

  ar: {
    eyebrow: "ماذا نقدم",
    title: "حلول التوظيف والاستشارات الخاصة بالتأشيرات.",
    description:
      "استكشف خدمات التوظيف والعمل واستشارات التأشيرات ودعم المستندات.",
    heroButton: "تواصل مع فريقنا",

    sectionEyebrow: "خبراتنا",
    sectionTitle: "خدماتنا",
    sectionDescription:
      "ندعم المرشحين والشركات من خلال فهم متطلباتهم ومناقشة الخدمات المناسبة.",

    categories: [
      {
        title: "التوظيف والعمل",
        description:
          "تنسيق عمليات التوظيف ودعم فرص العمل للمرشحين وأصحاب العمل.",
        services: [
          {
            number: "01",
            title: "توظيف القوى العاملة في الإمارات",
            description:
              "تنسيق عمليات التوظيف للشركات التي تبحث عن القوى العاملة المناسبة لاحتياجاتها في الإمارات.",
            icon: Users,
          },
          {
            number: "02",
            title: "التوظيف المباشر في الإمارات",
            description:
              "التوجيه والتنسيق للمرشحين الذين يستكشفون فرص العمل المباشر في الإمارات.",
            icon: BriefcaseBusiness,
          },
          {
            number: "03",
            title: "التوظيف المباشر في أوروبا",
            description:
              "دعم المرشحين في استكشاف فرص العمل في الأسواق الأوروبية وفق الأهلية والمتطلبات المعمول بها.",
            icon: Globe2,
          },
          {
            number: "04",
            title: "التوظيف الدولي",
            description:
              "دعم التوظيف من خلال ربط متطلبات أصحاب العمل بالمرشحين المناسبين عبر الأسواق.",
            icon: Handshake,
          },
        ],
      },
      {
        title: "استشارات تأشيرات الزيارة",
        description:
          "استشارات ودعم للمستندات للأفراد الذين يستكشفون خيارات تأشيرات الزيارة.",
        services: [
          {
            number: "05",
            title: "تأشيرة زيارة الإمارات",
            description:
              "استشارات وإرشادات للأفراد الذين يستكشفون خيارات تأشيرة زيارة الإمارات ومتطلباتها.",
            icon: Plane,
          },
          {
            number: "06",
            title: "تأشيرة زيارة أوروبا / شنغن",
            description:
              "إرشادات بشأن إجراءات تأشيرة شنغن والمستندات والمتطلبات المعمول بها.",
            icon: Globe2,
          },
          {
            number: "07",
            title: "تأشيرة زيارة الولايات المتحدة",
            description:
              "دعم استشاري للأفراد الذين يستكشفون طلبات تأشيرة زيارة الولايات المتحدة ومستنداتها.",
            icon: FileCheck2,
          },
          {
            number: "08",
            title: "تأشيرة زيارة كندا",
            description:
              "إرشادات للأفراد الذين يستكشفون خيارات تأشيرة زيارة كندا ومتطلبات التقديم.",
            icon: Globe2,
          },
          {
            number: "09",
            title: "تأشيرة زيارة اليابان",
            description:
              "استشارات وإرشادات بشأن المستندات للأفراد الذين يستكشفون خيارات تأشيرة زيارة اليابان.",
            icon: Plane,
          },
          {
            number: "10",
            title: "تأشيرة زيارة المملكة المتحدة",
            description:
              "إرشادات بشأن مستندات تأشيرة زيارة المملكة المتحدة وإجراءاتها ومتطلباتها.",
            icon: FileText,
          },
        ],
      },
      {
        title: "الخدمات الإضافية",
        description:
          "مساعدة إضافية في المستندات والتصاريح والإجراءات ذات الصلة.",
        services: [
          {
            number: "11",
            title: "خدمات PRO",
            description:
              "دعم تنسيق الإجراءات الإدارية والمستندات للمعاملات الحكومية والتجارية ذات الصلة.",
            icon: ClipboardCheck,
          },
          {
            number: "12",
            title: "تخليص المستندات",
            description:
              "المساعدة في إجراءات المستندات والتنسيق وفقاً للمتطلبات الفردية.",
            icon: FileCheck2,
          },
          {
            number: "13",
            title: "تسوية الغرامات في الإمارات",
            description:
              "إرشادات ومساعدة بشأن إجراءات تسوية الغرامات في الإمارات وفقاً للقواعد المعمول بها.",
            icon: ShieldCheck,
          },
          {
            number: "14",
            title: "المساعدة في جواز السفر الأبيض",
            description:
              "إرشادات بشأن إجراءات جواز السفر الأبيض ومتطلبات المستندات المعمول بها.",
            icon: Stamp,
          },
        ],
      },
    ],

    processEyebrow: "نهجنا",
    processTitle: "كيف ندعم متطلباتك",
    processDescription:
      "يساعدنا النهج المنظم على فهم كل استفسار ومناقشة الخطوات المناسبة.",

    steps: [
      {
        title: "الفهم",
        description:
          "نبدأ بفهم متطلباتك وأهدافك.",
        icon: MessageSquareText,
      },
      {
        title: "المراجعة",
        description:
          "نراجع المعلومات والمتطلبات ذات الصلة.",
        icon: ClipboardCheck,
      },
      {
        title: "التنسيق",
        description:
          "نناقش الخدمات المناسبة والمتطلبات المعمول بها.",
        icon: Users,
      },
      {
        title: "الخطوات التالية",
        description:
          "نناقش الإجراءات والخطوات الإضافية المناسبة.",
        icon: UserCheck,
      },
    ],

    note:
      "تعتمد الخدمات والأهلية والرسوم والجداول الزمنية على الخدمة والمتطلبات المعمول بها. لا يوجد ضمان للتوظيف أو إصدار التأشيرة أو الموافقة عليها.",

    closingTitle: "هل تبحث عن دعم في التوظيف أو التأشيرات؟",
    closingDescription:
      "أخبرنا باحتياجاتك، وفريقنا مستعد لمناقشة متطلباتك.",
    closingButton: "إرسال استفسار",
  },
};
const categoryLabels = {
  en: {
    "services-recruitment": "Recruitment & Employment",
    "services-uae-visa": "Visit Visa Consultancy",
    "services-international": "International Services",
    "services-additional": "Additional Services"
  },
  ar: {
    "services-recruitment": "التوظيف والعمل",
    "services-uae-visa": "استشارات تأشيرات الزيارة",
    "services-international": "الخدمات الدولية",
    "services-additional": "الخدمات الإضافية"
  }
};

const categoryDescriptions = {
  en: {
    "services-recruitment": "Recruitment coordination and employment support.",
    "services-uae-visa": "Consultancy and documentation support for visit visas.",
    "services-international": "International recruitment and related assistance.",
    "services-additional": "Documentation, clearances and additional assistance."
  },
  ar: {
    "services-recruitment": "تنسيق عمليات التوظيف ودعم فرص العمل.",
    "services-uae-visa": "استشارات ودعم المستندات لتأشيرات الزيارة.",
    "services-international": "التوظيف الدولي والمساعدة ذات الصلة.",
    "services-additional": "المستندات والتصاريح والمساعدة الإضافية."
  }
};

const ServicesPage = () => {
  const { language } = useContext(LanguageContext);

const isArabic = language === "ar";
const data = isArabic ? pageContent.ar : pageContent.en;

const [services, setServices] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/services/public");

      if (response.data.success) {
        setServices(response.data.data || []);
      } else {
        setError("Unable to load services.");
      }
    } catch (err) {
      console.error("Services fetch error:", err);
      setError(
        isArabic
          ? "تعذر تحميل الخدمات."
          : "Unable to load services. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchServices();
}, [language, isArabic]);

const groupedServices = Object.keys(
  categoryLabels[isArabic ? "ar" : "en"]
).map((category) => ({
  key: category,
  title: categoryLabels[isArabic ? "ar" : "en"][category],
  description:
    categoryDescriptions[isArabic ? "ar" : "en"][category],
  services: services.filter((service) => service.category === category)
})).filter((category) => category.services.length > 0);

const getServiceImage = (imagePath) => {
  if (!imagePath) return null;

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const apiUrl =
    process.env.REACT_APP_API_URL || "http://localhost:5000/api";

  const serverUrl = apiUrl.replace(/\/api\/?$/, "");

  return `${serverUrl}/${imagePath.replace(/^\/+/, "")}`;
};

  return (
    <div className="services-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>
        {/* HERO */}
        <section className="services-page-hero">
          <div className="services-page-hero-overlay" />

          <motion.div
            className="services-page-container services-page-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="services-page-eyebrow">
              {data.eyebrow}
            </span>

            <h1>{data.title}</h1>

            <p>{data.description}</p>

  
          </motion.div>
        </section>

        {/* SERVICES */}
        <section className="services-page-section">
          <div className="services-page-container">
            <motion.div
              className="services-page-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="services-page-section-eyebrow">
                {data.sectionEyebrow}
              </span>

              <h2>{data.sectionTitle}</h2>
              <p>{data.sectionDescription}</p>
            </motion.div>

            {loading ? (
  <div className="services-loading">
    {isArabic ? "جاري تحميل الخدمات..." : "Loading services..."}
  </div>
) : error ? (
  <div className="services-error">{error}</div>
) : groupedServices.length === 0 ? (
  <div className="services-empty">
    {isArabic
      ? "لا توجد خدمات منشورة حالياً."
      : "No published services available currently."}
  </div>
) : (
  groupedServices.map((category, categoryIndex) => (
    <div className="services-category" key={category.key}>
      <motion.div
        className="services-category-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="services-page-section-eyebrow">
          {isArabic
            ? `المجموعة ${categoryIndex + 1}`
            : `CATEGORY 0${categoryIndex + 1}`}
        </span>

        <h2>{category.title}</h2>
        <p>{category.description}</p>
      </motion.div>

      <div className="services-page-grid">
        {category.services.map((service, index) => (
          <motion.article
            className="services-page-card"
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: (index % 3) * 0.08
            }}
            whileHover={{ y: -8 }}
          >
            {service.image_path && (
              <div className="services-page-card-image">
                <img
                  src={getServiceImage(service.image_path)}
                  alt={service.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="services-page-card-top">
              <span className="services-page-number">
                {String(service.display_order || index + 1).padStart(2, "0")}
              </span>

              <span className="services-page-icon">
                <BriefcaseBusiness size={27} strokeWidth={1.6} />
              </span>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="services-page-card-actions">
  <Link
    to={`/services/${service.id}`}
    className="services-page-learn-link"
  >
    {isArabic ? "اعرف المزيد" : "Learn More"}
    <ArrowRight size={16} />
  </Link>

  <Link
    to="/contact"
    className="services-page-card-link"
  >
    {isArabic ? "تواصل معنا" : "Contact Us"}
    <ArrowRight size={16} />
  </Link>
</div>
          </motion.article>
        ))}
      </div>
    </div>
  ))
)}
          </div>
        </section>

        {/* PROCESS */}
        <section className="services-page-process">
          <div className="services-page-container">
            <motion.div
              className="services-page-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="services-page-section-eyebrow">
                {data.processEyebrow}
              </span>

              <h2>{data.processTitle}</h2>
              <p>{data.processDescription}</p>
            </motion.div>

            <div className="services-page-steps">
              {data.steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.article
                    className="services-page-step"
                    key={step.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                  >
                    <span className="services-page-step-icon">
                      <Icon size={24} />
                    </span>

                    <span className="services-page-step-number">
                      0{index + 1}
                    </span>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <p className="services-page-note">
              {data.note}
            </p>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="services-page-closing">
          <div className="services-page-container">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>{data.closingTitle}</h2>
              <p>{data.closingDescription}</p>

              <Link
                to="/contact"
                className="services-page-button"
              >
                {data.closingButton}
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default ServicesPage;
