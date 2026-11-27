
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback
} from "react";

const ProjectsContext = createContext(null);

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  const refreshProjects = useCallback(async () => {
    setLoadingProjects(true);
    setProjectsError("");

    try {
      const response = await fetch(`${API_BASE}/api/projects`);

      if (!response.ok) {
        throw new Error(
          `Projects API returned ${response.status}`
        );
      }

      const data = await response.json();

      const projectList = Array.isArray(data)
        ? data
        : Array.isArray(data.projects)
          ? data.projects
          : [];

      setProjects(projectList);
    } catch (error) {
      console.error("Error loading projects:", error);

      setProjectsError(
        error.message || "Unable to load projects."
      );

      setProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  useEffect(() => {
    refreshProjects();
  }, [refreshProjects]);

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        loadingProjects,
        projectsError,
        refreshProjects
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error(
      "useProjects must be used inside ProjectsProvider"
    );
  }

  return context;
}
