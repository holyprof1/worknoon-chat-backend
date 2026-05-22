const path = require("path");

const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
  quiet: true,
});

const toNumber = (value, fallbackValue) => {
  const parsedValue = Number.parseInt(value, 10);

  if (Number.isNaN(parsedValue)) {
    return fallbackValue;
  }

  return parsedValue;
};

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: toNumber(process.env.PORT, 5000),
  mongoUri:
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/worknoon-chat",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
};

if (env.nodeEnv === "production" && !process.env.MONGO_URI) {
  throw new Error("MONGO_URI must be set when NODE_ENV is production.");
}

module.exports = env;
