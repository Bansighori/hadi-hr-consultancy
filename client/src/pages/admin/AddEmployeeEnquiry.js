import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  LoaderCircle,
  ChevronDown,
} from "lucide-react";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { Country } from "country-state-city";

import api from "../../services/api";
import "./AddEmployeeEnquiry.css";

/* =========================================
   INITIAL FORM
========================================= */

const initialForm = {
  full_name: "",
  email: "",
  phone: "+971",
  inquiry_type: "Recruitment",
  preferred_country: "United Arab Emirates",
  service: "",
  preferred_job: "",
  message: "",
  additional_info: "",
};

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
   SEARCHABLE COUNTRY DROPDOWN
========================================= */

function CountryDropdown({ value, onChange }) {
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

  const selectedCountry = countries.find(
    (country) => country.name === value
  );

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

  // Focus search when dropdown opens.
  useEffect(() => {
    if (isOpen) {
      searchRef.current?.focus();
    }
  }, [isOpen]);

  const selectCountry = (country) => {
    onChange(country.name);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div
      className="add-enquiry-country-picker"
      ref={dropdownRef}
    >
      {/* SELECTED COUNTRY */}
      <button
        type="button"
        className="add-enquiry-country-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="add-enquiry-country-selected">
          <span className="add-enquiry-country-flag">
            {getFlagEmoji(selectedCountry?.isoCode)}
          </span>

          <span>
            {selectedCountry?.name || "Select country"}
          </span>
        </span>

        <ChevronDown
          size={18}
          className={
            isOpen ? "country-chevron-open" : ""
          }
        />
      </button>

      {/* DROPDOWN */}
      {isOpen && (
        <div className="add-enquiry-country-menu">

          {/* SEARCH */}
          <div className="add-enquiry-country-search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="add-enquiry-country-search"
              placeholder="Search country..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              autoComplete="off"
              aria-label="Search countries"
            />
          </div>

          {/* COUNTRY LIST */}
          <div
            className="add-enquiry-country-options"
            role="listbox"
            aria-label="Countries"
          >
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.isoCode}
                  type="button"
                  role="option"
                  aria-selected={value === country.name}
                  className={`add-enquiry-country-option ${
                    value === country.name ? "selected" : ""
                  }`}
                  onClick={() => selectCountry(country)}
                >
                  <span className="add-enquiry-country-flag">
                    {getFlagEmoji(country.isoCode)}
                  </span>

                  <span>{country.name}</span>
                </button>
              ))
            ) : (
              <div className="add-enquiry-no-country">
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
   ADD EMPLOYEE ENQUIRY
========================================= */

function AddEmployeeEnquiry() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [resume, setResume] = useState(null);

  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  /* =========================================
     ALL COUNTRIES
  ========================================= */

  const allCountries = useMemo(
    () => Country.getAllCountries(),
    []
  );

  /* =========================================
     INDEPENDENT PHONE COUNTRY

     Default: UAE

     This selection does not depend on
     the Preferred Country dropdown.
  ========================================= */

  const [phoneCountry, setPhoneCountry] = useState("ae");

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
     LOAD PUBLISHED SERVICES
  ========================================= */

  useEffect(() => {
    let isMounted = true;

    const fetchServices = async () => {
      try {
        const response = await api.get("/services/public");

        const data = Array.isArray(response.data?.data)
          ? response.data.data
          : [];

        if (isMounted) {
          setServices(data);
        }
      } catch (err) {
        console.error(
          "Unable to load services:",
          err.response?.data || err.message
        );

        if (isMounted) {
          setServices([]);
        }
      } finally {
        if (isMounted) {
          setServicesLoading(false);
        }
      }
    };

    fetchServices();

    return () => {
      isMounted = false;
    };
  }, []);

  /* =========================================
     DYNAMIC SERVICES

     All published services + fixed options:
     Job Opportunities and Other.
  ========================================= */

  const dynamicServices = services.filter((service) => {
    const title = service.title?.trim();

    return (
      title &&
      !["job opportunities", "other"].includes(
        title.toLowerCase()
      )
    );
  });

  /* =========================================
     GENERAL INPUT CHANGE
  ========================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  /* =========================================
     PREFERRED COUNTRY CHANGE

     Does not change phone country.
  ========================================= */

  const handlePreferredCountryChange = (countryName) => {
    setForm((previous) => ({
      ...previous,
      preferred_country: countryName,
    }));

    setError("");
  };

  /* =========================================
     PHONE COUNTRY CHANGE

     Does not change Preferred Country.
  ========================================= */

  const handlePhoneChange = (value, countryData) => {
    const digits = String(value || "").replace(/\D/g, "");

    if (countryData?.countryCode) {
      setPhoneCountry(
        countryData.countryCode.toLowerCase()
      );
    }

    setForm((previous) => ({
      ...previous,
      phone: digits ? `+${digits}` : "",
    }));

    setError("");
  };

  /* =========================================
     ENQUIRY CATEGORY CHANGE
  ========================================= */

  const handleCategoryChange = (event) => {
    const value = event.target.value;

    setForm((previous) => ({
      ...initialForm,

      full_name: previous.full_name,
      email: previous.email,
      phone: previous.phone,
      preferred_country: previous.preferred_country,

      inquiry_type: value,
    }));

    // Reset category-specific fields.
    setResume(null);
    setError("");
  };

  /* =========================================
     RESUME UPLOAD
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
      setError(
        "Please upload a PDF, DOC, or DOCX file."
      );

      event.target.value = "";
      setResume(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(
        "Resume file size must be less than 5 MB."
      );

      event.target.value = "";
      setResume(null);
      return;
    }

    setError("");
    setResume(file);
  };

  /* =========================================
     SUBMIT ENQUIRY
  ========================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (saving) return;

    // Full name validation.
    if (!form.full_name.trim()) {
      setError("Please enter the full name.");
      return;
    }

    // Email validation.
    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    // Preferred country validation.
    if (!form.preferred_country) {
      setError("Please select the preferred country.");
      return;
    }

    // Contact validation.
    if (
      form.inquiry_type === "Contact" &&
      !form.service
    ) {
      setError("Please select the contact enquiry type.");
      return;
    }

    // Recruitment validation.
    if (
      form.inquiry_type === "Recruitment" &&
      !form.preferred_job.trim()
    ) {
      setError("Please enter the preferred job role.");
      return;
    }

    try {
      setSaving(true);

      const payload = new FormData();

      // Common fields.
      payload.append(
        "full_name",
        form.full_name.trim()
      );

      payload.append(
        "email",
        form.email.trim()
      );

      payload.append(
        "inquiry_type",
        form.inquiry_type
      );

      // Preferred Country.
      payload.append(
        "country",
        form.preferred_country
      );

      // International phone number.
      // Do not save only the dialling code.
      const phoneDigits = form.phone.replace(/\D/g, "");

      const actualPhone =
        phoneDigits.length > phoneDialCode.length
          ? `+${phoneDigits}`
          : "";

      payload.append(
        "calling_number",
        actualPhone
      );

      /* =====================================
         CONTACT ENQUIRY
      ===================================== */

      if (form.inquiry_type === "Contact") {
        payload.append(
          "service",
          form.service
        );

        payload.append(
          "message",
          form.message.trim()
        );

        // Additional Info field is not shown
        // or submitted for Contact enquiries.
        // Backend copies Message into Additional Info.
      }

      /* =====================================
         RECRUITMENT ENQUIRY
      ===================================== */

      if (form.inquiry_type === "Recruitment") {
        payload.append(
          "preferred_job",
          form.preferred_job.trim()
        );

        payload.append(
          "message",
          ""
        );

        payload.append(
          "additional_info",
          form.additional_info.trim()
        );

        if (resume) {
          payload.append("resume", resume);
        }
      }

      // No Stage, Assigned Staff or Follow-up Date
      // are submitted. Backend defaults remain in place.

      const response = await api.post(
        "/employee-enquiries/admin",
        payload
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Unable to save enquiry."
        );
      }

      navigate("/admin/employee-enquiries", {
        replace: true,
        state: {
          successMessage:
            "Employee enquiry added successfully.",
        },
      });

    } catch (err) {
      console.error("Add enquiry error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save employee enquiry."
      );

    } finally {
      setSaving(false);
    }
  };

  /* =========================================
     PAGE UI
  ========================================= */

  return (
    <div className="add-enquiry-page">

      {/* BACK BUTTON */}
      <button
        type="button"
        className="add-enquiry-back"
        onClick={() =>
          navigate("/admin/employee-enquiries")
        }
      >
        <ArrowLeft size={17} />
        Back to enquiries
      </button>

      {/* PAGE HEADING */}
      <div className="add-enquiry-heading">
        <div>
          <span className="add-enquiry-eyebrow">
            HADI-AL-RUHYA MANAGEMENT CONSULTANCY
          </span>

          <h1>Add Enquiry</h1>

          <p>
            Add a new enquiry to your records.
          </p>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="add-enquiry-error">
          {error}
        </div>
      )}

      {/* FORM */}
      <form
        className="add-enquiry-form"
        onSubmit={handleSubmit}
      >

        <div className="add-enquiry-grid">

          {/* ENQUIRY CATEGORY */}
          <div className="add-field">
            <label htmlFor="inquiry_type">
              Enquiry Category *
            </label>

            <select
              id="inquiry_type"
              name="inquiry_type"
              value={form.inquiry_type}
              onChange={handleCategoryChange}
              required
            >
              <option value="Recruitment">
                Recruitment
              </option>

              <option value="Contact">
                Contact
              </option>
            </select>
          </div>

          {/* FULL NAME */}
          <div className="add-field">
            <label htmlFor="full_name">
              Full Name *
            </label>

            <input
              id="full_name"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
              maxLength={150}
            />
          </div>

          {/* EMAIL */}
          <div className="add-field">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          {/* PREFERRED COUNTRY */}
          <div className="add-field add-enquiry-country-field">
            <label htmlFor="preferred_country">
              Preferred Country *
            </label>

            <CountryDropdown
              value={form.preferred_country}
              onChange={handlePreferredCountryChange}
            />
          </div>

          {/* PHONE / WHATSAPP */}
          <div className="add-field add-enquiry-phone-wrap">
            <label htmlFor="phone">
              Phone / WhatsApp Number
            </label>

            <PhoneInput
              country={phoneCountry}
              value={form.phone.replace(/\D/g, "")}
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
              placeholder="Enter phone number"
              inputProps={{
                id: "phone",
                name: "phone",
                autoComplete: "tel",
              }}
            />

            <small>
              Select a country code and enter the phone number.
            </small>
          </div>

          {/* =================================
              CONTACT ONLY
          ================================= */}

          {form.inquiry_type === "Contact" && (
            <div className="add-field">
              <label htmlFor="service">
                Enquiry Type *
              </label>

              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">
                  {servicesLoading
                    ? "Loading services..."
                    : "Select enquiry type"}
                </option>

                {/* ADMIN PUBLISHED SERVICES */}
                {dynamicServices.map((service) => (
                  <option
                    key={service.id || service.title}
                    value={service.title.trim()}
                  >
                    {service.title.trim()}
                  </option>
                ))}

                {/* FIXED OPTIONS */}
                <option value="Job Opportunities">
                  Job Opportunities
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>
          )}

          {/* =================================
              RECRUITMENT ONLY
          ================================= */}

          {form.inquiry_type === "Recruitment" && (
            <>
              {/* PREFERRED JOB */}
              <div className="add-field">
                <label htmlFor="preferred_job">
                  Preferred Job Role *
                </label>

                <input
                  id="preferred_job"
                  name="preferred_job"
                  value={form.preferred_job}
                  onChange={handleChange}
                  placeholder="Enter preferred job role"
                  required
                />
              </div>

              {/* RESUME */}
              <div className="add-field">
                <label htmlFor="resume">
                  Upload Resume
                </label>

                <input
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeChange}
                />

                <small>
                  PDF, DOC or DOCX. Maximum size: 5 MB.
                </small>

                {resume && (
                  <small>
                    Selected: {resume.name}
                  </small>
                )}
              </div>
            </>
          )}
        </div>

        {/* =================================
            CONTACT MESSAGE ONLY
        ================================= */}

        {form.inquiry_type === "Contact" && (
          <div className="add-field add-full-field">
            <label htmlFor="message">
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Enter contact message..."
              maxLength={5000}
            />
          </div>
        )}

        {/* =================================
            RECRUITMENT ADDITIONAL INFO ONLY
        ================================= */}

        {form.inquiry_type === "Recruitment" && (
          <div className="add-field add-full-field">
            <label htmlFor="additional_info">
              Additional Info
            </label>

            <textarea
              id="additional_info"
              name="additional_info"
              rows="4"
              value={form.additional_info}
              onChange={handleChange}
              placeholder="Enter additional information..."
              maxLength={5000}
            />
          </div>
        )}

        {/* =================================
            ACTION BUTTONS
        ================================= */}

        <div className="add-enquiry-actions">

          <button
            type="submit"
            className="add-enquiry-save"
            disabled={saving}
          >
            {saving ? (
              <LoaderCircle
                size={17}
                className="add-saving-spinner"
              />
            ) : (
              <Save size={17} />
            )}

            {saving ? "Saving..." : "Save Enquiry"}
          </button>

          <button
            type="button"
            className="add-enquiry-cancel"
            onClick={() =>
              navigate("/admin/employee-enquiries")
            }
            disabled={saving}
          >
            Cancel
          </button>

        </div>
      </form>
    </div>
  );
}

export default AddEmployeeEnquiry;