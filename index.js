import express from "express";
import { config } from "dotenv";
import { connectDB } from "./backend/config/db.js";
import cors from "cors";

// Import routes
import sessionRoutes from "./backend/routes/sessionRoutes.js";
import gameRoutes from "./backend/routes/gameRoutes.js";
import configRoutes from "./backend/routes/configRoutes.js";
import statsRoutes from "./backend/routes/statsRoutes.js";

config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: "10mb" })); // Increased limit for game data
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));

// Request logging middleware (for development)
if (process.env.NODE_ENV !== "production") {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });
}

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Tetris Game Server is healthy",
    timestamp: new Date(),
    version: "1.0.0",
  });
});

// API routes
app.use("/api/sessions", sessionRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/configs", configRoutes);
app.use("/api/stats", statsRoutes);

// 404 handler for unknown routes
app.use((req, res, next) => {
  // Only handle API routes that weren't matched
  if (req.path.startsWith("/api/") || req.path === "/health") {
    return res.status(404).json({
      success: false,
      message: `Route ${req.originalUrl} not found`,
      availableRoutes: {
        sessions: "/api/sessions",
        games: "/api/games",
        configs: "/api/configs",
        stats: "/api/stats",
        health: "/health",
      },
    });
  }
  // For non-API routes, pass to next middleware (could be a frontend route)
  next();
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong!"
        : err.message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Tetris Game Server running on port ${PORT}`);
      console.log(`🌐 Health Check: http://localhost:${PORT}/health`);
      console.log(`📊 API Documentation:`);
      console.log(`   Sessions:     http://localhost:${PORT}/api/sessions`);
      console.log(`   Games:        http://localhost:${PORT}/api/games`);
      console.log(`   Configs:      http://localhost:${PORT}/api/configs`);
      console.log(`   Statistics:   http://localhost:${PORT}/api/stats`);
      console.log(`\n🎮 Ready for Tetris Economic Research!`);
    });
  } catch (err) {
    console.error(`❌ Server startup error: ${err.message}`);
    process.exit(1);
  }
};

startServer();
