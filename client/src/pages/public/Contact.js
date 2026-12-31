import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapPin,
  Mail,
  Phone,
  Send,
  MessageSquare,
  Globe,
  ArrowRight,
  Building2,
  ChevronDown,
} from "lucide-react";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { Country } from "country-state-city";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";
import api from "../../services/api";

import "./Contact.css";

/* =========================================
   TRANSLATIONS
========================================= */

const translations = {
  en: {
    eyebrow: "WE ARE HERE TO HELP",
    title: "Let's Start a Conversation",
    description:
      "Have a question or need assistance with our recruitment and consultancy services? Get in touch with our team.",

    contactEyebrow: "CONTACT INFORMATION",
    contactTitle: "We Would Love to Hear From You",
    contactDescription:
      "Whether you are looking for career opportunities, recruitment support or general information, send us your enquiry.",

    emailTitle: "Email",
    phoneTitle: "UAE Contact",
    coverageTitle: "Our Reach",
    coverage:
      "Supporting recruitment and consultancy enquiries across international markets.",

    noteTitle: "How can we help?",
    noteDescription:
      "Share your requirements with us. Our team can assist with your enquiry.",

    formEyebrow: "GET IN TOUCH",
    formTitle: "Send Us a Message",
    formDescription: "Fill in the form below to share your enquiry.",

    name: "Full Name",
    namePlaceholder: "Enter your full name",

    emailLabel: "Email Address",
    emailPlaceholder: "Enter your email",

    country: "Preferred Country",
    countryPlaceholder: "Search country...",

    phone: "Phone / WhatsApp Number",
    phonePlaceholder: "Enter your phone number",
    phoneHint: "Select a country code and enter your phone number.",

    subject: "Enquiry Type",
    subjectPlaceholder: "Select an enquiry type",
    loadingServices: "Loading services...",

    jobs: "Job Opportunities",
    other: "Other",

    message: "Your Message",
    messagePlaceholder: "Write your message here...",

    submit: "Send Message",
    submitting: "Sending...",

    success:
      "Your enquiry has been submitted successfully. Our team will review it.",

    error:
      "Unable to submit your enquiry. Please try again or contact us by email.",

    invalidCountry: "Please select your preferred country.",
    invalidName: "Please enter your full name.",
    invalidEmail: "Please enter a valid email address.",

    employerQuestion:
      "Are you an employer looking for recruitment support?",

    employerLink: "Submit an Employer Enquiry",

    disclaimer:
      "Submitting an enquiry does not guarantee employment or visa approval. Your information will be used to respond to your enquiry.",
  },

  ar: {
    eyebrow: "نحن هنا لمساعدتك",
    title: "لنبدأ محادثة",
    description:
      "هل لديك سؤال أو تحتاج إلى مساعدة بشأن خدمات التوظيف والاستشارات؟ تواصل مع فريقنا.",

    contactEyebrow: "معلومات التواصل",
    contactTitle: "يسعدنا التواصل معك",
    contactDescription:
      "سواء كنت تبحث عن فرص عمل أو دعم في التوظيف أو معلومات عامة، أرسل استفسارك إلينا.",

    emailTitle: "البريد الإلكتروني",
    phoneTitle: "التواصل في الإمارات",
    coverageTitle: "نطاق خدماتنا",
    coverage:
      "نستقبل استفسارات التوظيف والاستشارات عبر الأسواق الدولية.",

    noteTitle: "كيف يمكننا مساعدتك؟",
    noteDescription:
      "شارك متطلباتك معنا، وسيقوم فريقنا بمساعدتك بشأن استفسارك.",

    formEyebrow: "تواصل معنا",
    formTitle: "أرسل لنا رسالة",
    formDescription: "املأ النموذج أدناه لإرسال استفسارك.",

    name: "الاسم الكامل",
    namePlaceholder: "أدخل اسمك الكامل",

    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",

    country: "الدولة المفضلة",
    countryPlaceholder: "ابحث عن دولة...",

    phone: "رقم الهاتف / واتساب",
    phonePlaceholder: "أدخل رقم هاتفك",
    phoneHint: "اختر رمز الدولة وأدخل رقم هاتفك.",

    subject: "نوع الاستفسار",
    subjectPlaceholder: "اختر نوع الاستفسار",
    loadingServices: "جارٍ تحميل الخدمات...",

    jobs: "فرص العمل",
    other: "أخرى",

    message: "رسالتك",
    messagePlaceholder: "اكتب رسالتك هنا...",

    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال...",

    success:
      "تم إرسال استفسارك بنجاح. سيقوم فريقنا بمراجعته.",

    error:
      "تعذر إرسال استفسارك. يرجى المحاولة مرة أخرى أو التواصل معنا عبر البريد الإلكتروني.",

    invalidCountry: "يرجى اختيار الدولة المفضلة.",
    invalidName: "يرجى إدخال الاسم الكامل.",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",

    employerQuestion:
      "هل أنت صاحب عمل وتبحث عن دعم في التوظيف؟",

    employerLink: "إرسال استفسار صاحب عمل",

    disclaimer:
      "إرسال الاستفسار لا يضمن الحصول على وظيفة أو الموافقة على التأشيرة. سيتم استخدام معلوماتك للرد على استفسارك.",
  },
};

