const { Server } = require("socket.io");

const env = require("../config/env");

const initializeSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    if (env.nodeEnv !== "production") {
      console.log(`Socket connected: ${socket.id}`);
    }

    socket.emit("connection:ready", {
      socketId: socket.id,
      timestamp: new Date().toISOString(),
    });

    socket.on("disconnect", () => {
      if (env.nodeEnv !== "production") {
        console.log(`Socket disconnected: ${socket.id}`);
      }
    });
  });

  return io;
};

module.exports = initializeSocketServer;
