const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("Environment variables loaded:");
console.log("FIREBASE_PROJECT_ID:", process.env.FIREBASE_PROJECT_ID);

try {
  const { initializeFirebase } = require("./config/firebase");
  initializeFirebase();
  console.log("Firebase initialization test completed");
} catch (error) {
  console.error("Firebase initialization failed:", error.message);
  console.error("Stack trace:", error.stack);
}
