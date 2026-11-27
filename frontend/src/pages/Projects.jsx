
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["Completed", "Ongoing", "Upcoming"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.status.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <p className="section-label">OUR PORTFOLIO</p>

        <h2>
          Building Dreams.
          <br />
          Creating Landmarks.
        </h2>

        <p>
          Explore the construction projects of USR Builders.
          From residential buildings to commercial spaces,
          every project represents our commitment to quality,
          workmanship, and customer satisfaction.
        </p>
      </div>

      <div className="projects-list-heading">
        <p className="section-label">OUR WORK</p>

        <h2>Featured Construction Projects</h2>

        <p>
          Explore our completed, ongoing and upcoming projects.
        </p>
      </div>

      {/* Project Status Filters */}
      <div className="project-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`project-filter-btn ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
            {filter === "All"
              ? ` (${projects.length})`
              : ` (${projects.filter(
                  (project) => project.status === filter
                ).length})`}
          </button>
        ))}
      </div>

      {/* Filtered Projects */}
      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      ) : (
        <p className="projects-message">
          No {activeFilter.toLowerCase()} projects available.
        </p>
      )}

    </section>
  );
}

export default Projects;
