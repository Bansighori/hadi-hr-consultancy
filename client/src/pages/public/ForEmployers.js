import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  BriefcaseBusiness,
  Globe2,
  Send,
  User,
  Mail,
  Phone,
  MapPin,
  FileCheck
} from "lucide-react";

import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";
import { LanguageContext } from "../../context/LanguageContext";
import "./ForEmployers.css";
import api from "../../services/api";

const translations = {
  en: {
    eyebrow: "FOR EMPLOYERS",
    heroTitle: "Build Your Workforce With the Right Talent",
    heroDescription:
      "Tell us about your company's recruitment requirements and workforce needs. Let's discuss how we can support your hiring objectives.",
    servicesEyebrow: "RECRUITMENT SUPPORT",
    servicesTitle: "How We Can Support Your Hiring Needs",
    servicesDescription:
      "Share your requirements to start a discussion about recruitment support.",
    services: [
      {
        title: "Recruitment Support",
        description:
          "Share your staffing requirements and the positions you need to fill."
      },
      {
        title: "Workforce Requirements",
        description:
          "Tell us about your workforce needs, job roles and experience criteria."
      },
      {
        title: "International Recruitment",
        description:
          "Discuss your interest in recruitment for international workforce requirements."
      },
      {
        title: "Hiring Coordination",
        description:
          "Share your hiring expectations and recruitment requirements with our team."
      }
    ],
    enquiryEyebrow: "BUSINESS ENQUIRY",
    enquiryTitle: "Tell Us About Your Hiring Requirements",
    enquiryDescription:
      "Complete the form with your company and recruitment details. This information will help us understand your workforce requirements.",
    points: [
      "Share your company information.",
      "Describe your staffing requirements.",
      "Tell us about the positions you need to fill."
    ],
    formTitle: "Employer Enquiry Form",
    requiredNote: "Fields marked with * are required.",
    companyName: "Company Name",
    companyPlaceholder: "Enter company name",
    contactPerson: "Contact Person",
    contactPlaceholder: "Enter contact person's name",
    email: "Email Address",
    emailPlaceholder: "Enter email",
    phone: "Phone Number",
    phonePlaceholder: "Enter phone",
    location: "Company Location",
    locationPlaceholder: "City, Country",
    industry: "Industry",
    selectIndustry: "Select industry",
    industries: [
      "Construction",
      "Hospitality",
      "Healthcare",
      "Logistics",
      "Manufacturing",
      "Retail",
      "Other"
    ],
    positions: "Number of Positions",
    positionsPlaceholder: "e.g. 10",
    requirements: "Recruitment Requirements",
    requirementsPlaceholder:
      "Describe job roles, skills, experience and other requirements...",
    submit: "Submit Employer Enquiry",
    submitting: "Submitting...",
    privacy:
      "Your company information will be submitted securely for review by our recruitment team.",
    success:
      "Your employer enquiry has been submitted successfully. Our team will contact you.",
    unable: "Unable to submit your enquiry.",
    error: "Something went wrong. Please try again later."
  },

  ar: {
    eyebrow: "لأصحاب العمل",
    heroTitle: "ابنِ فريق عملك مع المواهب المناسبة",
    heroDescription:
      "أخبرنا عن متطلبات التوظيف واحتياجات القوى العاملة في شركتك. دعنا نناقش كيف يمكننا دعم أهداف التوظيف الخاصة بك.",
    servicesEyebrow: "دعم التوظيف",
    servicesTitle: "كيف يمكننا دعم احتياجات التوظيف لديك؟",
    servicesDescription:
      "شارك متطلباتك لبدء مناقشة حول خدمات دعم التوظيف.",
    services: [
      {
        title: "دعم التوظيف",
        description: "شارك احتياجات التوظيف والوظائف التي ترغب في شغلها."
      },
      {
        title: "احتياجات القوى العاملة",
        description:
          "أخبرنا عن احتياجات القوى العاملة والمسميات الوظيفية والخبرات المطلوبة."
      },
      {
        title: "التوظيف الدولي",
        description: "ناقش معنا احتياجاتك المتعلقة بتوظيف الكوادر الدولية."
      },
      {
        title: "تنسيق التوظيف",
        description: "شارك توقعاتك ومتطلبات التوظيف مع فريقنا."
      }
    ],
    enquiryEyebrow: "استفسار تجاري",
    enquiryTitle: "أخبرنا عن متطلبات التوظيف لديك",
    enquiryDescription:
      "أكمل النموذج ببيانات شركتك ومتطلبات التوظيف. ستساعدنا هذه المعلومات على فهم احتياجات القوى العاملة لديك.",
    points: [
      "شارك معلومات شركتك.",
      "صف متطلبات التوظيف لديك.",
      "أخبرنا عن الوظائف التي تحتاج إلى شغلها."
    ],
    formTitle: "نموذج استفسار أصحاب العمل",
    requiredNote: "الحقول التي تحمل علامة * مطلوبة.",
    companyName: "اسم الشركة",
    companyPlaceholder: "أدخل اسم الشركة",
    contactPerson: "الشخص المسؤول",
    contactPlaceholder: "أدخل اسم الشخص المسؤول",
    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل البريد الإلكتروني",
    phone: "رقم الهاتف",
    phonePlaceholder: "أدخل رقم الهاتف",
    location: "موقع الشركة",
    locationPlaceholder: "المدينة، الدولة",
    industry: "القطاع",
    selectIndustry: "اختر القطاع",
    industries: [
      "البناء والتشييد",
      "الضيافة",
      "الرعاية الصحية",
      "الخدمات اللوجستية",
      "التصنيع",
      "البيع بالتجزئة",
      "أخرى"
    ],
    positions: "عدد الوظائف",
    positionsPlaceholder: "مثال: 10",
    requirements: "متطلبات التوظيف",
    requirementsPlaceholder:
      "صف الوظائف والمهارات والخبرات والمتطلبات الأخرى...",
    submit: "إرسال استفسار التوظيف",
    submitting: "جارٍ الإرسال...",
    privacy:
      "سيتم إرسال معلومات شركتك بشكل آمن إلى فريق التوظيف لدينا للمراجعة.",
    success:
      "تم إرسال استفسارك بنجاح. سيتواصل معك فريقنا قريباً.",
    unable: "تعذر إرسال استفسارك.",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً."
  }
};

