const express = require("express");
const {
  authenticateUser,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Any authenticated user
router.get("/me", authenticateUser, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user.id,
      email: req.user.email,
      role: req.role
    }
  });
});

// Admin only
router.get(
  "/admin-only",
  authenticateUser,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Admin access granted"
    });
  }
);

// Admin + Moderator
router.get(
  "/management",
  authenticateUser,
  authorizeRoles("admin", "moderator"),
  (req, res) => {
    res.json({
      success: true,
      message: "Management access granted",
      role: req.role
    });
  }
);

// Moderator + Admin can edit project
router.put(
  "/projects/:id",
  authenticateUser,
  authorizeRoles("admin", "moderator"),
  async (req, res) => {
    try {
      const { createClient } = require("@supabase/supabase-js");

      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_KEY
      );

      const { id } = req.params;

      const allowedFields = [
        "title",
        "description",
        "image_url",
        "tags",
        "live_link",
        "github"
      ];

      const updates = {};

      allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      });

      const { data, error } = await supabase
        .from("project")
        .update(updates)
        .eq("id", id)
        .select();

      if (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }

      res.json({
        success: true,
        message: "Project updated successfully",
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// ADMIN ONLY — Delete project
router.delete(
  "/projects/:id",
  authenticateUser,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { createClient } = require("@supabase/supabase-js");

      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_KEY
      );

      const { id } = req.params;

      const { data, error } = await supabase
        .from("project")
        .delete()
        .eq("id", id)
        .select();

      if (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }

      res.json({
        success: true,
        message: "Project deleted successfully",
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// ADMIN ONLY — Assign user role
router.put(
  "/users/:id/role",
  authenticateUser,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { createClient } = require("@supabase/supabase-js");

      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_KEY
      );

      const { id } = req.params;
      const { role } = req.body;

      const allowedRoles = ["user", "moderator", "admin"];

      if (!allowedRoles.includes(role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid role"
        });
      }

      const { data, error } = await supabase
        .from("profiles")
        .update({ role })
        .eq("id", id)
        .select();

      if (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }

      res.json({
        success: true,
        message: `User role changed to ${role}`,
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

module.exports = router;