const express = require("express");
const { frontendOrigins } = require("./config/env");
const { notFoundHandler, errorHandler } = require("./middleware/error.middleware");

const authRoutes = require("./routes/auth.routes");
const organizationRoutes = require("./routes/organization.routes");
const featureRoutes = require("./routes/feature.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use((req, res, next) => {
  const origin = req.get("Origin");
  const isAllowedOrigin = origin && frontendOrigins.includes(origin);

  if (isAllowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(!origin || isAllowedOrigin ? 204 : 403);
  }

  if (origin && !isAllowedOrigin) {
    return res.status(403).json({ success: false, message: "Origin not allowed" });
  }

  next();
});

app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/features", featureRoutes);
app.use("/api/users", userRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
