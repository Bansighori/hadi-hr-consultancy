
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "./ServiceForm.css";

const EditService = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image_path: "",
    display_order: 0,
    status: "Published"
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    if (/^https?:\/\//i.test(imagePath)) return imagePath;

    const apiUrl =
      process.env.REACT_APP_API_URL || "http://localhost:5000/api";

    const serverUrl = apiUrl.replace(/\/api\/?$/, "");

    return `${serverUrl}/${imagePath.replace(/^\/+/, "")}`;
  };

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await api.get(`/services/${id}`);
        const service = response.data?.data;

        if (!service) {
          setError("Service not found.");
          return;
        }

        setFormData({
          title: service.title || "",
          category: service.category || "",
          description: service.description || "",
          image_path: service.image_path || "",
          display_order: service.display_order ?? 0,
          status: service.status || "Published"
        });

        setPreview(getImageUrl(service.image_path));
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load service."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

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
      setSaving(true);
      setError("");

      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      if (image) {
        payload.append("service_image", image);
      }

      await api.put(`/services/${id}`, payload);

      alert("Service updated successfully!");
      navigate("/admin/services");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update service."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="service-form-page">
        <p>Loading service details...</p>
      </div>
    );
  }

  return (
    <div className="service-form-page">
      <div className="service-form-heading">
        <div>
          <h1>Edit Service</h1>
          <p>Update your consultancy service details.</p>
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

              <small>Choose a new photo to replace the current one. Maximum 4 MB.</small>

              {preview && (
                <div className="service-image-preview">
                  <img src={preview} alt="Service preview" />
                  <button
                    type="button"
                    onClick={() => {
                      if (preview.startsWith("blob:")) {
                        URL.revokeObjectURL(preview);
                      }

                      setImage(null);
                      setPreview("");
                      setFormData((prev) => ({
                        ...prev,
                        image_path: ""
                      }));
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
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Service"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditService;
