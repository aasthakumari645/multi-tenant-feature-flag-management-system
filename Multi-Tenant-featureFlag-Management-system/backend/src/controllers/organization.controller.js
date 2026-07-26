const organizationService = require("../services/organization.service");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

async function createOrganization(req, res, next) {
  try {
    const { name, description } = req.body;
    if (!name) throw new ApiError(400, "Organization name is required");

    const organization = await organizationService.createOrganization({ name, description });
    return ApiResponse.success(res, organization, "Organization created", 201);
  } catch (err) {
    next(err);
  }
}

async function listOrganizations(req, res, next) {
  try {
    const organizations = await organizationService.listOrganizations();
    return ApiResponse.success(res, organizations, "Organizations fetched");
  } catch (err) {
    next(err);
  }
}

module.exports = { createOrganization, listOrganizations };
