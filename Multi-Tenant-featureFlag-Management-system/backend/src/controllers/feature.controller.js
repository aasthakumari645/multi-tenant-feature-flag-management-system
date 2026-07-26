const featureService = require("../services/feature.service");
const { validateCreateFeature, validateCheckFeature } = require("../validations/feature.validation");
const ApiResponse = require("../utils/ApiResponse");

// --- Organization Admin endpoints (scoped to req.user.organizationId) ---

async function createFeature(req, res, next) {
  try {
    validateCreateFeature(req.body);
    const { featureKey, enabled } = req.body;

    const feature = await featureService.createFeature({
      featureKey,
      enabled,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return ApiResponse.success(res, feature, "Feature flag created", 201);
  } catch (err) {
    next(err);
  }
}

async function listFeatures(req, res, next) {
  try {
    const features = await featureService.listFeatures(req.user.organizationId);
    return ApiResponse.success(res, features, "Feature flags fetched");
  } catch (err) {
    next(err);
  }
}

async function updateFeature(req, res, next) {
  try {
    const feature = await featureService.updateFeature({
      id: req.params.id,
      organizationId: req.user.organizationId,
      updates: req.body,
    });
    return ApiResponse.success(res, feature, "Feature flag updated");
  } catch (err) {
    next(err);
  }
}

async function deleteFeature(req, res, next) {
  try {
    await featureService.deleteFeature({
      id: req.params.id,
      organizationId: req.user.organizationId,
    });
    return ApiResponse.success(res, null, "Feature flag deleted");
  } catch (err) {
    next(err);
  }
}

// --- End User endpoint ---

async function checkFeature(req, res, next) {
  try {
    validateCheckFeature(req.body);
    const result = await featureService.checkFeature({
      organizationId: req.user.organizationId,
      featureKey: req.body.featureKey,
    });
    return ApiResponse.success(res, result, "Feature flag status fetched");
  } catch (err) {
    next(err);
  }
}

module.exports = { createFeature, listFeatures, updateFeature, deleteFeature, checkFeature };
