const ApiError = require("../utils/ApiError");

function validateCreateFeature(body) {
  const { featureKey } = body;

  if (!featureKey || typeof featureKey !== "string" || !featureKey.trim()) {
    throw new ApiError(400, "featureKey is required");
  }
}

function validateCheckFeature(body) {
  const { featureKey } = body;

  if (!featureKey || typeof featureKey !== "string" || !featureKey.trim()) {
    throw new ApiError(400, "featureKey is required");
  }
}

module.exports = { validateCreateFeature, validateCheckFeature };
