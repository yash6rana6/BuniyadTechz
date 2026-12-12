import mongoose from "mongoose";
import { resolveSrv } from "node:dns/promises";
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
    if (uri.startsWith("mongodb+srv://")) {
      const host = new URL(uri).hostname;
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        await Promise.race([
          resolveSrv(`_mongodb._tcp.${host}`),
          new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("DNS timeout")), 6000); }),
        ]);
      } catch {
        throw AppError.unavailable("MongoDB DNS lookup failed. Check network access and the Atlas connection URI.");
      } finally { if (timer) clearTimeout(timer); }
    }
    try {
      return await mongoose.connect(uri, { serverSelectionTimeoutMS: 8_000, connectTimeoutMS: 8_000 });
    } catch {
      throw AppError.unavailable("MongoDB connection failed. Check network access and Atlas IP access settings.");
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
