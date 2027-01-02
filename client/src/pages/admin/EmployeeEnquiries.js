
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  RefreshCw,
  Search,
  Plus,
  Eye,
  X,
  Users,
  Trash2
} from "lucide-react";

import api from "../../services/api";
import "./EmployeeEnquiries.css";

const statuses = [
  "New",
  "Connected",
  "Follow-up",
  "Converted",
  "Rejected"
];

const EmployeeEnquiries = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(location.state?.success || "");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employee-enquiries");
      const result = response.data.data || [];

      setEnquiries(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load employee enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const searchableText = [
        item.id,
        item.full_name,
        item.email,
        item.calling_number,
        item.whatsapp_number,
        item.service,
        item.inquiry_type,
        item.current_location,
        item.preferred_job,
        item.experience,
        item.message,
        item.additional_info,
        item.assigned_staff_name,
        item.job_status
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.trim().toLowerCase()
      );

      // Database value Recruitment is displayed as Employee Enquiry.
      const matchesType =
        !typeFilter ||
        (typeFilter === "Contact" &&
          item.inquiry_type === "Contact") ||
        (typeFilter === "Recruitment" &&
          item.inquiry_type === "Recruitment");

      const matchesStatus =
        !statusFilter ||
        (item.job_status || "New") === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [enquiries, search, typeFilter, statusFilter]);

  const handleDeleteEnquiry = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this enquiry?"
  );

  if (!confirmed) return;

  try {
    setError("");
    setSuccess("");

    await api.delete(`/employee-enquiries/${id}`);

    setSuccess("Enquiry deleted successfully.");

    await fetchEnquiries();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to delete enquiry."
    );
  }
};

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    return `employee-status status-${(status || "new")
      .toLowerCase()
      .replace(/\s+/g, "-")}`;
  };

  const handleViewEnquiry = (id) => {
    navigate(`/admin/employee-enquiries/${id}`);
  };

  const handleAddEnquiry = () => {
    navigate("/admin/employee-enquiries/add");
  };

  return (
    <div className="employee-enquiries-page">

      <div className="employee-page-heading">
        <div>
          <span>HADI-AL-RUHYA MANAGEMENT CONSULTANCY</span>
          <h1>Employee Enquiries</h1>
          <p>
            Manage, track and follow up on all employee enquiries.
          </p>
        </div>

        <div className="employee-heading-actions">
          <button
            className="employee-refresh-button"
            onClick={fetchEnquiries}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            className="employee-add-button"
            onClick={handleAddEnquiry}
          >
            <Plus size={17} />
            Add Enquiry
          </button>
        </div>
      </div>

      {error && (
        <div className="employee-alert employee-alert-error">
          {error}
          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="employee-alert employee-alert-success">
          {success}
          <button onClick={() => setSuccess("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <div className="employee-summary-card">
        <div className="employee-summary-icon">
          <Users size={21} />
        </div>

        <div>
          <span>Total Employee Enquiries</span>
          <strong>{enquiries.length}</strong>
        </div>
      </div>

      <div className="employee-enquiries-panel">

        <div className="employee-table-heading">
          <div>
            <h2>View Enquiries</h2>
            <p>
              Showing {filteredEnquiries.length} of {enquiries.length} enquiries
            </p>
          </div>
        </div>

        {/* FILTERS */}
        <div className="employee-filters">

          <div className="employee-filter-search">
            <Search size={16} />

            <input
              type="search"
              placeholder="Search by name, email, phone, job role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">All Enquiry Types</option>
            <option value="Contact">Contact</option>
            <option value="Recruitment">Employee Enquiry</option>
          </select>

          

        </div>

        {loading ? (
          <div className="employee-empty">
            <RefreshCw
              size={23}
              className="employee-loading-icon"
            />
            <p>Loading employee enquiries...</p>
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="employee-empty">
            <Users size={30} />
            <p>No employee enquiries found.</p>
          </div>
        ) : (
          <div className="employee-table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Related</th>
                  <th>Additional Info</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td className="employee-name-cell">
                      {item.full_name || "—"}
                    </td>

                    <td>{item.email || "—"}</td>

                    <td>
                      {item.calling_number ||
                        item.whatsapp_number ||
                        "—"}
                    </td>

                    <td>
                      {item.service || "—"}
                    </td>

                   

                    <td className="employee-remark-cell">
  {item.additional_info ||
    item.message ||
    "—"}
</td>

                    <td>
  <div className="employee-action-buttons">
    <button
      className="employee-view-button"
      onClick={() => handleViewEnquiry(item.id)}
      title="View enquiry"
    >
      <Eye size={15} />
      View
    </button>

    <button
      className="employee-delete-button"
      onClick={() => handleDeleteEnquiry(item.id)}
      title="Delete enquiry"
    >
      <Trash2 size={15} />
      Delete
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default EmployeeEnquiries;
