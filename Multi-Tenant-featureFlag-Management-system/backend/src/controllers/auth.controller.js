const authService = require("../services/auth.service");
const { validateSignup, validateLogin } = require("../validations/auth.validation");
const ApiResponse = require("../utils/ApiResponse");

async function signup(req, res, next) {
  try {
    validateSignup(req.body);
    const result = await authService.signup(req.body);
    return ApiResponse.success(res, result, "Signup successful", 201);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    validateLogin(req.body);
    const result = await authService.login(req.body);
    return ApiResponse.success(res, result, "Login successful");
  } catch (err) {
    next(err);
  }
}

module.exports = { signup, login };
