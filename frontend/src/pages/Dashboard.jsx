import { supabase } from "../supabase";
import "../styles/Dashboard.css";

function Dashboard() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const handleProfile = () => {
    window.location.href = "/profile";
  };

  const handleProjects = () => {
    window.location.href = "/project";
  };

  const handleSkills = () => {
    window.location.href = "/skills";
  };

  const handleQueue = () => {
    window.location.href = "/queue";
  };

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>User Dashboard</h1>
          <p>Welcome back! Manage your account from here.</p>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        <div className="welcome-card">
          <h2>Welcome Back 👋</h2>
          <p>
            You are successfully logged in to your account.
          </p>
        </div>

        <div className="dashboard-grid">

          {/* Profile */}
          <div className="dashboard-card">
            <h3>👤 Profile</h3>
            <p>
              View your account information and profile details.
            </p>

            <button onClick={handleProfile}>
              View Profile
            </button>
          </div>

          {/* Projects */}
          <div className="dashboard-card">
            <h3>📁 Projects</h3>
            <p>
              Manage your projects and portfolio work.
            </p>

            <button onClick={handleProjects}>
              View Projects
            </button>
          </div>

          {/* Skills */}
          <div className="dashboard-card">
            <h3>🛠️ Skills</h3>
            <p>
              Manage your skills and technical expertise.
            </p>

            <button onClick={handleSkills}>
              View Skills
            </button>
          </div>

          {/* Queue Management */}
          <div className="dashboard-card">
            <h3>🎫 Queue Management</h3>
            <p>
              Manage tickets, queue status and real-time customers.
            </p>

            <button onClick={handleQueue}>
              Open Queue
            </button>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;