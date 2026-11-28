
import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();

  // Find the selected project
  const project = projects.find(
    (item) => String(item.id) === String(id)
  );

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <p>The selected project could not be found.</p>

        <Link to="/#projects" className="project-back-button">
          ← Back to All Projects
        </Link>
      </div>
    );
  }

  return (
    <section className="project-details-page">

      {/* PROJECT HERO */}
      <div className="project-details-hero">
        <img
          src={project.image}
          alt={project.title}
        />

        <div className="project-details-overlay">
          <p>OUR PROJECTS</p>

          <h1>{project.title}</h1>

          <span>{project.location}</span>
        </div>
      </div>

      {/* PROJECT CONTENT */}
      <div className="project-details-content">

        {/* PROJECT OVERVIEW */}
        <div className="project-details-main">
          <p className="section-label">
            PROJECT OVERVIEW
          </p>

          <h2>{project.title}</h2>

          <p className="project-full-description">
            {project.description}
          </p>
        </div>

        {/* PROJECT INFORMATION */}
        <div className="project-details-info">

          <h3>Project Information</h3>

          <div className="detail-row">
            <span>Project Name</span>
            <strong>{project.title}</strong>
          </div>

          <div className="detail-row">
            <span>Location</span>
            <strong>{project.location}</strong>
          </div>

          <div className="detail-row">
            <span>Project Type</span>
            <strong>{project.type}</strong>
          </div>

          <div className="detail-row">
            <span>Project Status</span>
            <strong>{project.status}</strong>
          </div>

        </div>
      </div>

      {/* BACK BUTTON */}
      <div className="project-back-link">
        <Link
          to="/#projects"
          className="project-back-button"
        >
          ← Back to All Projects
        </Link>
      </div>

    </section>
  );
}

export default ProjectDetails;
