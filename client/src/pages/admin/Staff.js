
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./Staff.css";

function Staff() {
  const navigate = useNavigate();

  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStaff = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/staff");
      setStaff(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load staff members."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const filteredStaff = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return staff;

    return staff.filter((item) =>
      [
        item.name,
        item.email,
        item.phone,
        item.designation
      ].some((field) =>
        String(field || "").toLowerCase().includes(value)
      )
    );
  }, [staff, search]);

  return (
    <div className="staff-page">
      <div className="staff-page-header">
        <div>
          <h2>Staff</h2>
          <p>
            Staff names can be assigned to enquiries, candidates,
            and applications.
          </p>
        </div>

        <button
          className="staff-add-btn"
          onClick={() => navigate("/admin/staff/add")}
        >
          Add staff
        </button>
      </div>

      <div className="staff-toolbar">
        <input
          type="text"
          placeholder="Search staff..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && (
        <div className="staff-error">
          {error}
          <button onClick={fetchStaff}>Retry</button>
        </div>
      )}

      <div className="staff-table-card">
        <div className="staff-table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th>Full name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="staff-empty">
                    Loading staff members...
                  </td>
                </tr>
              ) : filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan="5" className="staff-empty">
                    {search
                      ? "No matching staff members found."
                      : "No staff members found."}
                  </td>
                </tr>
              ) : (
                filteredStaff.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email || "-"}</td>
                    <td>{item.phone || "-"}</td>
                    <td>{item.designation || "-"}</td>
                    <td>
                      <button
                        className="staff-edit-btn"
                        onClick={() =>
                          navigate(`/admin/staff/${item.id}`)
                        }
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Staff;
