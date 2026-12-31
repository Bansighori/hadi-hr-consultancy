import React from "react";
import { Send } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import { Country } from "country-state-city";
import Select, { components } from "react-select";

const ServiceEnquiryForm = ({
  t,
  service,
  formData,
  handleChange,
  handlePhoneChange,
  phoneCountry,
  status,
  isSubmitting,
  handleSubmit
}) => {
  return (
    <aside className="service-enquiry-card">
      <div className="service-enquiry-heading">
        <span className="service-enquiry-kicker">
          {t.formKicker || "GET IN TOUCH"}
        </span>

        <h2>
          {t.formTitle || "Enquiry about this service"}
        </h2>

        <p>
          {t.formDescription ||
            "Share your details and our team will contact you."}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Full name */}
        <div className="service-form-field">
          <label htmlFor="service-name">
            {t.name} *
          </label>

          <input
            id="service-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder={t.namePlaceholder}
            maxLength={150}
            required
          />
        </div>

        {/* Email */}
        <div className="service-form-field">
          <label htmlFor="service-email">
            {t.email} *
          </label>

          <input
            id="service-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t.emailPlaceholder}
            required
          />
        </div>

        {/* Country */}
<div className="service-form-field">
  <label htmlFor="service-country">
    {t.country} *
  </label>

  <Select
  className="country-select"
  classNamePrefix="service-country"
  inputId="service-country"
  name="service-country-search"
  autoComplete="off"
  components={{
    Input: (props) => (
      <components.Input
        {...props}
        autoComplete="new-password"
        aria-autocomplete="list"
      />
    )
  }}
  options={Country.getAllCountries()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((country) => ({
      value: country.name,
      label: country.name
    }))}
  value={
    formData.country
      ? {
          value: formData.country,
          label: formData.country
        }
      : null
  }
  onChange={(selected) =>
    handleChange({
      target: {
        name: "country",
        value: selected?.value || ""
      }
    })
  }
  placeholder={t.countryPlaceholder}
  isSearchable
  styles={{
    control: (base, state) => ({
      ...base,
      minHeight: "48px",
      borderRadius: "9px",
      borderColor: state.isFocused ? "#c5a45c" : "#dedbd4",
      boxShadow: "none",
      cursor: "pointer"
    }),
    menu: (base) => ({
      ...base,
      zIndex: 99999,
      borderRadius: "9px",
      overflow: "hidden"
    }),
    menuList: (base) => ({
      ...base,
      maxHeight: "200px",
      padding: "4px",
      scrollbarWidth: "thin",
      scrollbarColor: "#c5ad70 transparent"
    }),
    option: (base, state) => ({
      ...base,
      padding: "10px 13px",
      fontSize: "14px",
      backgroundColor: state.isSelected
        ? "#c5a45c"
        : state.isFocused
        ? "#f3eee2"
        : "#fff",
      color: state.isSelected ? "#fff" : "#172b43"
    })
  }}
/>
</div>

        {/* Phone */}
        <div className="service-form-field">
          <label htmlFor="service-phone">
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
              "jp"
            ]}
            placeholder={t.phonePlaceholder}
            inputProps={{
              id: "service-phone",
              name: "phone",
              autoComplete: "tel"
            }}
          />

          <small>{t.phoneHint}</small>
        </div>

        {/* Selected service */}
        <div className="service-form-field">
          <label htmlFor="service-selected">
            {t.service}
          </label>

          <input
            id="service-selected"
            value={service?.title || ""}
            readOnly
          />
        </div>

        {/* Message */}
        <div className="service-form-field">
          <label htmlFor="service-message">
            {t.message} *
          </label>

          <textarea
            id="service-message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder={t.messagePlaceholder}
            maxLength={5000}
            required
          />
        </div>

        {/* Success / Error message */}
        {status?.message && (
          <div
            className={`service-form-status ${status.type}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="service-form-submit"
          disabled={isSubmitting}
        >
          <span>
            {isSubmitting ? t.submitting : t.submit}
          </span>

          <Send size={16} />
        </button>

        {/* Disclaimer */}
        <p className="service-form-disclaimer">
          {t.disclaimer}
        </p>
      </form>
    </aside>
  );
};

export default ServiceEnquiryForm;