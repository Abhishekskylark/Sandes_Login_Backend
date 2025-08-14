const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcrypt");
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const jwt = require("jsonwebtoken"); // for decoding token
require("dotenv").config();


// router.get("/user-profile", async (req, res) => {
//   const authHeader = req.headers.authorization;
//   const clientIP = req.headers["x-client-ip"];
//   const clientBrowser = req.headers["x-client-browser"];
//   const clientVersion = req.headers["x-client-version"];

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   const token = authHeader.split(" ")[1];
//   const decoded = jwt.decode(token);

//   if (!decoded || !decoded.preferred_username) {
//     return res.status(400).json({ message: "Invalid token payload" });
//   }

//   // Token metadata from previous login (optionally store in DB/session)
//   // Here for demo: hardcoded for simplicity
//   const expectedIP = clientIP;
//   const expectedBrowser = clientBrowser;
//   const expectedVersion = clientVersion;

//   // Optional: Add actual validation here
//   if (!expectedIP || !expectedBrowser || !expectedVersion) {
//     return res.status(403).json({ message: "Browser/IP mismatch" });
//   }

//   // Then fetch user profile as you already do
//   const username = decoded.preferred_username;
//   const result = await pool.query(
//     'SELECT username, email, first_name, last_name, roles, roles_id FROM users WHERE username = $1',
//     [username]
//   );

//   if (result.rows.length === 0) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   const userFromDb = result.rows[0];
//   const roles = decoded?.realm_access?.roles || [];

//   const ROLE_IDS = {
//     "super-admin": 1,
//     "ministry-admin": 2,
//     "O-Admin": 3,
//     "OU-Admin": 4,
//   };
//   const mainRole = roles.find((r) => ROLE_IDS[r]);
//   const roleId = ROLE_IDS[mainRole] || 0;

//   return res.json({
//     user: {
//       username: userFromDb.username,
//       email: userFromDb.email,
//       fullName: `${userFromDb.first_name} ${userFromDb.last_name}`,
//       role: mainRole || userFromDb.roles || "unknown",
//       roleId: roleId || userFromDb.roles_id,
//     },
//   });
// });

// router.get("/user-profile", async (req, res) => {
//   const authHeader = req.headers.authorization;
//   const clientIP = req.headers["x-client-ip"];
//   const clientBrowser = req.headers["x-client-browser"];
//   const clientVersion = req.headers["x-client-version"];
//   const passedRoleId = parseInt(req.headers["x-roles-id"]); // Optional header

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   const token = authHeader.split(" ")[1];
//   const decoded = jwt.decode(token);

//   if (!decoded || !decoded.preferred_username) {
//     return res.status(400).json({ message: "Invalid token payload" });
//   }

//   if (!clientIP || !clientBrowser || !clientVersion) {
//     return res.status(403).json({ message: "Browser/IP mismatch" });
//   }

//   const username = decoded.preferred_username;
//   const result = await pool.query(
//     'SELECT username, email, first_name, last_name, roles, roles_id FROM users WHERE username = $1',
//     [username]
//   );

//   if (result.rows.length === 0) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   const userFromDb = result.rows[0];
//   const roles = decoded?.realm_access?.roles || [];

//   const ROLE_IDS = {
//     "super-admin": 1,
//     "ministry-admin": 2,
//     "O-Admin": 3,
//     "OU-Admin": 4,
//   };

//   // Sort roles by priority (lowest id = highest priority)
//   const sortedRoles = roles
//     .filter(role => ROLE_IDS[role])
//     .sort((a, b) => ROLE_IDS[a] - ROLE_IDS[b]);

//   let mainRole = userFromDb.roles;
//   let roleId = userFromDb.roles_id;

//   if (!isNaN(passedRoleId)) {
//     // Use the roleId passed in the header
//     roleId = passedRoleId;
//     mainRole = Object.keys(ROLE_IDS).find(key => ROLE_IDS[key] === roleId) || mainRole;
//   } else if (sortedRoles.length > 0) {
//     // Use the highest priority role from token
//     mainRole = sortedRoles[0];
//     roleId = ROLE_IDS[mainRole];
//   }

//   return res.json({
//     user: {
//       username: userFromDb.username,
//       email: userFromDb.email,
//       fullName: `${userFromDb.first_name} ${userFromDb.last_name}`,
//       role: mainRole,
//       roleId: roleId,
//     },
//   });
// });

