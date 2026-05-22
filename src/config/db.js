const mongoose = require("mongoose");

const env = require("./env");

const readyStateMap = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

mongoose.connection.on("connected", () => {
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error:", error.message);
});

const getMongoConnectionState = () =>
  readyStateMap[mongoose.connection.readyState] || "unknown";

const connectDB = async () => {
  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: env.nodeEnv === "production" ? 5000 : 3000,
    });

    return mongoose.connection;
  } catch (error) {
    if (env.nodeEnv === "production") {
      throw error;
    }

    console.warn(
      "MongoDB is unavailable. Continuing without an active database connection in development."
    );

    return null;
  }
};

module.exports = {
  connectDB,
  getMongoConnectionState,
};
