const http = require("http");

const mongoose = require("mongoose");

const app = require("./app");
const { connectDB } = require("./config/db");
const env = require("./config/env");
const initializeSocketServer = require("./sockets");

let isShuttingDown = false;

const startServer = async () => {
  await connectDB();

  const httpServer = http.createServer(app);
  const io = initializeSocketServer(httpServer);

  app.set("io", io);

  const gracefulShutdown = (signal) => {
    if (isShuttingDown) {
      return;
    }

    isShuttingDown = true;
    console.log(`${signal} received. Closing server gracefully...`);

    io.close(() => {
      console.log("Socket.IO server closed.");
    });

    httpServer.close(async () => {
      try {
        if (mongoose.connection.readyState !== 0) {
          await mongoose.connection.close();
          console.log("MongoDB connection closed.");
        }

        process.exit(0);
      } catch (error) {
        console.error("Error while shutting down:", error);
        process.exit(1);
      }
    });

    setTimeout(() => {
      console.error("Forced shutdown after timeout.");
      process.exit(1);
    }, 10000).unref();
  };

  process.on("SIGINT", () => gracefulShutdown("SIGINT"));
  process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

  httpServer.listen(env.port, () => {
    console.log(
      `Server running on port ${env.port} in ${env.nodeEnv} mode.`
    );
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
