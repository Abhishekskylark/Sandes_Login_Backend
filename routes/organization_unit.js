const express = require("express");
const router = express.Router();
const pool = require("../db"); // your PostgreSQL pool

// GET /api/organizations
router.get("/organizations_unit", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM organization_unit");
    res.json(result.rows); // ✅ PostgreSQL returns a `.rows` array
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

module.exports = router;
