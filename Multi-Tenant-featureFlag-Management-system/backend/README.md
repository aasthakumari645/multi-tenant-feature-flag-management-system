# Multi-Tenant Feature Flag Management System - Backend

Node.js + Express + MongoDB (Mongoose) backend for the Byepo Technologies assignment.
Feature-based MVC with a Service layer: `Controller -> Service -> Model`.

## Stack
- Node.js / Express.js
- MongoDB / Mongoose
- JWT authentication (custom, no third-party auth provider)
- bcrypt for password hashing

## Setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI, JWT_SECRET, SUPER_ADMIN_EMAIL/PASSWORD
npm run dev            # or: npm start
```

Server runs on `http://localhost:5001` with the example environment file (or `5000` if `PORT` is omitted). Health check: `GET /health`.

## Roles
- `SUPER_ADMIN` - static credentials from `.env` (no DB record, no signup). Creates and lists organizations.
- `ORG_ADMIN` - signs up against an existing organization. Manages that organization's feature flags.
- `END_USER` - signs up against an existing organization. Checks whether a feature is enabled.

An Organization must exist (created by Super Admin) **before** an Org Admin or End User can sign up against it.

## API Reference

### Auth
| Method | Endpoint | Access | Body |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | `{ name, email, password, role: "ORG_ADMIN"|"END_USER", organizationId }` |
| POST | `/api/auth/login` | Public | `{ email, password }` -> returns `{ token, user }` |

Super Admin logs in via the same `/api/auth/login` using the email/password from `.env`.

Send the returned token on subsequent requests: `Authorization: Bearer <token>`

### Organizations (Super Admin only)
| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/organizations` | `{ name, description? }` |
| GET | `/api/organizations` | - |

### Feature Flags (Organization Admin only)
| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/features` | `{ featureKey, enabled? }` |
| GET | `/api/features` | - |
| PUT | `/api/features/:id` | `{ featureKey?, enabled? }` |
| DELETE | `/api/features/:id` | - |

All requests are scoped to the Org Admin's own `organizationId` (taken from the JWT) - one org can never read or modify another org's flags.

### Feature Check (End User only)
| Method | Endpoint | Body | Response |
|---|---|---|---|
| POST | `/api/features/check` | `{ featureKey }` | `{ enabled: true|false }` |

A feature key that has not been created yet is treated as `enabled: false` rather than a 404, since from an end user's perspective a not-yet-created flag is simply "off".

### Profile
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users/me` | Any authenticated role |

## Example flow (curl)

```bash
# 1. Super Admin login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@byepo.com","password":"SuperSecret123"}'

# 2. Create an organization (use the token from step 1)
curl -X POST http://localhost:5001/api/organizations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <SUPER_ADMIN_TOKEN>" \
  -d '{"name":"Acme Corp"}'

# 3. Org Admin signup (use the organizationId returned in step 2)
curl -X POST http://localhost:5001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@acme.com","password":"password123","role":"ORG_ADMIN","organizationId":"<ORG_ID>"}'

# 4. Create a feature flag (use the token from step 3)
curl -X POST http://localhost:5001/api/features \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ORG_ADMIN_TOKEN>" \
  -d '{"featureKey":"NEW_DASHBOARD","enabled":true}'

# 5. End User signup + check
curl -X POST http://localhost:5001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@acme.com","password":"password123","role":"END_USER","organizationId":"<ORG_ID>"}'

curl -X POST http://localhost:5001/api/features/check \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <END_USER_TOKEN>" \
  -d '{"featureKey":"NEW_DASHBOARD"}'
```

## Project Structure

```
backend/
├── src/
│   ├── config/       db.js, env.js
│   ├── constants/    roles.js
│   ├── models/       User.js, Organization.js, FeatureFlag.js
│   ├── controllers/  thin - read req, validate, call service, respond
│   ├── services/     all business logic, no Express code
│   ├── routes/       endpoint definitions + middleware wiring
│   ├── middleware/   auth.middleware, role.middleware, error.middleware
│   ├── utils/        generateToken, hashPassword, ApiResponse, ApiError
│   ├── validations/  request body validation
│   ├── app.js
│   └── server.js
└── package.json
```

## Design notes
- Multi-tenancy is enforced at the query level: every feature-flag read/write filters by `organizationId` pulled from the JWT, not from the request body/params - an Org Admin can never touch another org's data even if they guess an `_id`.
- `FeatureFlag` has a compound unique index on `{ organizationId, featureKey }`, so the same key can exist independently across organizations but not twice within one.
- Super Admin is intentionally not a DB record - the assignment calls for static credentials, so it's validated straight against `.env` and issued a JWT like everyone else, keeping the auth middleware uniform across roles.
