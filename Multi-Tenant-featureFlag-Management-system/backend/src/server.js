const { setServers } = require("node:dns");
const { port, dnsServers } = require("./config/env");

if (dnsServers.length > 0) {
  setServers(dnsServers);
}

const app = require("./app");
const connectDB = require("./config/db");

async function start() {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

start();
