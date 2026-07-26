const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/auth.controller");

// Signup is only for Organization Admins and End Users.
// Super Admin logs in with static credentials via the same /login endpoint.
router.post("/signup", signup);
router.post("/login", login);

module.exports = router;
