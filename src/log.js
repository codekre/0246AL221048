import axios from "axios";

// Allowed values
const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];
const PACKAGES = ["cache", "controller", "cron_job", "db", "domain", "handler", "repository"];

/**
 * Reusable frontend logging function
 * @param {string} level - debug/info/warn/error/fatal
 * @param {string} packageName - backend packages: handler, controller, etc.
 * @param {string} message - descriptive message
 * @returns {Promise<string|undefined>} - returns logID if successful
 */
export async function Log(level, packageName, message) {
  try {
    const stack = "frontend";

    // Validate inputs
    if (!STACKS.includes(stack)) throw new Error(`Invalid stack: ${stack}`);
    if (!LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);
    if (!PACKAGES.includes(packageName)) throw new Error(`Invalid package: ${packageName}`);
    if (!message) throw new Error("Message cannot be empty");

    // Get access token from environment variable
    const accessToken = process.env.REACT_APP_LOG_API_TOKEN;
    if (!accessToken) throw new Error("Missing access token in environment variables");

    // Make API call
    const res = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      { stack, level, package: packageName, message },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.access_token}`
        }
      }
    );

    console.log(`Frontend Log: [${level}] [${packageName}] - ${message}`);
    // Return logID from API
    return res.data.logID;

  } catch (err) {
    console.error("Failed to log frontend:", err.response?.data || err.message);
  }
}
