const express = require("express");
require("dotenv").config();

const userRoutes = require("./src/routes/user.routes");
const errorHandler = require("./src/middlewares/error.middleware");

const app = express();
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Root
app.get("/", (req, res) => {
  res.json({ message: "User Management API running" });
});

// Error middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
