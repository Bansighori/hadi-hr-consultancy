import React, {
  useState,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { motion } from "framer-motion";

import {
  BriefcaseBusiness,
  Globe2,
  FileCheck,
  Users,
  Send,
  User,
} from "lucide-react";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { Country } from "country-state-city";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import api from "../../services/api";

import "./ForEmployees.css";

/* =========================================
   TRANSLATIONS
========================================= */

const translations = {
  en: {
    eyebrow: "FOR JOB SEEKERS",
    heroTitle: "Take the Next Step in Your Career",
    heroDescription:
      "Tell us about your skills and career goals. Explore recruitment opportunities and take your next professional step.",

    benefitsEyebrow: "HOW WE CAN HELP",
    benefitsTitle: "Supporting Your Career Journey",
    benefitsDescription:
      "We welcome enquiries from candidates interested in recruitment and employment opportunities.",

    careerOpportunities: "Career Opportunities",
    careerDescription:
      "Explore job opportunities that align with your skills and experience.",

    internationalOpportunities: "International Opportunities",
    internationalDescription:
      "Share your interest in exploring employment opportunities abroad.",

    applicationGuidance: "Application Guidance",
    applicationDescription:
      "Get information about recruitment processes and application requirements.",

    candidateSupport: "Candidate Support",
    candidateDescription:
      "Share your career requirements and receive relevant guidance.",

    enquiryEyebrow: "CANDIDATE ENQUIRY",
    enquiryTitle: "Tell Us About Your Career Goals",
    enquiryDescription:
      "Complete the enquiry form with accurate information. This will help the recruitment team understand your interests and requirements.",

    pointOne: "Share your professional profile.",
    pointTwo: "Tell us your preferred work destination.",
    pointThree: "Describe the type of role you are seeking.",

    formTitle: "Employee Enquiry Form",
    requiredNote: "Fields marked with * are required.",

    fullName: "Full Name",
    namePlaceholder: "Enter your full name",

    email: "Email Address",
    emailPlaceholder: "Enter your email",

    country: "Preferred Country",
    countryPlaceholder: "Search country...",

    phone: "Phone / WhatsApp Number",
    phonePlaceholder: "Enter your phone number",
    phoneHint: "Select a country code and enter your phone number.",

    preferredJob: "Preferred Job Role",
    jobPlaceholder: "Enter desired job role",

    resume: "Upload Resume",
    resumeHint: "PDF, DOC or DOCX. Maximum size: 5 MB.",

    additionalInfo: "Additional Information",
    messagePlaceholder:
      "Tell us about your skills and requirements...",

    submit: "Submit Enquiry",
    submitting: "Submitting...",

    privacy:
      "Your information will be securely submitted to our recruitment enquiry system for review by our team.",

    success:
      "Your enquiry has been submitted successfully! Our recruitment team will review it.",

    submitError: "Unable to submit your enquiry.",
    generalError: "Something went wrong. Please try again later.",

    invalidCountry: "Please select your preferred country.",
    invalidJob: "Please enter your preferred job role.",
    invalidName: "Please enter your full name.",
    invalidEmail: "Please enter a valid email address.",
    invalidResume: "Only PDF, DOC and DOCX resumes are allowed.",
    largeResume: "Resume size must not exceed 5 MB.",
  },

  ar: {
    eyebrow: "للباحثين عن عمل",
    heroTitle: "اتخذ الخطوة التالية في مسيرتك المهنية",
    heroDescription:
      "أخبرنا عن مهاراتك وأهدافك المهنية واكتشف فرص التوظيف المناسبة لك.",

    benefitsEyebrow: "كيف يمكننا مساعدتك",
    benefitsTitle: "ندعم رحلتك المهنية",
    benefitsDescription:
      "نرحب باستفسارات المرشحين المهتمين بفرص التوظيف والعمل.",

    careerOpportunities: "الفرص المهنية",
    careerDescription:
      "اكتشف فرص العمل التي تتناسب مع مهاراتك.",

    internationalOpportunities: "الفرص الدولية",
    internationalDescription:
      "شاركنا اهتمامك باستكشاف فرص العمل في الخارج.",

    applicationGuidance: "إرشادات التقديم",
    applicationDescription:
      "احصل على معلومات حول إجراءات التوظيف ومتطلبات التقديم.",

    candidateSupport: "دعم المرشحين",
    candidateDescription:
      "شاركنا متطلباتك المهنية واحصل على الإرشادات المناسبة.",

    enquiryEyebrow: "استفسارات المرشحين",
    enquiryTitle: "أخبرنا عن أهدافك المهنية",
    enquiryDescription:
      "يرجى إكمال نموذج الاستفسار بمعلومات دقيقة لمساعدة فريق التوظيف على فهم اهتماماتك ومتطلباتك.",

    pointOne: "شاركنا ملفك المهني.",
    pointTwo: "أخبرنا عن وجهة العمل المفضلة لديك.",
    pointThree: "صف نوع الوظيفة التي تبحث عنها.",

    formTitle: "نموذج استفسار الموظفين",
    requiredNote: "الحقول التي تحمل علامة * مطلوبة.",

    fullName: "الاسم الكامل",
    namePlaceholder: "أدخل اسمك الكامل",

    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",

    country: "الدولة المفضلة",
    countryPlaceholder: "ابحث عن دولة...",

    phone: "رقم الهاتف / واتساب",
    phonePlaceholder: "أدخل رقم هاتفك",
    phoneHint: "اختر رمز الدولة وأدخل رقم هاتفك.",

    preferredJob: "الوظيفة المفضلة",
    jobPlaceholder: "أدخل المسمى الوظيفي المطلوب",

    resume: "تحميل السيرة الذاتية",
    resumeHint: "PDF أو DOC أو DOCX. الحد الأقصى للحجم: 5 ميجابايت.",

    additionalInfo: "معلومات إضافية",
    messagePlaceholder: "أخبرنا عن مهاراتك ومتطلباتك...",

    submit: "إرسال الاستفسار",
    submitting: "جارٍ الإرسال...",

    privacy:
      "سيتم إرسال معلوماتك بشكل آمن إلى نظام استفسارات التوظيف لمراجعتها من قبل فريقنا.",

    success:
      "تم إرسال استفسارك بنجاح! سيقوم فريق التوظيف لدينا بمراجعته.",

    submitError: "تعذر إرسال استفسارك.",
    generalError: "حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً.",

    invalidCountry: "يرجى اختيار الدولة المفضلة.",
    invalidJob: "يرجى إدخال الوظيفة المفضلة.",
    invalidName: "يرجى إدخال الاسم الكامل.",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    invalidResume: "يسمح فقط بملفات PDF وDOC وDOCX.",
    largeResume: "يجب ألا يتجاوز حجم السيرة الذاتية 5 ميجابايت.",
  },
};

/* =========================================
   COUNTRY PRIORITY
========================================= */

const priorityCountries = ["AE", "IN", "GB", "US", "CA", "JP"];

/* =========================================
   COUNTRY FLAG HELPER

   Generate emoji directly from ISO code.
   Do not show AE / IN / GB text.
========================================= */

const getFlagEmoji = (countryCode) => {
  if (!countryCode || countryCode.length !== 2) {
    return "🌍";
  }

  return String.fromCodePoint(
    ...countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt(0))
  );
};

