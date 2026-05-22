const env = require("../config/env");
const { getMongoConnectionState } = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const getHealth = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Service is healthy",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptime: Number(process.uptime().toFixed(2)),
    database: {
      status: getMongoConnectionState(),
    },
  });
});

module.exports = {
  getHealth,
};
