import mongoose from "mongoose";
import {DATABASE_NAME} from "../constants/index.js";

const MONGODB_URL = process.env.MONGODB_URL;

if (!MONGODB_URL) {
  throw new Error("Please set MONGODB_URL in .env");
}

mongoose.set("bufferCommands", false);

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(MONGODB_URL, {
    dbName: DATABASE_NAME,
    serverSelectionTimeoutMS: 5000,
  });

  console.log("Database connected successfully");
  return mongoose.connection;
}
