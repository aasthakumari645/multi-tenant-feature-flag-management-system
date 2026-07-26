const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const { SUPER_ADMIN } = require("../constants/roles");
const { superAdmin } = require("../config/env");

// Returns the logged-in user's own profile based on the JWT payload.
async function getProfile(reqUser) {
  if (reqUser.role === SUPER_ADMIN) {
    return { id: "super-admin", name: "Super Admin", email: superAdmin.email, role: SUPER_ADMIN };
  }

  const user = await User.findById(reqUser.id).select("-password");
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return user;
}

module.exports = { getProfile };
