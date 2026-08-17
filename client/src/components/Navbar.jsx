import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        <img src="/logo.svg" alt="Logo" />
      </Link>
      <div className="navlinks">
        <Link to="/">Home</Link>
        <Link to="/builder">Builder</Link>
        <Link to="/templates">Templates</Link>
        <Link to="/ats">ATS Checker</Link>
        <Link to="/dashboard">Dashboard</Link>
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
              👤 {user.name || user.email}
            </span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
