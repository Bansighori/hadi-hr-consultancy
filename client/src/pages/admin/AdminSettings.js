
import React, { useCallback, useEffect, useState } from "react";
import api from "../../services/api";
import "./AdminSettings.css";

const emptyCompany = {
  company_name: "HADI HR CONSULTANCY",
  email: "",
  google_maps_url: "",
  address_en: "",
  address_ar: ""
};

const AdminSettings = () => {
  // Company details
  const [companyData, setCompanyData] = useState(emptyCompany);
  const [companyLoading, setCompanyLoading] = useState(true);
  const [companySaving, setCompanySaving] = useState(false);
  const [companyMessage, setCompanyMessage] = useState("");
  const [companyError, setCompanyError] = useState("");

  // Password
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // WhatsApp numbers
  const [numbers, setNumbers] = useState([]);
  const [numberForm, setNumberForm] = useState({
    country: "",
    phone_number: "",
    display_order: 0
  });

  const [editingId, setEditingId] = useState(null);
  const [showNumberForm, setShowNumberForm] = useState(false);
  const [numbersLoading, setNumbersLoading] = useState(true);
  const [savingNumber, setSavingNumber] = useState(false);
  const [numberError, setNumberError] = useState("");

  // Load company details
  const loadCompanyDetails = useCallback(async () => {
    try {
      setCompanyLoading(true);
      setCompanyError("");

      const response = await api.get("/company-settings/details");

      if (response.data.success && response.data.data) {
        setCompanyData({
          ...emptyCompany,
          ...response.data.data
        });
      } else {
        setCompanyError(
          response.data.message || "Company details not found."
        );
      }
    } catch (err) {
      console.error("Unable to load company details:", err);

      setCompanyError(
        err.response?.data?.message ||
        "Unable to load company details."
      );
    } finally {
      setCompanyLoading(false);
    }
  }, []);

  // Update company input
  const handleCompanyChange = (e) => {
    const { name, value } = e.target;

    setCompanyData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Save company details
  const handleCompanySubmit = async (e) => {
    e.preventDefault();

    setCompanyMessage("");
    setCompanyError("");

    try {
      setCompanySaving(true);

      const payload = {
        company_name: companyData.company_name,
        email: companyData.email,
        google_maps_url: companyData.google_maps_url,
        address_en: companyData.address_en,
        address_ar: companyData.address_ar
      };

      const response = await api.put(
        "/company-settings/details",
        payload
      );

      setCompanyMessage(
        response.data.message ||
        "Company details updated successfully."
      );

      await loadCompanyDetails();
    } catch (err) {
      setCompanyError(
        err.response?.data?.message ||
        "Unable to update company details."
      );
    } finally {
      setCompanySaving(false);
    }
  };

  // Load WhatsApp numbers
  const loadNumbers = async () => {
    try {
      setNumbersLoading(true);

      const response = await api.get(
        "/company-settings/whatsapp-numbers"
      );

      setNumbers(response.data.data || []);
    } catch (err) {
      setNumberError(
        err.response?.data?.message ||
        "Unable to load WhatsApp numbers."
      );
    } finally {
      setNumbersLoading(false);
    }
  };

  useEffect(() => {
    loadNumbers();
    loadCompanyDetails();
  }, [loadCompanyDetails]);

  // Password input
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Change password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.put(
        "/auth/change-password",
        formData
      );

      setMessage(response.data.message);

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to change password."
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset WhatsApp form
  const resetNumberForm = () => {
    setNumberForm({
      country: "",
      phone_number: "",
      display_order: numbers.length + 1
    });

    setEditingId(null);
    setShowNumberForm(false);
    setNumberError("");
  };

  // Save WhatsApp number
  const handleNumberSubmit = async (e) => {
    e.preventDefault();

    setNumberError("");

    try {
      setSavingNumber(true);

      const payload = {
        country: numberForm.country.trim(),
        phone_number: numberForm.phone_number.trim(),
        display_order: Number(numberForm.display_order)
      };

      if (editingId) {
        await api.put(
          `/company-settings/whatsapp-numbers/${editingId}`,
          payload
        );
      } else {
        await api.post(
          "/company-settings/whatsapp-numbers",
          payload
        );
      }

      resetNumberForm();
      await loadNumbers();
    } catch (err) {
      setNumberError(
        err.response?.data?.message ||
        "Unable to save WhatsApp number."
      );
    } finally {
      setSavingNumber(false);
    }
  };

  // Edit WhatsApp number
  const handleEdit = (item) => {
    setNumberForm({
      country: item.country,
      phone_number: item.phone_number,
      display_order: item.display_order
    });

    setEditingId(item.id);
    setShowNumberForm(true);
    setNumberError("");
  };

  // Delete WhatsApp number
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this WhatsApp number?"
      )
    ) {
      return;
    }

    try {
      setNumberError("");

      await api.delete(
        `/company-settings/whatsapp-numbers/${id}`
      );

      await loadNumbers();
    } catch (err) {
      setNumberError(
        err.response?.data?.message ||
        "Unable to delete WhatsApp number."
      );
    }
  };

  return (
    <div className="admin-settings-page">

      <div className="admin-settings-header">
        <div>
          <h1>Admin Settings</h1>
          <p>
            Manage company contact details and administrator security.
          </p>
        </div>
      </div>

      <div className="admin-settings-grid">

        {/* COMPANY DETAILS */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-icon">▣</div>

            <div>
              <h2>Company Details</h2>
              <p>Manage company contact information</p>
            </div>
          </div>

          <form
            className="company-details-form"
            onSubmit={handleCompanySubmit}
          >
            <h3>Company Information</h3>

            {companyError && (
              <div className="settings-alert error">
                {companyError}
              </div>
            )}

            {companyMessage && (
              <div className="settings-alert success">
                {companyMessage}
              </div>
            )}

            {companyLoading ? (
              <p>Loading company details...</p>
            ) : (
              <>
                {/* Static Company Name */}
                <div className="settings-field">
                  <label>Company Name</label>

                  <input
                    type="text"
                    value={companyData.company_name}
                    readOnly
                    disabled
                  />

                  <small>
                    Company name is fixed and cannot be changed.
                  </small>
                </div>

                {/* Company Email */}
                <div className="settings-field">
                  <label>Company Email *</label>

                  <input
                    type="email"
                    name="email"
                    value={companyData.email || ""}
                    onChange={handleCompanyChange}
                    placeholder="Enter company email"
                    required
                  />
                </div>

                {/* Google Maps URL */}
                <div className="settings-field">
                  <label>Google Maps URL</label>

                  <input
                    type="url"
                    name="google_maps_url"
                    value={companyData.google_maps_url || ""}
                    onChange={handleCompanyChange}
                    placeholder="Paste Google Maps URL"
                  />
                </div>

                {/* English Address */}
                <div className="settings-field">
                  <label>Company Address (English) *</label>

                  <textarea
                    name="address_en"
                    value={companyData.address_en || ""}
                    onChange={handleCompanyChange}
                    rows="3"
                    placeholder="Enter company address in English"
                    required
                  />
                </div>

                {/* Arabic Address */}
                <div className="settings-field">
                  <label>Company Address (Arabic) *</label>

                  <textarea
                    name="address_ar"
                    value={companyData.address_ar || ""}
                    onChange={handleCompanyChange}
                    rows="3"
                    dir="rtl"
                    placeholder="أدخل عنوان الشركة باللغة العربية"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={companySaving}
                >
                  {companySaving
                    ? "Saving..."
                    : "Save Company Details"}
                </button>
              </>
            )}
          </form>

          {/* WHATSAPP NUMBERS */}
          <div className="whatsapp-section-heading">
            <div>
              <h3>WhatsApp Numbers</h3>
              <p>Manage your company contact numbers</p>
            </div>

            <button
              type="button"
              className="whatsapp-add-btn"
              onClick={() => {
                resetNumberForm();
                setShowNumberForm(true);
              }}
            >
              + Add Number
            </button>
          </div>

          {numberError && (
            <div className="settings-alert error">
              {numberError}
            </div>
          )}

          {numbersLoading ? (
            <p className="whatsapp-empty">Loading numbers...</p>
          ) : numbers.length === 0 ? (
            <p className="whatsapp-empty">
              No WhatsApp numbers found.
            </p>
          ) : (
            <div className="whatsapp-list">
              {numbers.map((item) => (
                <div className="whatsapp-item" key={item.id}>

                  <div className="whatsapp-contact-info">
                    <span className="whatsapp-country">
                      {item.country}
                    </span>

                    <span className="whatsapp-number">
                      {item.phone_number}
                    </span>
                  </div>

                  <div className="whatsapp-actions">
                    <button
                      type="button"
                      className="whatsapp-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="whatsapp-delete-btn"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* ADD / EDIT WHATSAPP FORM */}
          {showNumberForm && (
            <form
              className="whatsapp-number-form"
              onSubmit={handleNumberSubmit}
            >
              <h3>
                {editingId
                  ? "Edit WhatsApp Number"
                  : "Add WhatsApp Number"}
              </h3>

              <div className="settings-field">
                <label>Country *</label>

                <input
                  type="text"
                  value={numberForm.country}
                  onChange={(e) =>
                    setNumberForm((prev) => ({
                      ...prev,
                      country: e.target.value
                    }))
                  }
                  placeholder="e.g. UAE, UK, India"
                  maxLength="100"
                  required
                />
              </div>

              <div className="settings-field">
                <label>WhatsApp Number *</label>

                <input
                  type="tel"
                  value={numberForm.phone_number}
                  onChange={(e) =>
                    setNumberForm((prev) => ({
                      ...prev,
                      phone_number: e.target.value
                    }))
                  }
                  placeholder="Enter number with country code"
                  maxLength="30"
                  required
                />
              </div>

              <div className="settings-field">
                <label>Display Order</label>

                <input
                  type="number"
                  min="0"
                  value={numberForm.display_order}
                  onChange={(e) =>
                    setNumberForm((prev) => ({
                      ...prev,
                      display_order: e.target.value
                    }))
                  }
                />
              </div>

              <div className="whatsapp-form-actions">
                <button
                  type="button"
                  className="whatsapp-cancel-btn"
                  onClick={resetNumberForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingNumber}
                >
                  {savingNumber
                    ? "Saving..."
                    : editingId
                    ? "Update Number"
                    : "Save Number"}
                </button>
              </div>
            </form>
          )}

        </section>

        {/* CHANGE PASSWORD */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-icon">♙</div>

            <div>
              <h2>Change Password</h2>
              <p>
                Update the password for your administrator account
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit}>

            {error && (
              <div className="settings-alert error">
                {error}
              </div>
            )}

            {message && (
              <div className="settings-alert success">
                {message}
              </div>
            )}

            <div className="password-fields">

              <div className="settings-field">
                <label>Current Password</label>

                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handlePasswordChange}
                  autoComplete="current-password"
                  required
                />
              </div>

              <div className="settings-field">
                <label>New Password</label>

                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handlePasswordChange}
                  minLength="8"
                  autoComplete="new-password"
                  required
                />
              </div>

              <div className="settings-field">
                <label>Confirm Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handlePasswordChange}
                  autoComplete="new-password"
                  required
                />
              </div>

            </div>

            <div className="settings-form-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Save"}
              </button>
            </div>

          </form>
        </section>

      </div>
    </div>
  );
};

export default AdminSettings;
