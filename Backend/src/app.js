
import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Golden Earth Backend is running!",
    status: "Healthy"
  });
});

export default app;