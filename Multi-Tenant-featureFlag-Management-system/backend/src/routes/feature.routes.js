const express = require("express");
const router = express.Router();
const {
  createFeature,
  listFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
} = require("../controllers/feature.controller");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const { ORG_ADMIN, END_USER } = require("../constants/roles");

// Organization Admin - manage feature flags for their own organization.
router.post("/", authMiddleware, roleMiddleware([ORG_ADMIN]), createFeature);
router.get("/", authMiddleware, roleMiddleware([ORG_ADMIN]), listFeatures);
router.put("/:id", authMiddleware, roleMiddleware([ORG_ADMIN]), updateFeature);
router.delete("/:id", authMiddleware, roleMiddleware([ORG_ADMIN]), deleteFeature);

// End User - check whether a feature is enabled for their organization.
router.post("/check", authMiddleware, roleMiddleware([END_USER]), checkFeature);

module.exports = router;
