const express = require("express");
const cors = require("cors");
const path = require("path"); // MISSING IMPORT
const mealRoutes = require("./routes/mealRoutes");
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static("public"));

// routes will go here
app.use("/api/meals", mealRoutes);

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = 3000; // Should use 'const' or 'let', not just PORT
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`API Base URL: http://localhost:${PORT}/api/meals`);
});