// router.get("/user-profile", async (req, res) => {
//   const authHeader = req.headers.authorization;
//   const clientIP = req.headers["x-client-ip"];
//   const clientBrowser = req.headers["x-client-browser"];
//   const clientVersion = req.headers["x-client-version"];
//   const passedRoleId = parseInt(req.headers["x-roles-id"]);

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   const token = authHeader.split(" ")[1];
//   const decoded = jwt.decode(token);

//   if (!decoded || !decoded.preferred_username) {
//     return res.status(400).json({ message: "Invalid token payload" });
//   }

//   if (!clientIP || !clientBrowser || !clientVersion) {
//     return res.status(403).json({ message: "Browser/IP mismatch" });
//   }

//   const username = decoded.preferred_username;

//   // 🔹 Fetch all roles for user
//   const result = await pool.query(
//     'SELECT username, email, first_name, last_name, roles_id, roles FROM users WHERE username = $1 AND roles_id = $2',
//     [username, passedRoleId]
//   );

//   if (result.rows.length === 0) {
//     return res.status(403).json({ message: "User does not have this role" });
//   }

//   const user = result.rows[0];

//   return res.json({
//     user: {
//       username: user.username,
//       email: user.email,
//       fullName: `${user.first_name} ${user.last_name}`,
//       role: user.roles,
//       roleId: user.roles_id,
//     },
//   });
// });


// router.get("/user-profile", async (req, res) => {
//   const authHeader = req.headers.authorization;
//   const clientIP = req.headers["x-client-ip"];
//   const clientBrowser = req.headers["x-client-browser"];
//   const clientVersion = req.headers["x-client-version"];
//   const passedRoleId = parseInt(req.headers["x-roles-id"]);

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   const token = authHeader.split(" ")[1];
//   const decoded = jwt.decode(token);

//   if (!decoded || !decoded.preferred_username) {
//     return res.status(400).json({ message: "Invalid token payload" });
//   }

//   if (!clientIP || !clientBrowser || !clientVersion) {
//     return res.status(403).json({ message: "Browser/IP mismatch" });
//   }

//   const username = decoded.preferred_username;

//   // 🔹 Fetch all roles for the user
//   const result = await pool.query(
//     'SELECT username, email, first_name, last_name, roles_id, roles FROM users WHERE username = $1',
//     [username]
//   );

//   if (result.rows.length === 0) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   // 🔹 Collect all available roles for this user
//   const allRoles = result.rows.map(row => ({
//     role: row.roles,
//     roleId: row.roles_id,
//   }));

//   // 🔹 Determine present role (either from header or pick highest priority)
//   const ROLE_PRIORITY = {
//     "super-admin": 1,
//     "ministry-admin": 2,
//     "o-admin": 3,
//     "ou-admin": 4,
//   };

//   let selectedRow;

//   if (!isNaN(passedRoleId)) {
//     selectedRow = result.rows.find(r => r.roles_id === passedRoleId);
//     if (!selectedRow) {
//       return res.status(403).json({ message: "Invalid role access for this user" });
//     }
//   } else {
//     // pick highest priority role from DB
//     selectedRow = result.rows.sort(
//       (a, b) => ROLE_PRIORITY[a.roles] - ROLE_PRIORITY[b.roles]
//     )[0];
//   }

//   return res.json({
//     user: {
//       username: selectedRow.username,
//       email: selectedRow.email,
//       fullName: `${selectedRow.first_name} ${selectedRow.last_name}`,
//       role: selectedRow.roles,             // 🎯 Present role
//       roleId: selectedRow.roles_id,        // 🎯 Present role ID
//       allRoles: allRoles                   // 🟢 All roles list
//     },
//   });
// });

// router.get("/user-profile", async (req, res) => {
//   const authHeader = req.headers.authorization;
//   const clientIP = req.headers["x-client-ip"];
//   const clientBrowser = req.headers["x-client-browser"];
//   const clientVersion = req.headers["x-client-version"];
//   const passedRoleId = parseInt(req.headers["x-roles-id"]);

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   const token = authHeader.split(" ")[1];
//   const decoded = jwt.decode(token);

//   if (!decoded || !decoded.preferred_username) {
//     return res.status(400).json({ message: "Invalid token payload" });
//   }

//   if (!clientIP || !clientBrowser || !clientVersion) {
//     return res.status(403).json({ message: "Browser/IP mismatch" });
//   }

//   const username = decoded.preferred_username;

//   // 🔹 Fetch all roles for the user
//   const result = await pool.query(
//     'SELECT username, email, first_name, last_name, roles_id, roles FROM users WHERE username = $1',
//     [username]
//   );

//   if (result.rows.length === 0) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   // 🔹 Collect all available roles for this user
//   const allRoles = result.rows.map(row => ({
//     role: row.roles,
//     roleId: row.roles_id,
//   }));

