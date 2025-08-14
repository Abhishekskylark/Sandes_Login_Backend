const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/employee", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employee ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching employee data:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
