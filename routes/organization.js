// const express = require("express");
// const router = express.Router();
// const pool = require("../db"); // your PostgreSQL pool

// // GET /api/organizations
// router.get("/organizations", async (req, res) => {
//   try {
//     const result = await pool.query("SELECT * FROM organization");
//     res.json(result.rows); // ✅ PostgreSQL returns a `.rows` array
//   } catch (err) {
//     console.error("DB error:", err.message);
//     res.status(500).json({ error: "Database error" });
//   }
// });

// module.exports = router;



const express = require("express");
const router = express.Router();
const pool = require("../db"); // PostgreSQL pool

// 🔹 GET all organizations
router.get("/organizations", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM organization");
    res.json(result.rows);
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

// 🔹 GET organization by ID
router.get("/organizations/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM organization WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

// 🔹 CREATE new organization
router.post("/organizations", async (req, res) => {
  const {
    o_name,
    insert_metadata_id,
    update_metadata_id,
    is_published,
    sort_order,
    organization_type_id,
    organization_code,
    gu_id,
    ministry_id,
    vhost_id,
    vhost,
    is_o_visibility,
    is_public_visibility
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO organization (
        o_name, insert_metadata_id, update_metadata_id, is_published,
        sort_order, organization_type_id, organization_code, gu_id,
        ministry_id, vhost_id, vhost, is_o_visibility, is_public_visibility
      ) VALUES (
        $1, $2, $3, $4,
        $5, $6, $7, $8,
        $9, $10, $11, $12, $13
      ) RETURNING *`,
      [
        o_name, insert_metadata_id, update_metadata_id, is_published,
        sort_order, organization_type_id, organization_code, gu_id,
        ministry_id, vhost_id, vhost, is_o_visibility, is_public_visibility
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Insert error:", err.message);
    res.status(500).json({ error: "Insert failed" });
  }
});

// 🔹 UPDATE organization
router.put("/organizations/:id", async (req, res) => {
  const { id } = req.params;
  const {
    o_name,
    insert_metadata_id,
    update_metadata_id,
    is_published,
    sort_order,
    organization_type_id,
    organization_code,
    gu_id,
    ministry_id,
    vhost_id,
    vhost,
    is_o_visibility,
    is_public_visibility
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE organization SET
        o_name = $1,
        insert_metadata_id = $2,
        update_metadata_id = $3,
        is_published = $4,
        sort_order = $5,
        organization_type_id = $6,
        organization_code = $7,
        gu_id = $8,
        ministry_id = $9,
        vhost_id = $10,
        vhost = $11,
        is_o_visibility = $12,
        is_public_visibility = $13
      WHERE id = $14 RETURNING *`,
      [
        o_name, insert_metadata_id, update_metadata_id, is_published,
        sort_order, organization_type_id, organization_code, gu_id,
        ministry_id, vhost_id, vhost, is_o_visibility, is_public_visibility,
        id
      ]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).json({ error: "Update failed" });
  }
});

// 🔹 DELETE organization
router.delete("/organizations/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM organization WHERE id = $1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports = router;
