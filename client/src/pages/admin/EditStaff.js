
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "./StaffForm.css";

function EditStaff() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    is_active: true
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await api.get(`/staff/${id}`);
        const staff = response.data.data;

        setForm({
          name: staff.name || "",
          email: staff.email || "",
          phone: staff.phone || "",
          designation: staff.designation || "",
          is_active: Boolean(staff.is_active)
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load staff member."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Full name and email are required.");
      return;
    }

    try {
      setSaving(true);

      await api.put(`/staff/${id}`, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        designation: form.designation.trim() || null,
        is_active: form.is_active ? 1 : 0
      });

      navigate("/admin/staff");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update staff member."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this staff member?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await api.delete(`/staff/${id}`);
      navigate("/admin/staff");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to deactivate staff member."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="staff-form-page">
        Loading staff information...
      </div>
    );
  }

  return (
    <div className="staff-form-page">
      <button
        className="staff-back-btn"
        onClick={() => navigate("/admin/staff")}
      >
        ← Back
      </button>

      <h2>Edit staff</h2>

      {error && <div className="staff-form-error">{error}</div>}

      <form className="staff-form-card" onSubmit={handleUpdate}>
        <div className="staff-form-field">
          <label>Full name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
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
          />
        </div>

        <div className="staff-form-field">
          <label>Role</label>
          <input
            name="designation"
            value={form.designation}
            onChange={handleChange}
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
          disabled={saving || deleting}
        >
          {saving ? "Updating..." : "Save"}
        </button>
      </form>

      <button
        type="button"
        className="staff-delete-btn"
        onClick={handleDelete}
        disabled={saving || deleting}
      >
        {deleting ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}

export default EditStaff;
