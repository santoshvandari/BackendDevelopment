import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import {userRouter, taskRouter} from "./routes/index.js";
import cookieParser from "cookie-parser";

export const app = express({
  strict: false,
});

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

// USed to parse the JSON
app.use(express.json({limit: "10kb"}));
// Used for url
app.use(express.urlencoded({extended: true}));
// Used to parse Cookie
app.use(cookieParser())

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
  res.status(overallStatus === "healthy" ? 200 : 503).json({
    status: overallStatus,
    checks: checks,
    service: "ToDo API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// Register all the Routes
app.use("/users", userRouter);
app.use("/task", taskRouter);

// 404 Catch-All Route (must be placed after all other routes)
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler 
app.use((err, req, res, next) => {
  // Malformed JSON, oversized body, etc. from the body parsers
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({message: "Invalid JSON body"});
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({message: "Request body too large"});
  }

  console.error("Unhandled Error:", err);
  return res.status(500).json({message: "Internal Server Error"});
});
