import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/Profile.css";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    const { data, error } = await supabase.auth.getUser();

    if (!error) {
      setUser(data.user);
    }
  };

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      {user ? (
        <div className="profile-card">
          <h2>👤 Account Information</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>User ID:</strong> {user.id}
          </p>

          <p>
            <strong>Account Created:</strong>{" "}
            {new Date(user.created_at).toLocaleDateString()}
          </p>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}

export default Profile;