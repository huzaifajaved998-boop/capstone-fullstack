import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import {
  getAdminAccess,
  getManagementAccess
} from "../api";
import LiveActivity from "../components/LiveActivity";
import "../styles/Admin.css";

function Admin() {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserRole();
  }, []);

  const checkUserRole = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/";
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (error || !profile) {
        console.error("Profile error:", error);
        window.location.href = "/";
        return;
      }

      if (
        profile.role !== "admin" &&
        profile.role !== "moderator"
      ) {
        window.location.href = "/";
        return;
      }

      setUserRole(profile.role);
    } catch (error) {
      console.error("Admin error:", error);
      window.location.href = "/";
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const handleProjects = () => {
    window.location.href = "/project";
  };

  const handleSkills = () => {
    window.location.href = "/skills";
  };

  // Admin-only backend RBAC test
  const testBackendRBAC = async () => {
    const result = await getAdminAccess();

    alert(
      result.success
        ? "✅ Backend Admin Access Granted"
        : `❌ ${result.message}`
    );
  };

  // Admin + Moderator backend RBAC test
  const testManagementRBAC = async () => {
    const result = await getManagementAccess();

    alert(
      result.success
        ? `✅ Management Access Granted (${result.role})`
        : `❌ ${result.message}`
    );
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <h2>Loading Admin Panel...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">

      <header className="admin-header">
        <div>
          <h1>Admin Panel</h1>
          <p>Manage your portfolio system</p>
        </div>

        <div className="admin-header-right">
          <span className={`role-badge ${userRole}`}>
            {userRole === "admin"
              ? "Administrator"
              : "Moderator"}
          </span>

          <button
            onClick={handleLogout}
            className="admin-logout"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="admin-content">

        <div className="admin-welcome">
          <h2>
            Welcome,{" "}
            {userRole === "admin"
              ? "Administrator"
              : "Moderator"}{" "}
            👋
          </h2>

          <p>
            {userRole === "admin"
              ? "You have full control over the application."
              : "You have limited access to the administration panel."}
          </p>
        </div>

        <div className="admin-grid">

          {/* USERS - ADMIN ONLY */}
          {userRole === "admin" && (
            <div className="admin-card">
              <div className="admin-icon">👥</div>

              <h3>Users</h3>

              <p>
                Manage registered users and their roles.
              </p>

              <button>
                Manage Users
              </button>
            </div>
          )}

          {/* PROJECTS */}
          <div className="admin-card">
            <div className="admin-icon">📁</div>

            <h3>Projects</h3>

            <p>
              View, edit and manage portfolio projects.
            </p>

            <button onClick={handleProjects}>
              Manage Projects
            </button>
          </div>

          {/* SKILLS */}
          <div className="admin-card">
            <div className="admin-icon">🛠️</div>

            <h3>Skills</h3>

            <p>
              Manage technical skills and expertise.
            </p>

            <button onClick={handleSkills}>
              Manage Skills
            </button>
          </div>

          {/* ADMIN ONLY */}
          {userRole === "admin" && (
            <div className="admin-card">
              <div className="admin-icon">⚙️</div>

              <h3>System Control</h3>

              <p>
                Access important system administration controls.
              </p>

              <button onClick={testBackendRBAC}>
                Test Admin RBAC
              </button>
            </div>
          )}

          {/* ADMIN + MODERATOR */}
          <div className="admin-card">
            <div className="admin-icon">🔐</div>

            <h3>Backend RBAC</h3>

            <p>
              Test role-based access control enforced by
              the Express backend.
            </p>

            <button onClick={testManagementRBAC}>
              Test Management RBAC
            </button>
          </div>

        </div>

        {/* Real-Time X-Factor */}
        <LiveActivity />

        <div className="role-info">

          <h3>Your Access Level</h3>

          {userRole === "admin" ? (
            <p>
              🔐 <strong>Administrator:</strong> Full access
              to users, projects, skills and system settings.
            </p>
          ) : (
            <p>
              🛡️ <strong>Moderator:</strong> Limited access
              to projects and skills management.
            </p>
          )}

        </div>

      </main>
    </div>
  );
}

export default Admin;
