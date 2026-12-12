import mongoose from "mongoose";
import { getEnv } from "./env";
import { AppError } from "@/errors/AppError";

const globalCache = globalThis as typeof globalThis & {
  buniyadMongo?: {
    connection: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};
const cache = (globalCache.buniyadMongo ??= {
  connection: null,
  promise: null,
});

export async function connectDatabase() {
  if (cache.connection) return cache.connection;
  cache.promise ??= (async () => {
    const uri = getEnv().MONGODB_URI;
    try {
      return await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000, connectTimeoutMS: 10_000 });
    } catch (error) {
      const reason = error instanceof Error ? error.name : "UnknownError";
      console.error("MongoDB connection failed", { reason });
      throw AppError.unavailable("Database unavailable. Check the Vercel environment, Atlas connection string, and Atlas network access.");
    }
  })();
  try {
    cache.connection = await cache.promise;
    return cache.connection;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}