//   // 🔹 Determine present role (either from header or pick highest priority)
//   const ROLE_PRIORITY = {
//     "super-admin": 1,
//     "ministry-admin": 2,
//     "o-admin": 3,
//     "ou-admin": 4,
//   };

//   let selectedRow;

//   if (!isNaN(passedRoleId)) {
//     selectedRow = result.rows.find(r => r.roles_id === passedRoleId);
//     if (!selectedRow) {
//       return res.status(403).json({ message: "Invalid role access for this user" });
//     }

//     // 🔁 Update flag in DB: Set all roles to 'N', and selected one to 'Y'
//     const client = await pool.connect();
//     try {
//       await client.query('BEGIN');

//       await client.query(
//         `UPDATE users SET flag = 'N' WHERE username = $1`,
//         [username]
//       );

//       await client.query(
//         `UPDATE users SET flag = 'Y' WHERE username = $1 AND roles_id = $2`,
//         [username, passedRoleId]
//       );

//       await client.query('COMMIT');
//     } catch (err) {
//       await client.query('ROLLBACK');
//       console.error("Flag update error:", err);
//       return res.status(500).json({ message: "Error updating role flag" });
//     } finally {
//       client.release();
//     }

//   } else {
//     // pick highest priority role from DB
//     selectedRow = result.rows.sort(
//       (a, b) => ROLE_PRIORITY[a.roles] - ROLE_PRIORITY[b.roles]
//     )[0];
//   }

//   return res.json({
//     user: {
//       username: selectedRow.username,
//       email: selectedRow.email,
//       fullName: `${selectedRow.first_name} ${selectedRow.last_name}`,
//       role: selectedRow.roles,
//       roleId: selectedRow.roles_id,
//       allRoles: allRoles
//     },
//   });
// });


router.get("/user-profile", async (req, res) => {
  const authHeader = req.headers.authorization;
  const clientIP = req.headers["x-client-ip"];
  const clientBrowser = req.headers["x-client-browser"];
  const clientVersion = req.headers["x-client-version"];
  const passedRoleId = parseInt(req.headers["x-roles-id"]);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token" });
  }

  const token = authHeader.split(" ")[1];
  const decoded = jwt.decode(token);

  if (!decoded || !decoded.preferred_username) {
    return res.status(400).json({ message: "Invalid token payload" });
  }

  if (!clientIP || !clientBrowser || !clientVersion) {
    return res.status(403).json({ message: "Browser/IP mismatch" });
  }

  const username = decoded.preferred_username;

  // 🔹 Fetch all roles for the user
  const result = await pool.query(
    'SELECT username, email, first_name, last_name, roles_id, roles, flag FROM users WHERE username = $1',
    [username]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  // 🔹 Collect all available roles for this user
  const allRoles = result.rows.map(row => ({
    role: row.roles,
    roleId: row.roles_id,
    flag: row.flag
  }));

  const ROLE_PRIORITY = {
    "super-admin": 1,
    "ministry-admin": 2,
    "o-admin": 3,
    "ou-admin": 4,
  };

  let selectedRow;

  if (!isNaN(passedRoleId)) {
    // 👉 Role selected via header
    selectedRow = result.rows.find(r => r.roles_id === passedRoleId);
    if (!selectedRow) {
      return res.status(403).json({ message: "Invalid role access for this user" });
    }

    // 🔁 Update flag in DB: Set all roles to 'N', and selected one to 'Y'
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      await client.query(
        `UPDATE users SET flag = 'N' WHERE username = $1`,
        [username]
      );

      await client.query(
        `UPDATE users SET flag = 'Y' WHERE username = $1 AND roles_id = $2`,
        [username, passedRoleId]
      );

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error("Flag update error:", err);
      return res.status(500).json({ message: "Error updating role flag" });
    } finally {
      client.release();
    }

  } else {
    // ✅ No roleId passed: pick the one where flag = 'Y'
    selectedRow = result.rows.find(r => r.flag === 'Y');

    // 🔁 fallback: highest priority
    if (!selectedRow) {
      selectedRow = result.rows.sort(
        (a, b) => ROLE_PRIORITY[a.roles] - ROLE_PRIORITY[b.roles]
      )[0];
    }
  }

  return res.json({
    user: {
      username: selectedRow.username,
      email: selectedRow.email,
      fullName: `${selectedRow.first_name} ${selectedRow.last_name}`,
      role: selectedRow.roles,
      roleId: selectedRow.roles_id,
      allRoles: allRoles
    },
  });
});





module.exports = router;
