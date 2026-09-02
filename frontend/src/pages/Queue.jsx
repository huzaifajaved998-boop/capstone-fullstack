import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const API_URL =
  import.meta.env.VITE_API_URL || "http://portfolio-cms-production-f2d5.up.railway.app";

function Queue() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [queue, setQueue] = useState([]);
  const [message, setMessage] = useState("");
  const [connected, setConnected] = useState(false);

  const loadQueue = async () => {
    try {
      const response = await fetch(`${API_URL}/api/queue`);
      const result = await response.json();

      if (result.success) {
        setQueue(result.data);
      }
    } catch (error) {
      console.error("Queue loading error:", error);
    }
  };

  useEffect(() => {
    loadQueue();

    const socket = io(API_URL);

    socket.on("connect", () => {
      setConnected(true);
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("queue_updated", () => {
      loadQueue();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const createTicket = async (e) => {
    e.preventDefault();

    if (!name || !service) {
      setMessage("Please enter your name and select a service.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/queue`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          service,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        setMessage(result.error || "Unable to create ticket.");
        return;
      }

      setMessage(
        `Ticket created successfully! Your ticket number is #${result.data.ticket_number}`
      );

      setName("");
      setService("");
      loadQueue();
    } catch (error) {
      console.error("Ticket error:", error);
      setMessage("Server connection failed.");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API_URL}/api/queue/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      loadQueue();
    } catch (error) {
      console.error("Status update error:", error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "35px" }}>
        <h1>Real-Time Queue Management</h1>

        <p>
          Manage tickets and monitor the queue in real time.
        </p>

        <div
          style={{
            display: "inline-block",
            marginTop: "10px",
            padding: "8px 14px",
            borderRadius: "20px",
            background: connected ? "#d1fae5" : "#fee2e2",
            color: connected ? "#065f46" : "#991b1b",
          }}
        >
          {connected ? "● Live Connected" : "● Disconnected"}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(280px, 380px) 1fr",
          gap: "25px",
        }}
      >
        <div
          style={{
            padding: "25px",
            borderRadius: "16px",
            background: "rgba(128,128,128,0.12)",
          }}
        >
          <h2>Get a Ticket</h2>

          <form onSubmit={createTicket}>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "13px",
                marginBottom: "15px",
                boxSizing: "border-box",
              }}
            />

            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              style={{
                width: "100%",
                padding: "13px",
                marginBottom: "15px",
              }}
            >
              <option value="">Select service</option>
              <option value="General Service">General Service</option>
              <option value="Support">Support</option>
              <option value="Consultation">Consultation</option>
              <option value="Verification">Verification</option>
            </select>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "13px",
                cursor: "pointer",
              }}
            >
              Get Queue Ticket
            </button>
          </form>

          {message && (
            <p style={{ marginTop: "20px" }}>
              {message}
            </p>
          )}
        </div>

        <div>
          <h2>Current Queue</h2>

          {queue.length === 0 ? (
            <p>No tickets in the queue.</p>
          ) : (
            <div>
              {queue.map((ticket) => (
                <div
                  key={ticket.id}
                  style={{
                    padding: "18px",
                    marginBottom: "12px",
                    borderRadius: "14px",
                    background: "rgba(128,128,128,0.12)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "15px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "22px" }}>
                      #{ticket.ticket_number}
                    </strong>

                    <div>{ticket.name}</div>

                    <small>{ticket.service}</small>
                  </div>

                  <div>
                    <strong>
                      {ticket.status.toUpperCase()}
                    </strong>

                    <div style={{ marginTop: "8px" }}>
                      <button
                        onClick={() =>
                          updateStatus(ticket.id, "serving")
                        }
                        style={{ marginRight: "5px" }}
                      >
                        Serve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(ticket.id, "completed")
                        }
                      >
                        Complete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Queue;