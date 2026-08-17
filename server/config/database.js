import mongoose from "mongoose";
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log("⚠️ MONGODB_URI not configured; running in stateless mode.");
    return;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log("🟢 MongoDB connected successfully");
  } catch (err) {
    console.warn("⚠️ MongoDB connection failed:", err.message, "(Server running without DB persistence)");
  }
}
