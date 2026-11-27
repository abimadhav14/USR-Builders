
import { useState } from "react";
import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  const statusClass = project.status
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <div className="project-card">

      <div className="project-image">
        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-image-fallback">
            <span>USR BUILDERS</span>
            <p>Project Image Unavailable</p>
          </div>
        )}

        <span className={`project-status ${statusClass}`}>
          {project.status}
        </span>
      </div>

      <div className="project-info">
        <p className="project-location">
          {project.location}
        </p>

        <h3>{project.title}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <Link
          to={`/projects/${project.id}`}
          className="project-details-btn"
        >
          View Details →
        </Link>
      </div>

    </div>
  );
}

export default ProjectCard;
