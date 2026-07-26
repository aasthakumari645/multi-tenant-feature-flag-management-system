const ApiResponse = require("../utils/ApiResponse");

function notFoundHandler(req, res) {
  return ApiResponse.error(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

// Centralized error handler. Any error passed to next(err) ends up here.
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  if (statusCode === 500) {
    console.error(err);
  }

  return ApiResponse.error(res, message, statusCode);
}

module.exports = { notFoundHandler, errorHandler };
