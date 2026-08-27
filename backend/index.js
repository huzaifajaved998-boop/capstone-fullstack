const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes);

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Create HTTP server
const server = http.createServer(app);

// Socket.io
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Connected users
io.on("connection", (socket) => {
  console.log("Real-time client connected:", socket.id);

  socket.emit("activity", {
    type: "system",
    message: "Connected to real-time activity system",
    time: new Date().toISOString()
  });

  socket.on("disconnect", () => {
    console.log("Real-time client disconnected:", socket.id);
  });
});

// Home
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Capstone Backend is running successfully!"
  });
});

// Supabase connection test
app.get("/test-supabase", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .limit(1);

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }

    res.json({
      success: true,
      message: "Supabase connected successfully!",
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get data from a table
async function getTableData(tableName, res) {
  try {
    const { data, error } = await supabase
      .from(tableName)
      .select("*");

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }

    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}

// APIs
app.get("/api/about", (req, res) => getTableData("about", res));

app.get("/api/contacts", (req, res) => getTableData("contacts", res));

app.get("/api/hero", (req, res) => getTableData("hero", res));

app.get("/api/profiles", (req, res) => getTableData("profiles", res));

app.get("/api/projects", (req, res) => getTableData("project", res));

app.get("/api/skills", (req, res) => getTableData("skills", res));

// Real-time test API
app.get("/api/activity-test", (req, res) => {
  const activity = {
    type: "test",
    message: "New real-time activity received!",
    time: new Date().toISOString()
  };

  // Send activity to all connected clients
  io.emit("activity", activity);

  res.json({
    success: true,
    message: "Real-time activity sent",
    activity
  });
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("Socket.io real-time server is ready");
});