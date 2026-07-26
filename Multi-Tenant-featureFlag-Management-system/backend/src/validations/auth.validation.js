const { ORG_ADMIN, END_USER } = require("../constants/roles");
const ApiError = require("../utils/ApiError");

function validateSignup(body) {
  const { name, email, password, role, organizationId } = body;

  if (!name || !email || !password || !role || !organizationId) {
    throw new ApiError(400, "name, email, password, role and organizationId are required");
  }

  if (![ORG_ADMIN, END_USER].includes(role)) {
    throw new ApiError(400, `role must be one of: ${ORG_ADMIN}, ${END_USER}`);
  }

  if (password.length < 6) {
    throw new ApiError(400, "password must be at least 6 characters");
  }
}

function validateLogin(body) {
  const { email, password } = body;

  if (!email || !password) {
    throw new ApiError(400, "email and password are required");
  }
}

module.exports = { validateSignup, validateLogin };
