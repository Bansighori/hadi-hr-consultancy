
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./Services.css";

const Services = () => {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/services");
      setServices(response.data?.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load services."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/services/${id}/status`, { status });
      loadServices();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to hide this service?")) {
      return;
    }

    try {
      await api.delete(`/services/${id}`);
      loadServices();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to hide service.");
    }
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title?.toLowerCase().includes(search.toLowerCase()) ||
      service.category?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || service.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="services-page">
      <div className="services-header">
        <div>
          <h1>Services Management</h1>
          <p>Manage your consultancy services.</p>
        </div>

        <button
          className="service-add-btn"
          onClick={() => navigate("/admin/services/add")}
        >
          + Add Service
        </button>
      </div>

      <div className="services-toolbar">
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Published">Published</option>
          <option value="Hidden">Hidden</option>
        </select>
      </div>

      {error && <div className="services-error">{error}</div>}

      {loading ? (
        <div className="services-loading">Loading services...</div>
      ) : (
        <div className="services-table-card">
          <div className="services-table-wrapper">
            <table className="services-table">
              <thead>
                <tr>
                  <th>Service Title</th>
                  <th>Preferred Job Category</th>
                  <th>Display Order</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredServices.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="services-empty">
                      No services found.
                    </td>
                  </tr>
                ) : (
                  filteredServices.map((service) => (
                    <tr key={service.id}>
                      <td className="service-title-cell">
                        {service.title}
                      </td>

                      <td>
                        {service.category || "Not specified"}
                      </td>

                      <td>{service.display_order}</td>

                      <td>
                        <span
                          className={`service-status ${
                            service.status === "Published"
                              ? "published"
                              : "hidden"
                          }`}
                        >
                          {service.status}
                        </span>
                      </td>

                      <td>
                        <div className="service-actions">
                          <button
                            className="service-edit-btn"
                            onClick={() =>
                              navigate(`/admin/services/edit/${service.id}`)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="service-status-btn"
                            onClick={() =>
                              handleStatusChange(
                                service.id,
                                service.status === "Published"
                                  ? "Hidden"
                                  : "Published"
                              )
                            }
                          >
                            {service.status === "Published"
                              ? "Hide"
                              : "Publish"}
                          </button>

                          <button
                            className="service-delete-btn"
                            onClick={() => handleDelete(service.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
