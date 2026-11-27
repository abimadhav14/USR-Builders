
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const emptyProject = {
  title: "",
  location: "",
  type: "Residential",
  status: "Ongoing",
  image: "",
  description: ""
};

// Handles both array responses and common wrapped API responses.
function getArray(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.projects)) return data.projects;
  if (Array.isArray(data?.enquiries)) return data.enquiries;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [auth, setAuth] = useState(
    () => sessionStorage.getItem("usrBuildersAdminAuth")
  );

  const [activeTab, setActiveTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [enquiryError, setEnquiryError] = useState("");
  const [notice, setNotice] = useState("");

  const apiRequest = useCallback(
    async (path, options = {}) => {
      if (!auth) {
        throw new Error("Admin login session not found. Please log in again.");
      }

      const response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
          Authorization: `Basic ${auth}`,
          ...(options.body
            ? { "Content-Type": "application/json" }
            : {}),
          ...options.headers
        }
      });

      const contentType = response.headers.get("content-type") || "";

      let result;

      if (contentType.includes("application/json")) {
        result = await response.json();
      } else {
        result = await response.text();
      }

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("usrBuildersAdminAuth");
          setAuth(null);
          navigate("/admin");
        }

        throw new Error(
          result?.message ||
          (typeof result === "string" && result) ||
          `Request failed with status ${response.status}`
        );
      }

      return result;
    },
    [auth, navigate]
  );

  const loadDashboard = useCallback(async () => {
    if (!auth) {
      navigate("/admin");
      return;
    }

    setLoading(true);
    setError("");
    setEnquiryError("");

    // Load projects independently so an enquiry API error
    // cannot prevent the project list from appearing.
    try {
      const projectData = await apiRequest("/api/admin/projects");
      setProjects(getArray(projectData));
    } catch (requestError) {
      setProjects([]);
      setError(
        "Unable to load projects: " + requestError.message
      );
    }

    // Load enquiries separately.
    try {
      const enquiryData = await apiRequest("/api/enquiries");
      setEnquiries(getArray(enquiryData));
    } catch (requestError) {
      setEnquiries([]);
      setEnquiryError(
        "Unable to load enquiries: " + requestError.message
      );
    }

    setLoading(false);
  }, [apiRequest, auth, navigate]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setProjectForm((current) => ({
      ...current,
      [name]: value
    }));
  };

  const resetForm = () => {
    setProjectForm({ ...emptyProject });
    setEditingId(null);
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const isEditing = editingId !== null;

      await apiRequest(
        isEditing
          ? `/api/admin/projects/${editingId}`
          : "/api/admin/projects",
        {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify(projectForm)
        }
      );

      setNotice(
        isEditing
          ? "Project updated successfully."
          : "Project added successfully."
      );

      resetForm();
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project.id);

    setProjectForm({
      title: project.title || "",
      location: project.location || "",
      type: project.type || "Residential",
      status: project.status || "Ongoing",
      image: project.image || "",
      description: project.description || ""
    });

    setActiveTab("projects");
    setNotice("Edit the project details and save your changes.");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await apiRequest(`/api/admin/projects/${id}`, {
        method: "DELETE"
      });

      setNotice("Project deleted successfully.");

      if (editingId === id) {
        resetForm();
      }

      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("usrBuildersAdminAuth");
    setAuth(null);
    navigate("/admin");
  };

  if (loading) {
    return (
      <main className="admin-dashboard-page">
        <p className="admin-loading">
          Loading admin dashboard...
        </p>
      </main>
    );
  }

  return (
    <main className="admin-dashboard-page">

      <header className="admin-topbar">
        <div>
          <p className="admin-eyebrow">USR BUILDERS</p>
          <h1>Admin Dashboard</h1>
        </div>

        <div className="admin-topbar-actions">
          <a href="/" className="admin-outline-button">
            View Website
          </a>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <section className="admin-stats">

        <article className="admin-stat-card">
          <span>Total Projects</span>
          <strong>{projects.length}</strong>
        </article>

        <article className="admin-stat-card">
          <span>Customer Enquiries</span>
          <strong>{enquiries.length}</strong>
        </article>

      </section>

      <nav className="admin-tabs">
        <button
          type="button"
          className={activeTab === "projects" ? "active" : ""}
          onClick={() => setActiveTab("projects")}
        >
          Project Management
        </button>

        <button
          type="button"
          className={activeTab === "enquiries" ? "active" : ""}
          onClick={() => setActiveTab("enquiries")}
        >
          Customer Enquiries
        </button>
      </nav>

      {error && (
        <p className="admin-error admin-alert">
          {error}
        </p>
      )}

      {notice && (
        <p className="admin-success admin-alert">
          {notice}
        </p>
      )}

      {activeTab === "projects" && (
        <section className="admin-content-grid">

          {/* Add or Edit Project */}
          <div className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <p className="admin-eyebrow">PROJECT DETAILS</p>
                <h2>
                  {editingId ? "Edit Project" : "Add New Project"}
                </h2>
              </div>
            </div>

            <form
              className="admin-form admin-project-form"
              onSubmit={handleProjectSubmit}
            >

              <label htmlFor="project-title">
                Project Name
              </label>
              <input
                id="project-title"
                name="title"
                value={projectForm.title}
                onChange={handleFormChange}
                required
              />

              <label htmlFor="project-location">
                Location
              </label>
              <input
                id="project-location"
                name="location"
                value={projectForm.location}
                onChange={handleFormChange}
                required
              />

              <label htmlFor="project-type">
                Project Type
              </label>
              <select
                id="project-type"
                name="type"
                value={projectForm.type}
                onChange={handleFormChange}
              >
                <option>Residential</option>
                <option>Commercial</option>
                <option>Renovation</option>
                <option>Interior Design</option>
              </select>

              <label htmlFor="project-status">
                Status
              </label>
              <select
                id="project-status"
                name="status"
                value={projectForm.status}
                onChange={handleFormChange}
              >
                <option>Ongoing</option>
                <option>Completed</option>
              </select>

              <label htmlFor="project-image">
                Image URL
              </label>
              <input
                id="project-image"
                name="image"
                type="url"
                value={projectForm.image}
                onChange={handleFormChange}
                placeholder="https://example.com/project.jpg"
              />

              <label htmlFor="project-description">
                Description
              </label>
              <textarea
                id="project-description"
                name="description"
                rows="4"
                value={projectForm.description}
                onChange={handleFormChange}
                required
              />

              <div className="admin-form-actions">
                <button
                  className="admin-primary-button"
                  type="submit"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Project"
                    : "Add Project"}
                </button>

                {editingId !== null && (
                  <button
                    className="admin-cancel-button"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

            </form>
          </div>

          {/* Project List */}
          <div className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <p className="admin-eyebrow">YOUR PORTFOLIO</p>
                <h2>All Projects</h2>
              </div>

              <span className="admin-count">
                {projects.length} projects
              </span>
            </div>

            {projects.length === 0 ? (
              <p className="admin-empty">
                No projects found.
              </p>
            ) : (
              <div className="admin-project-list">

                {projects.map((project) => (
                  <article
                    className="admin-project-item"
                    key={project.id}
                  >

                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title || "Project"}
                      />
                    )}

                    <div className="admin-project-details">
                      <h3>{project.title}</h3>

                      <p>
                        {project.location} · {project.type}
                      </p>

                      <span
                        className={`admin-status ${
                          project.status === "Completed"
                            ? "completed"
                            : "ongoing"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="admin-item-actions">
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete"
                        onClick={() => handleDelete(project.id)}
                      >
                        Delete
                      </button>
                    </div>

                  </article>
                ))}

              </div>
            )}

          </div>
        </section>
      )}

      {activeTab === "enquiries" && (
        <section className="admin-panel admin-enquiries-panel">

          <div className="admin-panel-heading">
            <div>
              <p className="admin-eyebrow">
                CUSTOMER COMMUNICATION
              </p>
              <h2>Customer Enquiries</h2>
            </div>

            <span className="admin-count">
              {enquiries.length} enquiries
            </span>
          </div>

          {enquiryError && (
            <p className="admin-error">
              {enquiryError}
            </p>
          )}

          {enquiries.length === 0 ? (
            <p className="admin-empty">
              No customer enquiries are available yet.
              Submit a test enquiry from the website.
            </p>
          ) : (
            <div className="admin-enquiry-list">

              {enquiries.map((enquiry) => (
                <article
                  className="admin-enquiry-item"
                  key={enquiry.id}
                >

                  <div className="admin-enquiry-title">
                    <h3>{enquiry.name}</h3>
                    <span>Enquiry #{enquiry.id}</span>
                  </div>

                  <p>
                    <strong>Email:</strong> {enquiry.email}
                  </p>

                  <p>
                    <strong>Phone:</strong> {enquiry.phone}
                  </p>

                  <p>
                    <strong>Construction:</strong>{" "}
                    {enquiry.constructionType}
                  </p>

                  <p>
                    <strong>Requirements:</strong>{" "}
                    {enquiry.requirements}
                  </p>

                  {enquiry.message && (
                    <p>
                      <strong>Message:</strong> {enquiry.message}
                    </p>
                  )}

                </article>
              ))}

            </div>
          )}

        </section>
      )}

      <p className="admin-demo-note">
        Development note: project and enquiry data are currently
        stored in backend memory. They will reset when the
        Spring Boot application restarts.
      </p>

    </main>
  );
}

export default AdminDashboard;
