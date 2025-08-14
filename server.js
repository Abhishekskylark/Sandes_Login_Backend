// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const app = express();

// app.use(cors({ origin: "http://localhost:5173", credentials: true }));
// app.use(express.json());

// // ✅ Load routes
// const authRoutes = require("./routes/auth");
// const userRoutes = require("./routes/employee");

// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true,
// }));

// app.use(express.json());
// app.use("/api", authRoutes);
// app.use("/api", userRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));




const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/employee");
const organizationRoutes = require("./routes/organization");
const organizationUnitRoutes = require("./routes/organization_unit");

// ✅ Use Routes
app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", organizationRoutes);
app.use("/api", organizationUnitRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
