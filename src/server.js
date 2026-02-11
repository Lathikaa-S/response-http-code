const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Import Routes
const postsRoutes = require("./routes/posts.routes");

// Base Route (Optional - for checking server)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Blogify API is running successfully 🚀"
  });
});

// Use Posts Routes
app.use("/api/v1/posts", postsRoutes);

// Define Port
const PORT = 3000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
