// Related to Server Start

import "dotenv/config";
import mongoose from "mongoose";
import {connectDatabase} from "./database/index.js";
import {app} from "./app.js";

const PORT = process.env.PORT || 3000;

async function startServer(app) {
  try {
    await connectDatabase();
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`API server is listening on ${PORT}`);
  });

  // Graceful shutdown: stop accepting connections, finish in-flight requests, close DB
  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down gracefully`);
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
    // Force exit if connections don't close in time
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  process.exit(1);
});

startServer(app);
