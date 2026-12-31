
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./ServiceForm.css";

const AddService = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    display_order: 0,
    status: "Published"
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("Image size must not exceed 4 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      if (image) {
        payload.append("service_image", image);
      }

      await api.post("/services", payload);

      alert("Service added successfully!");
      navigate("/admin/services");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add service."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="service-form-page">
      <div className="service-form-heading">
        <div>
          <h1>Add Service</h1>
          <p>Create a new consultancy service.</p>
        </div>

        <button
          type="button"
          className="service-back-btn"
          onClick={() => navigate("/admin/services")}
        >
          Back to Services
        </button>
      </div>

      <form className="service-form-card" onSubmit={handleSubmit}>
        {error && <div className="service-form-error">{error}</div>}

        <div className="service-form-grid">
          <div className="service-form-group">
            <label>Service Title *</label>
            <input
              type="text"
              name="title"
              placeholder="Enter service title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="service-form-group">
            <label>Service Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Service Category</option>
              <option value="services-recruitment">Recruitment</option>
              <option value="services-uae-visa">UAE Visa Services</option>
              <option value="services-international">
                International Services
              </option>
              <option value="services-additional">
                Additional Services
              </option>
            </select>
          </div>

          <div className="service-form-group full-width">
            <label>Service Description</label>
            <textarea
              name="description"
              placeholder="Enter service description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="service-form-group full-width">
            <label>Service Photo</label>

            <div className="service-image-upload">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
              />

              <small>JPG, PNG or WEBP. Maximum size: 4 MB.</small>

              {preview && (
                <div className="service-image-preview">
                  <img src={preview} alt="Service preview" />
                  <button
                    type="button"
                    onClick={() => {
                      URL.revokeObjectURL(preview);
                      setImage(null);
                      setPreview("");
                    }}
                  >
                    Remove Image
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="service-form-group">
            <label>Display Order</label>
            <input
              type="number"
              name="display_order"
              min="0"
              value={formData.display_order}
              onChange={handleChange}
            />
          </div>

          <div className="service-form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Published">Published</option>
              <option value="Hidden">Hidden</option>
            </select>
          </div>
        </div>

        <div className="service-form-actions">
          <button
            type="button"
            className="service-cancel-btn"
            onClick={() => navigate("/admin/services")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="service-save-btn"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Service"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddService;
