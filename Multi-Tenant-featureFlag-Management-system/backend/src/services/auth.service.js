const User = require("../models/User");
const Organization = require("../models/Organization");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateToken = require("../utils/generateToken");
const ApiError = require("../utils/ApiError");
const { SUPER_ADMIN } = require("../constants/roles");
const { superAdmin } = require("../config/env");

// Signup is used by Organization Admins and End Users only.
// Super Admin has no signup flow - it authenticates via static env credentials.
async function signup({ name, email, password, role, organizationId }) {
  const organization = await Organization.findById(organizationId);
  if (!organization) {
    throw new ApiError(404, "Organization not found");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "A user with this email already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    organizationId,
  });

  const token = generateToken({
    id: user._id,
    role: user.role,
    organizationId: user.organizationId,
  });

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
    },
  };
}

async function login({ email, password }) {
  // 1. Check static Super Admin credentials first (no DB record for this role).
  if (email === superAdmin.email && password === superAdmin.password) {
    const token = generateToken({
      id: "super-admin",
      role: SUPER_ADMIN,
      organizationId: null,
    });

    return {
      token,
      user: { id: "super-admin", name: "Super Admin", email, role: SUPER_ADMIN },
    };
  }

  // 2. Otherwise look up the user (Org Admin / End User) in the database.
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = generateToken({
    id: user._id,
    role: user.role,
    organizationId: user.organizationId,
  });

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
    },
  };
}

module.exports = { signup, login };
