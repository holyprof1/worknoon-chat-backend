class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.name = "AppError";
    this.statusCode = statusCode;
    this.status = statusCode >= 500 ? "error" : "fail";

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
