const Organization = require("../models/Organization");
const ApiError = require("../utils/ApiError");

async function createOrganization({ name, description }) {
  const existing = await Organization.findOne({ name });
  if (existing) {
    throw new ApiError(409, "An organization with this name already exists");
  }

  return Organization.create({ name, description });
}

async function listOrganizations() {
  return Organization.find().sort({ createdAt: -1 });
}

module.exports = { createOrganization, listOrganizations };
