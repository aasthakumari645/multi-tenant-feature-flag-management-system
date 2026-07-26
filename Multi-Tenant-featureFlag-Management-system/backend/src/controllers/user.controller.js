const userService = require("../services/user.service");
const ApiResponse = require("../utils/ApiResponse");

async function getMe(req, res, next) {
  try {
    const profile = await userService.getProfile(req.user);
    return ApiResponse.success(res, profile, "Profile fetched");
  } catch (err) {
    next(err);
  }
}

module.exports = { getMe };
