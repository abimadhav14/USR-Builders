
import { useState } from "react";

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
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-image-placeholder">
            USR Builders
          </div>
        )}

        <span className={`project-status ${statusClass}`}>
          {project.status}
        </span>
      </div>

      <div className="project-info">

        <h3>{project.title}</h3>

        <p className="project-location">
          {project.location}
        </p>

        {project.description && (
          <p className="project-description">
            {project.description}
          </p>
        )}

      </div>

    </div>
  );
}

export default ProjectCard;
