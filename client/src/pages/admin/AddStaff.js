
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./StaffForm.css";

function AddStaff() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    is_active: true
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Full name is required.");
      return;
    }

    if (!form.email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/staff", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        designation: form.designation.trim() || null,
        is_active: form.is_active ? 1 : 0
      });

      navigate("/admin/staff", {
        state: { successMessage: "Staff member added successfully." }
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add staff member."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="staff-form-page">
      <button
        className="staff-back-btn"
        onClick={() => navigate("/admin/staff")}
      >
        ← Back
      </button>

      <h2>Add staff</h2>

      <form className="staff-form-card" onSubmit={handleSubmit}>
        {error && <div className="staff-form-error">{error}</div>}

        <div className="staff-form-field">
          <label>Full name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
        </div>

        <div className="staff-form-field">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
        </div>

        <div className="staff-form-field">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="staff-form-field">
          <label>Role</label>
          <input
            name="designation"
            value={form.designation}
            onChange={handleChange}
            placeholder="Enter role (e.g. HR)"
          />
        </div>

        <label className="staff-active-label">
          <input
            type="checkbox"
            name="is_active"
            checked={form.is_active}
            onChange={handleChange}
          />
          Active
        </label>

        <button
          type="submit"
          className="staff-save-btn"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}

export default AddStaff;
