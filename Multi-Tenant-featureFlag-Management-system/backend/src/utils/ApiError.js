// Custom error class so services can throw errors with an HTTP status code attached.
// The centralized error middleware reads `statusCode` off of this.
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ApiError;
