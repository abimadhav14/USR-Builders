import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Admin.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    const auth = window.btoa(`${username}:${password}`);

    try {
      const response = await fetch(
        `${API_BASE}/api/admin/projects`,
        {
          headers: {
            Authorization: `Basic ${auth}`
          }
        }
      );

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Invalid username or password."
            : "Unable to login. Please check the backend."
        );
      }

      sessionStorage.setItem("usrBuildersAdminAuth", auth);

      navigate("/admin/dashboard");

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to Spring Boot backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-auth-page">

      <div className="admin-auth-card">

        <Link to="/" className="admin-brand">
          USR <span>BUILDERS</span>
        </Link>

        <p className="admin-eyebrow">
          ADMINISTRATION
        </p>

        <h1>Welcome Back</h1>

        <p className="admin-muted">
          Sign in to manage projects and customer enquiries.
        </p>

        <form
          onSubmit={handleSubmit}
          className="admin-form"
        >

          <label>Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="admin-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-primary-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <Link to="/" className="admin-back-link">
          ← Back to Website
        </Link>

      </div>

    </main>
  );
}

export default AdminLogin;