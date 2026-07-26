const express = require("express");
const router = express.Router();
const { createOrganization, listOrganizations } = require("../controllers/organization.controller");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const { SUPER_ADMIN } = require("../constants/roles");

// Only Super Admin can create or list organizations.
router.post("/", authMiddleware, roleMiddleware([SUPER_ADMIN]), createOrganization);
router.get("/", authMiddleware, roleMiddleware([SUPER_ADMIN]), listOrganizations);

module.exports = router;
