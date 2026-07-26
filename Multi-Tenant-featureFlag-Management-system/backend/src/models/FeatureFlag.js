const mongoose = require("mongoose");

const featureFlagSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    featureKey: {
      type: String,
      required: true,
      trim: true,
    },
    enabled: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// A feature key must be unique within a given organization (multi-tenant scoping)
featureFlagSchema.index({ organizationId: 1, featureKey: 1 }, { unique: true });

module.exports = mongoose.model("FeatureFlag", featureFlagSchema);
