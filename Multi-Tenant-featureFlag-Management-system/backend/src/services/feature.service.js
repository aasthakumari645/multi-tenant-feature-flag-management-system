const FeatureFlag = require("../models/FeatureFlag");
const ApiError = require("../utils/ApiError");

async function createFeature({ featureKey, enabled, organizationId, createdBy }) {
  const existing = await FeatureFlag.findOne({ organizationId, featureKey });
  if (existing) {
    throw new ApiError(409, "This feature key already exists for your organization");
  }

  return FeatureFlag.create({
    featureKey,
    enabled: !!enabled,
    organizationId,
    createdBy,
  });
}

async function listFeatures(organizationId) {
  return FeatureFlag.find({ organizationId }).sort({ createdAt: -1 });
}

// Every read/write is scoped to organizationId so one org can never touch another's flags.
async function updateFeature({ id, organizationId, updates }) {
  const feature = await FeatureFlag.findOne({ _id: id, organizationId });
  if (!feature) {
    throw new ApiError(404, "Feature flag not found");
  }

  if (updates.featureKey !== undefined) feature.featureKey = updates.featureKey;
  if (updates.enabled !== undefined) feature.enabled = updates.enabled;

  await feature.save();
  return feature;
}

async function deleteFeature({ id, organizationId }) {
  const feature = await FeatureFlag.findOneAndDelete({ _id: id, organizationId });
  if (!feature) {
    throw new ApiError(404, "Feature flag not found");
  }
  return feature;
}

async function checkFeature({ organizationId, featureKey }) {
  const feature = await FeatureFlag.findOne({ organizationId, featureKey });

  // A feature that hasn't been created yet is treated as disabled rather than an error.
  return { enabled: !!(feature && feature.enabled) };
}

module.exports = {
  createFeature,
  listFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
};
