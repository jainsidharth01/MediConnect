import mongoose from "mongoose";

/**
 * Establish a robust connection to MongoDB.
 * - Validates env
 * - Uses explicit DB name instead of string concatenation
 * - Sets sane timeouts
 * - Fails fast and surfaces errors instead of silently continuing
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || "prescripto";

  if (!uri) {
    throw new Error("MONGODB_URI is not set. Define it in backend/.env");
  }

  // Connection event logs
  mongoose.connection.on("connected", () => console.log("MongoDB connected"));
  mongoose.connection.on("error", (err) => console.error("MongoDB connection error:", err.message));
  mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));

  // Recommended options and timeouts
  const options = {
    dbName,
    serverSelectionTimeoutMS: 10000, // match the 10s error you see but controlled here
    socketTimeoutMS: 45000,
    family: 4, // force IPv4 to avoid DNS/IPv6 hiccups in some networks
  };

  try {
    await mongoose.connect(uri, options);
    return mongoose.connection;
  } catch (error) {
    // Surface the error to the caller so the server does not start without DB
    console.error("Failed to connect to MongoDB:", error.message);
    throw error;
  }
};

export default connectDB;

// Note: If your MongoDB user's password includes special characters, URL-encode it in MONGODB_URI.