/* =========================================
   COUNTRY SETTINGS
========================================= */

const priorityCountries = [
  "AE",
  "IN",
  "GB",
  "US",
  "CA",
  "JP",
];

/* =========================================
   COUNTRY FLAG HELPER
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
   SEARCHABLE PREFERRED COUNTRY DROPDOWN
========================================= */

function PreferredCountryDropdown({
  value,
  onChange,
  placeholder,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Get all countries and sort preferred countries first.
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

  const selectedCountry = countries.find(
    (country) => country.name === value
  );

  // Search country name or country code.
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

  // Focus search field when dropdown opens.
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
      className="contact-country-picker"
      ref={dropdownRef}
    >
      {/* SELECTED COUNTRY */}
      <button
        type="button"
        className="contact-country-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="contact-country-selected">
          <span className="contact-country-flag">
            {selectedCountry
              ? getFlagEmoji(selectedCountry.isoCode)
              : "🌍"}
          </span>

          <span>
            {selectedCountry?.name || "Select country"}
          </span>
        </span>

        <ChevronDown
          size={18}
          className={`contact-country-arrow ${
            isOpen ? "open" : ""
          }`}
        />
      </button>

      {/* COUNTRY OPTIONS */}
      {isOpen && (
        <div className="contact-country-menu">

          {/* SEARCH */}
          <div className="contact-country-search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="contact-country-search"
              placeholder={placeholder}
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              autoComplete="off"
              aria-label={placeholder}
            />
          </div>

          {/* LIST */}
          <div
            className="contact-country-options"
            role="listbox"
            aria-label="Countries"
          >
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  type="button"
                  key={country.isoCode}
                  role="option"
                  aria-selected={value === country.name}
                  className={`contact-country-option ${
                    value === country.name ? "selected" : ""
                  }`}
                  onClick={() => handleSelect(country)}
                >
                  <span className="contact-country-flag">
                    {getFlagEmoji(country.isoCode)}
                  </span>

                  <span>{country.name}</span>
                </button>
              ))
            ) : (
              <div className="contact-country-empty">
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
   CONTACT PAGE
========================================= */

const Contact = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const t = isArabic ? translations.ar : translations.en;

  /* =========================================
     COMPANY CONTACT INFORMATION
  ========================================= */

  const [company, setCompany] = useState(null);

  const [companyNumbers, setCompanyNumbers] = useState([]);

  /* =========================================
     DYNAMIC SERVICES
  ========================================= */

  const [availableServices, setAvailableServices] = useState([]);

  const [servicesLoading, setServicesLoading] = useState(true);

  /* =========================================
     FORM DATA
  ========================================= */

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    preferredCountry: "",
    phone: "",
    subject: "",
    message: "",
  });

  /* =========================================
     PHONE COUNTRY

     Independent from Preferred Country.
     Default phone country is UAE.
  ========================================= */

  const [phoneCountry, setPhoneCountry] = useState("ae");

  const allCountries = useMemo(
    () => Country.getAllCountries(),
    []
  );

  const phoneCountryData = allCountries.find(
    (country) =>
      country.isoCode.toLowerCase() === phoneCountry
  );

  const phoneDialCode = String(
    phoneCountryData?.phonecode || ""
  ).replace(/\D/g, "");

  /* =========================================
     STATUS
  ========================================= */

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  /* =========================================
     LOAD COMPANY CONTACT INFORMATION
  ========================================= */

  useEffect(() => {
    const loadCompanyContact = async () => {
      try {
        const [
          detailsResponse,
          numbersResponse,
        ] = await Promise.all([
          api.get("/company-settings/public"),
          api.get("/company-settings/whatsapp-numbers/public"),
        ]);

        setCompany(detailsResponse.data.data || null);

        setCompanyNumbers(numbersResponse.data.data || []);
      } catch (error) {
        console.error(
          "Unable to load company contact details:",
          error.response?.data || error.message
        );
      }
    };

    loadCompanyContact();
  }, []);

  /* =========================================
     LOAD PUBLISHED SERVICES
  ========================================= */

  useEffect(() => {
    let isMounted = true;

    const loadPublishedServices = async () => {
      try {
        const response = await api.get("/services/public");

        const serviceList = Array.isArray(response.data?.data)
          ? response.data.data
          : [];

        if (isMounted) {
          setAvailableServices(serviceList);
        }
      } catch (error) {
        console.error(
          "Unable to load contact form services:",
          error.response?.data || error.message
        );

        if (isMounted) {
          setAvailableServices([]);
        }
      } finally {
        if (isMounted) {
          setServicesLoading(false);
        }
      }
    };

    loadPublishedServices();

    return () => {
      isMounted = false;
    };
  }, []);

  /* =========================================
     DYNAMIC ENQUIRY OPTIONS

     Published services from Admin.
     Fixed options:
     Job Opportunities
     Other
  ========================================= */

  const contactServiceOptions = availableServices.filter(
    (service) => {
      const title = service.title?.trim();

      return (
        title &&
        !["job opportunities", "other"].includes(
          title.toLowerCase()
        )
      );
    }
  );

  /* =========================================
     GENERAL INPUT CHANGE
  ========================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  /* =========================================
     PHONE COUNTRY CHANGE

     This is independent from Preferred Country.
  ========================================= */

  const handlePhoneChange = (value, countryData) => {
    const digits = String(value || "").replace(/\D/g, "");

    if (countryData?.countryCode) {
      setPhoneCountry(
        countryData.countryCode.toLowerCase()
      );
    }

    setFormData((previous) => ({
      ...previous,
      phone: digits ? `+${digits}` : "",
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  /* =========================================
     PREFERRED COUNTRY CHANGE

     Does not change the phone country.
  ========================================= */

  const handlePreferredCountryChange = (countryName) => {
    setFormData((previous) => ({
      ...previous,
      preferredCountry: countryName,
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  /* =========================================
     SUBMIT CONTACT ENQUIRY
  ========================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus({
      type: "",
      message: "",
    });

    // Required field validation.
    if (!formData.name.trim()) {
      setStatus({
        type: "error",
        message: t.invalidName,
      });

      return;
    }

    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setStatus({
        type: "error",
        message: t.invalidEmail,
      });

      return;
    }

    if (!formData.preferredCountry) {
      setStatus({
        type: "error",
        message: t.invalidCountry,
      });

      return;
    }

    if (!formData.subject) {
      setStatus({
        type: "error",
        message: t.required,
      });

      return;
    }

    if (!formData.message.trim()) {
      setStatus({
        type: "error",
        message: t.required,
      });

      return;
    }

    // Do not submit only a dialling code.
    const phoneDigits = formData.phone.replace(/\D/g, "");

    const actualPhone =
      phoneDigits.length > phoneDialCode.length
        ? `+${phoneDigits}`
        : null;

    const payload = {
      full_name: formData.name.trim(),
      email: formData.email.trim(),

      // Preferred country is independent.
      country: formData.preferredCountry,

      // Phone number includes its international prefix.
      calling_number: actualPhone,

      service: formData.subject,
      inquiry_type: "Contact",
      message: formData.message.trim(),
    };

    try {
      setIsSubmitting(true);

      const response = await api.post(
        "/employee-enquiries",
        payload
      );

      if (response.data.success) {
        setStatus({
          type: "success",
          message: t.success,
        });

        // Reset form.
        setFormData({
          name: "",
          email: "",
          preferredCountry: "",
          phone: "",
          subject: "",
          message: "",
        });

        // Reset only the phone country to UAE.
        setPhoneCountry("ae");
      } else {
        setStatus({
          type: "error",
          message: response.data.message || t.error,
        });
      }
    } catch (error) {
      console.error(
        "Contact enquiry error:",
        error.response?.data || error.message
      );

      setStatus({
        type: "error",
        message:
          error.response?.data?.message || t.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     PAGE UI
  ========================================= */

  return (
    <div className="public-contact-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>

        {/* =================================
            HERO
        ================================= */}

        <section className="contact-hero">
          <div className="contact-container">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="contact-eyebrow">
                {t.eyebrow}
              </span>

              <h1>{t.title}</h1>

              <p>{t.description}</p>
            </motion.div>
          </div>
        </section>

        {/* =================================
            CONTACT CONTENT
        ================================= */}

        <section className="contact-section">
          <div className="contact-container contact-layout">

            {/* =================================
                LEFT CONTACT INFORMATION
            ================================= */}

            <motion.div
              className="contact-information"
              initial={{
                opacity: 0,
                x: isArabic ? 25 : -25,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >

              <span className="contact-section-eyebrow">
                {t.contactEyebrow}
              </span>

              <h2>{t.contactTitle}</h2>

              <p className="contact-description">
                {t.contactDescription}
              </p>

              <div className="contact-information-list">

                {/* EMAIL */}
                {company?.email && (
                  <div className="contact-information-item">

                    <div className="contact-icon">
                      <Mail size={21} />
                    </div>

                    <div>
                      <h3>{t.emailTitle}</h3>

                      <a href={`mailto:${company.email}`}>
                        {company.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* WHATSAPP NUMBERS */}
                {companyNumbers.length > 0 && (
                  <div className="contact-information-item">

                    <div className="contact-icon">
                      <Phone size={21} />
                    </div>

                    <div>
                      <h3>{t.phoneTitle}</h3>

                      {companyNumbers.map((item) => (
                        <p key={item.id}>
                          <strong>{item.country}: </strong>

                          <a
                            href={`tel:${item.phone_number.replace(
                              /[^\d+]/g,
                              ""
                            )}`}
                          >
                            {item.phone_number}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* ADDRESS */}
                {(isArabic
                  ? company?.address_ar
                  : company?.address_en) && (
                  <div className="contact-information-item">

                    <div className="contact-icon">
                      <MapPin size={21} />
                    </div>

                    <div>
                      <h3>
                        {isArabic
                          ? "العنوان"
                          : "Company Address"}
                      </h3>

                      <p>
                        {isArabic
                          ? company.address_ar
                          : company.address_en}
                      </p>

                      {company?.google_maps_url && (
                        <a
                          href={company.google_maps_url.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-map-link"
                        >
                          <MapPin size={16} />

                          {isArabic
                            ? "عرض الموقع على الخريطة"
                            : "View on Google Maps"}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* WEBSITE */}
                {company?.website && (
                  <div className="contact-information-item">

                    <div className="contact-icon">
                      <Globe size={21} />
                    </div>

                    <div>
                      <h3>
                        {isArabic
                          ? "الموقع الإلكتروني"
                          : "Website"}
                      </h3>

                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {company.website}
                      </a>
                    </div>
                  </div>
                )}

                {/* WORKING HOURS */}
                {(isArabic
                  ? company?.working_hours_ar
                  : company?.working_hours_en) && (
                  <div className="contact-information-item">

                    <div className="contact-icon">
                      <Building2 size={21} />
                    </div>

                    <div>
                      <h3>
                        {isArabic
                          ? "ساعات العمل"
                          : "Working Hours"}
                      </h3>

                      <p>
                        {isArabic
                          ? company.working_hours_ar
                          : company.working_hours_en}
                      </p>
                    </div>
                  </div>
                )}

                {/* INTERNATIONAL REACH */}
                <div className="contact-information-item">

                  <div className="contact-icon">
                    <Globe size={21} />
                  </div>

                  <div>
                    <h3>{t.coverageTitle}</h3>

                    <p>{t.coverage}</p>
                  </div>
                </div>
              </div>

              {/* CONTACT NOTE */}
              <div className="contact-note">

                <MessageSquare size={20} />

                <div>
                  <h3>{t.noteTitle}</h3>

                  <p>{t.noteDescription}</p>
                </div>
              </div>
            </motion.div>

            {/* =================================
                RIGHT CONTACT FORM
            ================================= */}

            <motion.div
              className="contact-form-card"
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

              {/* FORM HEADING */}
              <div className="contact-form-heading">

                <span>{t.formEyebrow}</span>

                <h2>{t.formTitle}</h2>

                <p>{t.formDescription}</p>
              </div>

              <form onSubmit={handleSubmit}>

                {/* =================================
                    FULL NAME
                ================================= */}

                <div className="contact-form-field">
                  <label htmlFor="contact-name">
                    {t.name} *
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={150}
                  />
                </div>

                {/* =================================
                    EMAIL
                ================================= */}

                <div className="contact-form-field">
                  <label htmlFor="contact-email">
                    {t.emailLabel} *
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* =================================
                    PREFERRED COUNTRY
                    AFTER EMAIL
                ================================= */}

                <div className="contact-form-field contact-country-field">

                  <label>
                    {t.country} *
                  </label>

                  <PreferredCountryDropdown
                    value={formData.preferredCountry}
                    placeholder={t.countryPlaceholder}
                    onChange={handlePreferredCountryChange}
                  />
                </div>

                {/* =================================
                    PHONE / WHATSAPP
                    INDEPENDENT COUNTRY SELECTOR
                ================================= */}

                <div className="contact-form-field contact-phone-field">

                  <label htmlFor="contact-phone">
                    {t.phone}
                  </label>

                  <PhoneInput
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
                      id: "contact-phone",
                      name: "phone",
                      autoComplete: "tel",
                    }}
                  />

                  <small className="contact-phone-hint">
                    {t.phoneHint}
                  </small>
                </div>

                {/* =================================
                    DYNAMIC ENQUIRY TYPE
                ================================= */}

                <div className="contact-form-field">

                  <label htmlFor="contact-subject">
                    {t.subject} *
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      {servicesLoading
                        ? t.loadingServices
                        : t.subjectPlaceholder}
                    </option>

                    {/* ADMIN PUBLISHED SERVICES */}
                    {contactServiceOptions.map((service) => (
                      <option
                        key={service.id || service.title}
                        value={service.title.trim()}
                      >
                        {service.title.trim()}
                      </option>
                    ))}

                    {/* FIXED OPTIONS */}
                    <option value="Job Opportunities">
                      {t.jobs}
                    </option>

                    <option value="Other">
                      {t.other}
                    </option>
                  </select>
                </div>

                {/* =================================
                    MESSAGE
                ================================= */}

                <div className="contact-form-field">

                  <label htmlFor="contact-message">
                    {t.message} *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder={t.messagePlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={5000}
                  />
                </div>

                {/* =================================
                    SUCCESS / ERROR STATUS
                ================================= */}

                {status.message && (
                  <div
                    className={`contact-status ${
                      status.type === "success"
                        ? "contact-status-success"
                        : "contact-status-error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.message}
                  </div>
                )}

                {/* =================================
                    SUBMIT BUTTON
                ================================= */}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? t.submitting
                    : t.submit}

                  <Send size={16} />
                </button>

                {/* DISCLAIMER */}
                <p className="contact-form-disclaimer">
                  {t.disclaimer}
                </p>

                {/* EMPLOYER LINK */}
                <div className="contact-employer-link">

                  <Building2 size={19} />

                  <span>{t.employerQuestion}</span>

                  <Link to="/for-employers">
                    {t.employerLink}

                    <ArrowRight size={14} />
                  </Link>
                </div>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Contact;