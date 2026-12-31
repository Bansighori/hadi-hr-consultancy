
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./Candidates.css";

const stages = [
  "New",
  "Shortlisted",
  "Interview scheduled",
  "Interview completed",
  "Selected",
  "Hired",
  "Rejected",
  "Active",
  "Inactive"
];

const Candidates = () => {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [job, setJob] = useState("");
  const [stage, setStage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/candidates");

      if (response.data.success) {
        setCandidates(response.data.data || []);
      } else {
        setError("Unable to load candidates.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load candidates."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Get unique job titles for the filter
  const jobs = useMemo(() => {
    return [
      ...new Map(
        candidates
          .filter(item => item.applied_job_id)
          .map(item => [
            item.applied_job_id,
            {
              id: item.applied_job_id,
              title: item.job_title || `Job #${item.applied_job_id}`
            }
          ])
      ).values()
    ];
  }, [candidates]);

  const filteredCandidates = candidates.filter(candidate => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (candidate.full_name || "").toLowerCase().includes(searchText) ||
      (candidate.email || "").toLowerCase().includes(searchText) ||
      (candidate.phone || "").toLowerCase().includes(searchText) ||
      (candidate.job_title || "").toLowerCase().includes(searchText);

    const matchesJob =
      !job || String(candidate.applied_job_id) === job;

    const matchesStage =
      !stage || candidate.stage === stage;

    return matchesSearch && matchesJob && matchesStage;
  });

  const updateStage = async (candidateId, newStage) => {
    try {
      setUpdatingId(candidateId);
      setError("");
      setSuccess("");

      await api.patch(`/candidates/${candidateId}/stage`, {
        stage: newStage
      });

      setCandidates(prev =>
        prev.map(candidate =>
          candidate.id === candidateId
            ? { ...candidate, stage: newStage }
            : candidate
        )
      );

      setSuccess("Candidate stage updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update candidate stage."
      );
      await fetchCandidates();
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteCandidate = async (candidate) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${candidate.full_name}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(candidate.id);
      setError("");
      setSuccess("");

      await api.delete(`/candidates/${candidate.id}`);

      setCandidates(prev =>
        prev.filter(item => item.id !== candidate.id)
      );

      setSuccess("Candidate deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete candidate."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="candidates-page">

      <div className="candidates-heading">
        <div>
          <h2>Candidate Management</h2>
          <p>
            Manage candidates, view their applied job titles
            and track their recruitment progress.
          </p>
        </div>

        <button
          className="candidate-add-btn"
          onClick={() => navigate("/admin/candidates/add")}
        >
          + Add candidate
        </button>
      </div>

      {success && (
        <div className="candidate-alert candidate-success">
          {success}
        </div>
      )}

      {error && (
        <div className="candidate-alert candidate-error">
          {error}
        </div>
      )}

      <div className="candidate-filters">

        <input
          type="text"
          placeholder="Search candidate or job"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={job}
          onChange={e => setJob(e.target.value)}
        >
          <option value="">All job titles</option>

          {jobs.map(item => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        <select
          value={stage}
          onChange={e => setStage(e.target.value)}
        >
          <option value="">All stages</option>

          {stages.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          className="candidate-filter-btn"
          onClick={() => {}}
        >
          Filter
        </button>

        <button
          className="candidate-reset-btn"
          onClick={() => {
            setSearch("");
            setJob("");
            setStage("");
          }}
        >
          Reset
        </button>
      </div>

      <div className="candidate-table-card">

        {loading ? (
          <div className="candidate-message">
            Loading candidates...
          </div>
        ) : filteredCandidates.length === 0 ? (
          <div className="candidate-message">
            No candidates found.
          </div>
        ) : (
          <div className="candidate-table-wrapper">
            <table className="candidate-table">

              <thead>
                <tr>
                  <th>Full name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Applied job title</th>
                  <th>Stage</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCandidates.map(candidate => (
                  <tr key={candidate.id}>

                    <td>
                      <strong>{candidate.full_name}</strong>
                    </td>

                    <td>{candidate.email || "—"}</td>

                    <td>{candidate.phone || "—"}</td>

                    <td>
                      {candidate.job_title || "—"}
                    </td>

                    <td>
                      <select
                        className={`candidate-stage-select ${
                          (candidate.stage || "New")
                            .toLowerCase()
                            .replaceAll(" ", "-")
                        }`}
                        value={candidate.stage || "New"}
                        disabled={updatingId === candidate.id}
                        onChange={e =>
                          updateStage(candidate.id, e.target.value)
                        }
                      >
                        {stages.map(item => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <div className="candidate-actions">

                        <button
                          className="candidate-edit-btn"
                          onClick={() =>
                            navigate(`/admin/candidates/edit/${candidate.id}`)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="candidate-delete-btn"
                          disabled={updatingId === candidate.id}
                          onClick={() => deleteCandidate(candidate)}
                        >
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

      <div className="candidate-results-count">
        Showing {filteredCandidates.length} of {candidates.length} candidates
      </div>

    </div>
  );
};

export default Candidates;
