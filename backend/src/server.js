const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const { validateAuthEnv } = require("./config/env");
const { startAlertEvents, stopAlertEvents } = require("./services/alert-events.service");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    validateAuthEnv();
    await connectDB();

    const server = http.createServer(app);
    server.listen(PORT, () => {
      startAlertEvents();
      console.log(`Server running on port ${PORT}`);
    });

    const shutdown = () => {
      stopAlertEvents();
      server.close(() => process.exit(0));
    };
    process.once("SIGTERM", shutdown);
    process.once("SIGINT", shutdown);
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
