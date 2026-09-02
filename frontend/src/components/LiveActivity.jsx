import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://portfolio-cms-production-f2d5.up.railway.app");

function LiveActivity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const handleActivity = (activity) => {
      setActivities((current) => [activity, ...current].slice(0, 10));
    };

    socket.on("activity", handleActivity);

    return () => {
      socket.off("activity", handleActivity);
    };
  }, []);

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        borderRadius: "16px",
        border: "1px solid var(--border)",
        background: "var(--bg)",
        boxShadow: "var(--shadow)",
        textAlign: "left",
      }}
    >
      <h2>⚡ Live Activity</h2>

      <p style={{ marginBottom: "15px" }}>
        Real-time system activity
      </p>

      {activities.length === 0 ? (
        <p>Waiting for real-time activity...</p>
      ) : (
        activities.map((activity, index) => (
          <div
            key={`${activity.time}-${index}`}
            style={{
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "10px",
              background: "var(--accent-bg)",
              border: "1px solid var(--accent-border)",
            }}
          >
            <strong>{activity.type}</strong>
            <p>{activity.message}</p>

            <small>
              {new Date(activity.time).toLocaleTimeString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default LiveActivity;