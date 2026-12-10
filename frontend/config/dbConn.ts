// config/dbConn.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in environment");
}

// Module-level cache — no `any`, no `globalThis`
let connectionPromise: Promise<typeof mongoose> | null = null;

export async function dbConn(): Promise<typeof mongoose> {
  // Already connected (e.g. a previous call succeeded)
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  // Reuse the in-flight or resolved promise
  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = mongoose.connect("mongodb://localhost:27017/test", {
    bufferCommands: false,
  });

  try {
    return await connectionPromise;
  } catch (error) {
    connectionPromise = null; // allow retry on next call
    throw error;
  }
}