const ForEmployers = () => {
  const { language } = useContext(LanguageContext);
  const t = translations[language] || translations.en;
  const isArabic = language === "ar";

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    location: "",
    industry: "",
    positions: "",
    requirements: ""
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const industries = [
    {
      value: "Construction",
      label: t.industries[0]
    },
    {
      value: "Hospitality",
      label: t.industries[1]
    },
    {
      value: "Healthcare",
      label: t.industries[2]
    },
    {
      value: "Logistics",
      label: t.industries[3]
    },
    {
      value: "Manufacturing",
      label: t.industries[4]
    },
    {
      value: "Retail",
      label: t.industries[5]
    },
    {
      value: "Other",
      label: t.industries[6]
    }
  ];

  const icons = [
    <Users size={25} />,
    <BriefcaseBusiness size={25} />,
    <Globe2 size={25} />,
    <FileCheck size={25} />
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("");
    setIsSuccess(false);

    const positions = Number.parseInt(formData.positions, 10);

    if (!Number.isInteger(positions) || positions < 1) {
      setStatus(t.error);
      return;
    }

    const payload = {
      company_name: formData.companyName.trim(),
      contact_person: formData.contactPerson.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company_location: formData.location.trim(),
      industry: formData.industry,
      number_of_positions: positions,
      recruitment_requirements: formData.requirements.trim()
    };

    try {
      setIsSubmitting(true);

      const response = await api.post(
        "/employer-enquiries",
        payload
      );

      if (response.data.success) {
        setIsSuccess(true);
        setStatus(t.success);

        setFormData({
          companyName: "",
          contactPerson: "",
          email: "",
          phone: "",
          location: "",
          industry: "",
          positions: "",
          requirements: ""
        });
      } else {
        setStatus(response.data.message || t.unable);
      }
    } catch (error) {
      console.error("Employer enquiry error:", error);

      setStatus(
        error.response?.data?.message || t.error
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="for-employers-page">
      <PublicHeader />

      <main
        dir={isArabic ? "rtl" : "ltr"}
        className={isArabic ? "employers-arabic" : ""}
      >
        {/* HERO */}
        <section className="employers-hero">
          <div className="employers-container">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="employers-eyebrow">
                {t.eyebrow}
              </span>

              <h1>{t.heroTitle}</h1>

              <p>{t.heroDescription}</p>
            </motion.div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="employers-services">
          <div className="employers-container">
            <div className="employers-section-heading">
              <span>{t.servicesEyebrow}</span>
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesDescription}</p>
            </div>

            <div className="employers-service-grid">
              {t.services.map((item, index) => (
                <motion.div
                  className="employers-service-card"
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1
                  }}
                >
                  <div className="employers-service-icon">
                    {icons[index]}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ENQUIRY FORM */}
        <section className="employers-enquiry-section">
          <div className="employers-container employers-enquiry-layout">
            <div className="employers-enquiry-content">
              <span className="employers-section-eyebrow">
                {t.enquiryEyebrow}
              </span>

              <h2>{t.enquiryTitle}</h2>
              <p>{t.enquiryDescription}</p>

              <div className="employers-enquiry-points">
                {t.points.map((point, index) => (
                  <div key={index}>
                    {index === 0 && <Building2 size={20} />}
                    {index === 1 && <Users size={20} />}
                    {index === 2 && <BriefcaseBusiness size={20} />}
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              className="employers-form-card"
              initial={{ opacity: 0, x: isArabic ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="employers-form-heading">
                <h2>{t.formTitle}</h2>
                <p>{t.requiredNote}</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="employers-form-field">
                  <label htmlFor="company-name">
                    {t.companyName} *
                  </label>

                  <div className="employers-input">
                    <Building2 size={17} />

                    <input
                      id="company-name"
                      name="companyName"
                      type="text"
                      placeholder={t.companyPlaceholder}
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="employers-form-field">
                  <label htmlFor="contact-person">
                    {t.contactPerson} *
                  </label>

                  <div className="employers-input">
                    <User size={17} />

                    <input
                      id="contact-person"
                      name="contactPerson"
                      type="text"
                      placeholder={t.contactPlaceholder}
                      value={formData.contactPerson}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="employers-two-columns">
                  <div className="employers-form-field">
                    <label htmlFor="employer-email">
                      {t.email} *
                    </label>

                    <div className="employers-input">
                      <Mail size={17} />

                      <input
                        id="employer-email"
                        name="email"
                        type="email"
                        placeholder={t.emailPlaceholder}
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="employers-form-field">
                    <label htmlFor="employer-phone">
                      {t.phone} *
                    </label>

                    <div className="employers-input">
                      <Phone size={17} />

                      <input
                        id="employer-phone"
                        name="phone"
                        type="tel"
                        placeholder={t.phonePlaceholder}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="employers-form-field">
                  <label htmlFor="employer-location">
                    {t.location} *
                  </label>

                  <div className="employers-input">
                    <MapPin size={17} />

                    <input
                      id="employer-location"
                      name="location"
                      type="text"
                      placeholder={t.locationPlaceholder}
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="employers-two-columns">
                  <div className="employers-form-field">
                    <label htmlFor="industry">
                      {t.industry} *
                    </label>

                    <select
                      id="industry"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        {t.selectIndustry}
                      </option>

                      {industries.map((industry) => (
                        <option
                          key={industry.value}
                          value={industry.value}
                        >
                          {industry.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="employers-form-field">
                    <label htmlFor="positions">
                      {t.positions} *
                    </label>

                    <input
                      id="positions"
                      name="positions"
                      type="number"
                      min="1"
                      step="1"
                      placeholder={t.positionsPlaceholder}
                      value={formData.positions}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="employers-form-field">
                  <label htmlFor="requirements">
                    {t.requirements} *
                  </label>

                  <textarea
                    id="requirements"
                    name="requirements"
                    rows="5"
                    placeholder={t.requirementsPlaceholder}
                    value={formData.requirements}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status && (
                  <div
                    className={`employers-status ${
                      isSuccess ? "success" : "error"
                    }`}
                    role="status"
                  >
                    {status}
                  </div>
                )}

                <button
                  type="submit"
                  className="employers-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t.submitting : t.submit}
                  {!isSubmitting && <Send size={16} />}
                </button>

                <p className="employers-privacy">
                  {t.privacy}
                </p>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default ForEmployers;