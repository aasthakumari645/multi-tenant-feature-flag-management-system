# Multi-Tenant Feature Flag Management System (Flagboard)

A small SaaS-style feature flag system with a Node.js/Express/MongoDB backend
and a single React (Vite) frontend. The frontend shows one login/signup screen,
then automatically displays the right dashboard for your role — Super Admin,
Organization Admin, or End User.

---

## Project Structure

```
Multi-Tenant-featureFlag-Management-system/
├── backend/     Node.js + Express + MongoDB API
└── frontend/    React + Vite single-page app
```

---

## Prerequisites

- **Node.js** (v18 or higher) — [download here](https://nodejs.org)
- **MongoDB** — either:
  - a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (no local install needed), **or**
  - MongoDB running locally ([install guide](https://www.mongodb.com/docs/manual/administration/install-community/))
- A code editor / terminal
- Any modern browser

---

## 1. Clone the repository

```bash
git clone https://github.com/aasthakumari645/multi-tenant-feature-flag-management-system.git
cd multi-tenant-feature-flag-management-system/Multi-Tenant-featureFlag-Management-system
```

---

## 2. Backend setup

```bash
cd backend
npm install
```

Create your environment file (if you don't already have a `backend/.env`):

```bash
cp .env.example .env
```

Open `.env` and fill in the values:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/feature-flag-system
JWT_SECRET=replace_this_with_a_long_random_string
JWT_EXPIRES_IN=1d

SUPER_ADMIN_EMAIL=superadmin@byepo.com
SUPER_ADMIN_PASSWORD=choose_a_password
```

> **`PORT` must be `5001`** — the frontend's dev server is pre-configured to
> proxy API calls to `http://localhost:5001`.

**Notes:**
- If you're using MongoDB Atlas, `MONGO_URI` will look like:
  `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/feature-flag-system`
- `JWT_SECRET` can be any long random string — used to sign login tokens.
- `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD` are the static credentials for
  the Super Admin role — there's no signup for this role.
- **Never commit `.env`.** Make sure `backend/.gitignore` contains a `.env`
  line before pushing.

### Start the backend

```bash
npm run dev
```

You should see:

```
MongoDB connected
Server running on http://localhost:5001
```

### Verify it's working

```bash
curl http://localhost:5001/health
```

Expected response:

```json
{"status":"ok"}
```

---

## 3. Frontend setup

Open a **second terminal** (keep the backend running in the first):

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL, typically:

```
http://localhost:5173
```

Open that in your browser. The dev server automatically proxies any request
to `/api/*` through to your backend at `http://localhost:5001` — you don't
need to configure anything else.

> Optional: to point the frontend at a different backend URL (e.g. a deployed
> API), create `frontend/.env` with `VITE_API_URL=https://your-api-url/api`.

---

## 4. Demo walkthrough

All three roles are used from the **same app** at `http://localhost:5173` —
just sign in with different accounts.

1. **Super Admin** — sign in with `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD`
   from your `.env` → create an organization → copy its **Organization ID**
   from the dashboard.
2. **Organization Admin** — click "Register" → choose "Organization admin" →
   paste the Organization ID → create a feature flag (e.g. `NEW_DASHBOARD`)
   → toggle it on/off.
3. **End User** — click "Register" → choose "End user" → paste the same
   Organization ID → enter the feature key → see whether it's enabled for
   that organization.

Your session (JWT + profile) is stored in the browser and restored on refresh.
Use the sign-out control in the header to clear it.

---

## API Overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/signup` | Public (Org Admin / End User) |
| POST | `/api/auth/login` | Public (all roles) |
| GET | `/api/users/me` | Any authenticated role |
| POST | `/api/organizations` | Super Admin |
| GET | `/api/organizations` | Super Admin |
| POST | `/api/features` | Org Admin |
| GET | `/api/features` | Org Admin |
| PUT | `/api/features/:id` | Org Admin |
| DELETE | `/api/features/:id` | Org Admin |
| POST | `/api/features/check` | End User |

Full request/response details are in [`backend/README.md`](./backend/README.md).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `MongoDB connection failed` on startup | Check `MONGO_URI` in `backend/.env` is correct and MongoDB is running/reachable |
| Frontend shows a network/fetch error | Make sure the backend is running on port **5001** before starting the frontend |
| Login says "Invalid email or password" | Double check `.env` values (Super Admin) or that you registered first (Org Admin / End User) |
| `409` error creating an organization/feature | That name/key already exists — it must be unique within its scope |
| Registering as Org Admin/End User fails with "Organization not found" | Create the organization as Super Admin first, then use its exact ID |
