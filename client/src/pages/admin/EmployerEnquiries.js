import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  RefreshCw,
  Search,
  Plus,
  Eye,
  X,
  Filter,
  Users,
  Trash2
} from "lucide-react";

import api from "../../services/api";
import "./EmployerEnquiries.css";

const statuses = [
  "New",
  "Connected",
  "Follow-up",
  "Converted",
  "Rejected"
];

const EmployerEnquiries = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    location.state?.successMessage || ""
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    status: ""
  });

  const fetchEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employer-enquiries");

      const result = response.data.data || [];

      setEnquiries(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Fetch employer enquiries error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load employer enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);
const handleDelete = async (id, companyName) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete the enquiry for "${companyName}"?`
  );

  if (!confirmed) return;

  try {
    setError("");
    setSuccess("");

    await api.delete(`/employer-enquiries/${id}`);

    setEnquiries((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSuccess("Employer enquiry deleted successfully.");
  } catch (err) {
    console.error("Delete employer enquiry error:", err);

    setError(
      err.response?.data?.message ||
      "Unable to delete employer enquiry."
    );
  }
};
  const handleFilter = () => {
    setAppliedFilters({
      search: search.trim().toLowerCase(),
      status: statusFilter
    });
  };

  const handleReset = () => {
    setSearch("");
    setStatusFilter("");

    setAppliedFilters({
      search: "",
      status: ""
    });
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const searchableText = [
      item.id,
      item.company_name,
      item.contact_person,
      item.email,
      item.phone,
      item.company_location,
      item.industry,
      item.number_of_positions,
      item.recruitment_requirements,
      item.assigned_staff_name
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      (!appliedFilters.search ||
        searchableText.includes(appliedFilters.search)) &&
      (!appliedFilters.status ||
        item.job_status === appliedFilters.status)
    );
  });

  const formatDate = (date) => {
    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return "—";
    }

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    return `employer-status status-${(status || "new")
      .toLowerCase()
      .replace(/\s+/g, "-")}`;
  };

  return (
    <div className="employer-enquiries-page">
      {/* PAGE HEADING */}
      <div className="employer-page-heading">
        <div>
          <span>HADI-AL-RUHYA MANAGEMENT CONSULTANCY</span>

          <h1>Employer Enquiries</h1>

          <p>
            Manage, track and follow up on all employer enquiries.
          </p>
        </div>

        <div className="employer-heading-actions">
          <button
            type="button"
            className="employer-refresh-button"
            onClick={fetchEnquiries}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="employer-add-button"
            onClick={() =>
              navigate("/admin/employer-enquiries/add")
            }
          >
            <Plus size={17} />
            Add Enquiry
          </button>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="employer-alert employer-alert-error">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Close error message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="employer-alert employer-alert-success">
          <span>{success}</span>

          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Close success message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* SUMMARY CARD */}
      <div className="employer-summary-card">
        <div className="employer-summary-icon">
          <Users size={21} />
        </div>

        <div>
          <span>Total Employer Enquiries</span>
          <strong>{enquiries.length}</strong>
        </div>
      </div>

      {/* ENQUIRIES TABLE PANEL */}
      <div className="employer-enquiries-panel">
        <div className="employer-table-heading">
          <div>
            <h2>View Enquiries</h2>

            <p>
              Showing {filteredEnquiries.length} of{" "}
              {enquiries.length} enquiries
            </p>
          </div>
        </div>

        {/* FILTERS */}
        <div className="employer-filters">
          <div className="employer-filter-search">
            <Search size={16} />

            <input
              type="search"
              placeholder="Search company, contact, email, industry..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleFilter();
                }
              }}
            />
          </div>


          <button
            type="button"
            className="employer-filter-button"
            onClick={handleFilter}
          >
            <Filter size={15} />
            Filter
          </button>

          <button
            type="button"
            className="employer-reset-button"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="employer-empty">
            <RefreshCw
              size={23}
              className="employer-loading-icon"
            />

            <p>Loading employer enquiries...</p>
          </div>
        ) : filteredEnquiries.length === 0 ? (
          /* EMPTY STATE */
          <div className="employer-empty">
            <Users size={30} />
            <p>No employer enquiries found.</p>
          </div>
        ) : (
          /* TABLE */
          <div className="employer-table-wrapper">
            <table className="employer-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Company Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Industry</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td className="employer-name-cell">
                      <strong>
                        {item.company_name || "—"}
                      </strong>

                      {item.contact_person && (
                        <small>{item.contact_person}</small>
                      )}
                    </td>

                    <td>{item.email || "—"}</td>

                    <td>{item.phone || "—"}</td>

                    <td>{item.industry || "—"}</td>

                    
                    <td>
  <div className="employer-action-buttons">
    <button
      type="button"
      className="employer-view-button"
      onClick={() =>
        navigate(`/admin/employer-enquiries/${item.id}`)
      }
    >
      <Eye size={15} />
      View
    </button>

    <button
      type="button"
      className="employer-delete-button"
      onClick={() =>
        handleDelete(item.id, item.company_name)
      }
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

export default EmployerEnquiries;