/* =========================================
   SEARCHABLE PREFERRED COUNTRY
========================================= */

function CountryDropdown({ value, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const countries = useMemo(() => {
    return Country.getAllCountries().sort((a, b) => {
      const aIndex = priorityCountries.indexOf(a.isoCode);
      const bIndex = priorityCountries.indexOf(b.isoCode);

      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      }

      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;

      return a.name.localeCompare(b.name);
    });
  }, []);

  const selectedCountry =
    countries.find((country) => country.name === value) ||
    countries.find((country) => country.isoCode === "AE");

  const filteredCountries = countries.filter((country) =>
    `${country.name} ${country.isoCode}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  // Close dropdown when clicking outside.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // Focus search input when dropdown opens.
  useEffect(() => {
    if (isOpen) {
      searchRef.current?.focus();
    }
  }, [isOpen]);

  const handleSelect = (country) => {
    onChange(country.name);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div
      className="employees-country-picker"
      ref={dropdownRef}
    >
      {/* SELECTED COUNTRY */}
      <button
        type="button"
        className="employees-country-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="employees-country-selected">
          <span className="employees-country-flag">
            {getFlagEmoji(selectedCountry?.isoCode)}
          </span>

          <span>
            {selectedCountry?.name || placeholder}
          </span>
        </span>

        <span
          className={`employees-country-arrow ${
            isOpen ? "open" : ""
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* COUNTRY DROPDOWN */}
      {isOpen && (
        <div className="employees-country-menu">
          {/* SEARCH */}
          <div className="employees-country-search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="employees-country-search"
              placeholder={placeholder}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
              aria-label={placeholder}
            />
          </div>

          {/* COUNTRY OPTIONS */}
          <div
            className="employees-country-options"
            role="listbox"
            aria-label="Country list"
          >
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.isoCode}
                  type="button"
                  role="option"
                  aria-selected={value === country.name}
                  className={`employees-country-option ${
                    value === country.name ? "selected" : ""
                  }`}
                  onClick={() => handleSelect(country)}
                >
                  <span className="employees-country-flag">
                    {getFlagEmoji(country.isoCode)}
                  </span>

                  <span>{country.name}</span>
                </button>
              ))
            ) : (
              <div className="employees-country-empty">
                No country found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================
   FOR EMPLOYEES PAGE
========================================= */

const ForEmployees = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const t = translations[language] || translations.en;

  /* =========================================
     FORM STATE
  ========================================= */

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "+971",
    preferredCountry: "United Arab Emirates",
    preferredJob: "",
    additionalInfo: "",
  });

  const [phoneCountry, setPhoneCountry] = useState("ae");

  const [resume, setResume] = useState(null);
  const resumeRef = useRef(null);

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  /* =========================================
     COUNTRY DATA
  ========================================= */

  const allCountries = useMemo(
    () => Country.getAllCountries(),
    []
  );

  const phoneCountryData = useMemo(() => {
    return allCountries.find(
      (country) =>
        country.isoCode.toLowerCase() === phoneCountry
    );
  }, [allCountries, phoneCountry]);

  const phoneDialCode = String(
    phoneCountryData?.phonecode || "971"
  ).replace(/\D/g, "");

  /* =========================================
     GENERAL INPUT CHANGE
  ========================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
  };

  /* =========================================
     PHONE INPUT CHANGE

     Phone country is independent from
     Preferred Country.
  ========================================= */

  const handlePhoneChange = (value, countryData) => {
    const digits = String(value || "").replace(/\D/g, "");

    if (countryData?.countryCode) {
      setPhoneCountry(countryData.countryCode.toLowerCase());
    }

    setFormData((previous) => ({
      ...previous,
      phone: digits ? `+${digits}` : "",
    }));

    setStatus("");
  };

  /* =========================================
     RESUME CHANGE
  ========================================= */

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      setResume(null);
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setStatus(t.invalidResume);
      setIsSuccess(false);
      event.target.value = "";
      setResume(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setStatus(t.largeResume);
      setIsSuccess(false);
      event.target.value = "";
      setResume(null);
      return;
    }

    setStatus("");
    setResume(file);
  };

  /* =========================================
     SUBMIT EMPLOYEE ENQUIRY
  ========================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("");
    setIsSuccess(false);

    if (isSubmitting) return;

    if (!formData.fullName.trim()) {
      setStatus(t.invalidName);
      return;
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      setStatus(t.invalidEmail);
      return;
    }

    if (!formData.preferredCountry) {
      setStatus(t.invalidCountry);
      return;
    }

    if (!formData.preferredJob.trim()) {
      setStatus(t.invalidJob);
      return;
    }

    if (resume && resume.size > 5 * 1024 * 1024) {
      setStatus(t.largeResume);
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (resume && !allowedTypes.includes(resume.type)) {
      setStatus(t.invalidResume);
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = new FormData();

      payload.append("full_name", formData.fullName.trim());
      payload.append("email", formData.email.trim());

      // Phone is optional. Do not submit only the dial code.
      const phoneDigits = formData.phone.replace(/\D/g, "");

      const actualPhone =
        phoneDigits.length > phoneDialCode.length
          ? `+${phoneDigits}`
          : "";

      payload.append("calling_number", actualPhone);

      // Preferred Country is independent of phone country.
      payload.append("country", formData.preferredCountry);

      payload.append("preferred_job", formData.preferredJob.trim());

      payload.append("inquiry_type", "Recruitment");

      payload.append(
        "additional_info",
        formData.additionalInfo.trim()
      );

      // Resume upload.
      if (resume) {
        payload.append("resume", resume);
      }

      const response = await api.post(
        "/employee-enquiries",
        payload
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message || t.submitError
        );
      }

      setIsSuccess(true);
      setStatus(t.success);

      // Reset form after successful submission.
      setFormData({
        fullName: "",
        email: "",
        phone: "+971",
        preferredCountry: "United Arab Emirates",
        preferredJob: "",
        additionalInfo: "",
      });

      setPhoneCountry("ae");
      setResume(null);

      if (resumeRef.current) {
        resumeRef.current.value = "";
      }
    } catch (error) {
      console.error("Employee enquiry error:", error);

      setIsSuccess(false);

      setStatus(
        error.response?.data?.message ||
          error.message ||
          t.generalError
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     BENEFIT CARDS
  ========================================= */

  const benefits = [
    {
      icon: <BriefcaseBusiness size={25} />,
      title: t.careerOpportunities,
      description: t.careerDescription,
    },
    {
      icon: <Globe2 size={25} />,
      title: t.internationalOpportunities,
      description: t.internationalDescription,
    },
    {
      icon: <FileCheck size={25} />,
      title: t.applicationGuidance,
      description: t.applicationDescription,
    },
    {
      icon: <Users size={25} />,
      title: t.candidateSupport,
      description: t.candidateDescription,
    },
  ];

  /* =========================================
     PAGE
  ========================================= */

  return (
    <div
      className={`for-employees-page ${
        isArabic ? "employees-arabic" : ""
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>

        {/* HERO */}
        <section className="employees-hero">
          <div className="employees-container">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="employees-eyebrow">
                {t.eyebrow}
              </span>

              <h1>{t.heroTitle}</h1>

              <p>{t.heroDescription}</p>
            </motion.div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="employees-benefits">
          <div className="employees-container">

            <div className="employees-section-heading">
              <span>{t.benefitsEyebrow}</span>

              <h2>{t.benefitsTitle}</h2>

              <p>{t.benefitsDescription}</p>
            </div>

            <div className="employees-benefit-grid">
              {benefits.map((item, index) => (
                <motion.div
                  className="employees-benefit-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                >
                  <div className="employees-benefit-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EMPLOYEE ENQUIRY */}
        <section className="employees-enquiry-section">
          <div className="employees-container employees-enquiry-layout">

            {/* LEFT CONTENT */}
            <div className="employees-enquiry-content">
              <span className="employees-section-eyebrow">
                {t.enquiryEyebrow}
              </span>

              <h2>{t.enquiryTitle}</h2>

              <p>{t.enquiryDescription}</p>

              <div className="employees-enquiry-points">

                <div>
                  <User size={19} />
                  <span>{t.pointOne}</span>
                </div>

                <div>
                  <Globe2 size={19} />
                  <span>{t.pointTwo}</span>
                </div>

                <div>
                  <BriefcaseBusiness size={19} />
                  <span>{t.pointThree}</span>
                </div>

              </div>
            </div>

            {/* RIGHT FORM */}
            <motion.div
              className="employees-form-card"
              initial={{
                opacity: 0,
                x: isArabic ? -25 : 25,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="employees-form-heading">
                <h2>{t.formTitle}</h2>
                <p>{t.requiredNote}</p>
              </div>

              <form onSubmit={handleSubmit}>

                {/* FULL NAME */}
                <div className="employees-form-field">
                  <label htmlFor="employee-name">
                    {t.fullName} *
                  </label>

                  <div className="employees-input">
                    <User size={17} />

                    <input
                      id="employee-name"
                      name="fullName"
                      type="text"
                      placeholder={t.namePlaceholder}
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="employees-form-field">
                  <label htmlFor="employee-email">
                    {t.email}
                  </label>

                  <div className="employees-input">
                    <input
                      id="employee-email"
                      name="email"
                      type="email"
                      placeholder={t.emailPlaceholder}
                      value={formData.email}
                      onChange={handleChange}
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* PREFERRED COUNTRY */}
                <div className="employees-form-field employees-country-field">
                  <label>
                    {t.country} *
                  </label>

                  <CountryDropdown
                    value={formData.preferredCountry}
                    placeholder={t.countryPlaceholder}
                    onChange={(countryName) => {
                      setFormData((previous) => ({
                        ...previous,
                        preferredCountry: countryName,
                      }));

                      setStatus("");
                    }}
                  />
                </div>

                {/* PHONE / WHATSAPP */}
                <div className="employees-form-field employees-phone-field">
                  <label htmlFor="employee-phone">
                    {t.phone}
                  </label>

                  <PhoneInput
                    key={phoneCountry}
                    country={phoneCountry}
                    value={formData.phone.replace(/\D/g, "")}
                    onChange={handlePhoneChange}
                    enableSearch
                    disableSearchIcon
                    countryCodeEditable={false}
                    preferredCountries={[
                      "ae",
                      "in",
                      "gb",
                      "us",
                      "ca",
                      "jp",
                    ]}
                    placeholder={t.phonePlaceholder}
                    inputProps={{
                      id: "employee-phone",
                      name: "phone",
                      autoComplete: "tel",
                    }}
                  />

                  <small>{t.phoneHint}</small>
                </div>

                {/* PREFERRED JOB ROLE */}
                <div className="employees-form-field">
                  <label htmlFor="preferred-job">
                    {t.preferredJob} *
                  </label>

                  <input
                    id="preferred-job"
                    name="preferredJob"
                    type="text"
                    placeholder={t.jobPlaceholder}
                    value={formData.preferredJob}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* UPLOAD RESUME */}
                <div className="employees-form-field employees-resume-field">
                  <label htmlFor="employee-resume">
                    {t.resume}
                  </label>

                  <input
                    ref={resumeRef}
                    id="employee-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeChange}
                  />

                  <small>{t.resumeHint}</small>

                  {resume && (
                    <small>
                      Selected: {resume.name}
                    </small>
                  )}
                </div>

                {/* ADDITIONAL INFORMATION */}
                <div className="employees-form-field">
                  <label htmlFor="employee-message">
                    {t.additionalInfo}
                  </label>

                  <textarea
                    id="employee-message"
                    name="additionalInfo"
                    rows="5"
                    placeholder={t.messagePlaceholder}
                    value={formData.additionalInfo}
                    onChange={handleChange}
                  />
                </div>

                {/* SUCCESS / ERROR */}
                {status && (
                  <div
                    className={`employees-status ${
                      isSuccess ? "success" : "error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="employees-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t.submitting : t.submit}

                  {!isSubmitting && <Send size={16} />}
                </button>

                <p className="employees-privacy">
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

export default ForEmployees;