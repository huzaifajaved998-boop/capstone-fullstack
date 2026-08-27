import { useEffect, useState } from "react";
import "../styles/Project.css";
import { getProjects } from "../api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const result = await getProjects();

        if (result.success) {
          setProjects(result.data || []);
        }
      } catch (error) {
        console.error("Error loading projects:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage and view your projects.</p>
        </div>

        <button
          className="back-btn"
          onClick={() => (window.location.href = "/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.id || index}>
              <h2>
                {project.title ||
                  project.name ||
                  `Project ${index + 1}`}
              </h2>

              <p>
                {project.description ||
                  "No description available."}
              </p>

              {project.technology && <span>{project.technology}</span>}
              {project.tech && <span>{project.tech}</span>}
              {project.category && <span>{project.category}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;