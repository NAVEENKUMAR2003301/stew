import dns from 'dns';
import mongoose from 'mongoose';

// Use public DNS servers so mongodb+srv:// links resolve on networks that block SRV lookups
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Cached connection: works for a normal server AND for Vercel serverless functions
const cache = globalThis.__mongoCache || (globalThis.__mongoCache = { conn: null, promise: null });

export const connectDB = async () => {
  if (cache.conn) return cache.conn;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not set');
  if (!cache.promise) {
    mongoose.set('strictQuery', true);
    cache.promise = mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
  }
  try {
    cache.conn = await cache.promise;
    console.log(`MongoDB connected: ${cache.conn.connection.host}`);
  } catch (err) {
    cache.promise = null;
    throw err;
  }
  return cache.conn;
};