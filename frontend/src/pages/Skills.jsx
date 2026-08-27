import { useEffect, useState } from "react";
import "../styles/Skills.css";
import { getSkills } from "../api";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const result = await getSkills();

        if (result.success) {
          setSkills(result.data || []);
        }
      } catch (error) {
        console.error("Error loading skills:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSkills();
  }, []);

  return (
    <div className="skills-page">

      <div className="skills-header">
        <div>
          <h1>My Skills</h1>
          <p>My technical skills and expertise.</p>
        </div>

        <button
          className="back-btn"
          onClick={() => (window.location.href = "/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>

      {loading ? (
        <p>Loading skills...</p>
      ) : skills.length === 0 ? (
        <p>No skills found.</p>
      ) : (
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.id || index}>
              <h2>
                {skill.icon || "🛠️"}{" "}
                {skill.name || skill.title || `Skill ${index + 1}`}
              </h2>

              <p>
                {skill.description ||
                  skill.details ||
                  "Technical skill and expertise."}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Skills;