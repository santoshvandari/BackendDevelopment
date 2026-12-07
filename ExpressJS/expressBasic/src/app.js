import express from "express";
import cors from "cors";
import mongoose from "mongoose";

export const app = express();

app.use(
  cors({
    origin: "*",
    methods: "*",
    allowedHeaders: "*",
    credentials: true,
  }),
);

// USed to parse the JSON
app.use(express.json({limit:"10kb"}));
// Used for url
app.use(express.urlencoded({extended:true}));


app.get("/", (req, res) => {
  res.json({
    message: "API is running",
    version: "1.0.0",
    framework: "Express.js",
  });
});

app.get("/health", async (req, res) => {
  let overallStatus = "healthy";
  const checks = {};

  // Database check
  try {
    if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
      throw new Error("Database not connected");
    }
    await mongoose.connection.db.admin().ping();
    checks.database = "ok";
  } catch {
    checks.database = "failed";
    overallStatus = "unhealthy";
  }
  res.json({
    status: overallStatus,
    checks: checks,
    service: "ToDo API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// 404 Catch-All Route (must be placed after all other routes)
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});
