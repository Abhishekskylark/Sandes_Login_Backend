const express = require("express");
const router = express.Router();
const pool = require("../db");
const verifyToken = require("../middleware/auth");

// GET all roles
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM roles ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

// GET role by ID
router.get("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM roles WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Role not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

module.exports = router;
