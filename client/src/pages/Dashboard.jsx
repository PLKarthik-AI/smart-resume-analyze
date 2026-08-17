import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const {
    resume,
    resumesList,
    saveToDatabase,
    loadResume,
    deleteResume,
    reset,
    saving
  } = useResume();

  const [message, setMessage] = useState("");
  const nav = useNavigate();

  const handleSaveCurrent = async () => {
    try {
      await saveToDatabase();
      setMessage("Resume saved successfully to database!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage(`Save failed: ${err.message}`);
    }
  };

  const handleLoad = (item) => {
    loadResume(item);
    nav("/builder");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this resume?")) {
      try {
        await deleteResume(id);
        setMessage("Resume deleted.");
        setTimeout(() => setMessage(""), 3000);
      } catch (err) {
        setMessage(`Delete failed: ${err.message}`);
      }
    }
  };

  return (
    <div className="page">
      <span className="eyebrow">DASHBOARD</span>
      <h1>Welcome back{user ? `, ${user.name || user.email}` : ""}</h1>

      {message && (
        <div style={{ padding: "0.75rem 1rem", backgroundColor: "#e0e7ff", color: "#3730a3", borderRadius: "8px", marginBottom: "1.5rem" }}>
          {message}
        </div>
      )}

      <div className="dashboard-grid" style={{ marginBottom: "2rem" }}>
        <div className="dash-card">
          <b>Current Template</b>
          <strong style={{ textTransform: "capitalize" }}>{resume.template}</strong>
          <Link to="/builder">Edit Current Draft →</Link>
        </div>
        <div className="dash-card">
          <b>Skills Added</b>
          <strong>{resume.skills.length}</strong>
          <span>skills in current draft</span>
        </div>
        <div className="dash-card">
          <b>Projects Added</b>
          <strong>{resume.projects.length}</strong>
          <span>projects in current draft</span>
        </div>
      </div>

      <div className="tool-card" style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2>My Cloud Resumes</h2>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="primary" onClick={handleSaveCurrent} disabled={saving}>
              {saving ? "Saving..." : "Save Current to Cloud"}
            </button>
            <button className="secondary" onClick={() => { reset(); nav("/builder"); }}>
              Create New Draft
            </button>
          </div>
        </div>

        {!user ? (
          <p className="muted">
            Log in to save and sync your resumes to the cloud database.
          </p>
        ) : resumesList.length === 0 ? (
          <p className="muted">No cloud resumes saved yet. Click "Save Current to Cloud" to store your resume.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {resumesList.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  justify: "space-between",
                  alignItems: "center",
                  padding: "1rem",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  background: "#fff"
                }}
              >
                <div>
                  <h4 style={{ margin: 0 }}>{item.title || "Untitled Resume"}</h4>
                  <span className="muted" style={{ fontSize: "0.8rem" }}>
                    Last updated: {new Date(item.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button className="primary" onClick={() => handleLoad(item)}>
                    Load into Builder
                  </button>
                  <button
                    style={{ background: "#ef4444", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "6px", cursor: "pointer" }}
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
