const { spawn } = require("child_process");
const path = require("path");

console.log("🚀 Starting Sahaay Development Environment...\n");

// Function to start a process
function startProcess(command, args, cwd, name) {
  const process = spawn(command, args, {
    cwd,
    stdio: "inherit",
    shell: true,
  });

  process.on("error", (error) => {
    console.error(`❌ Error starting ${name}:`, error.message);
  });

  process.on("close", (code) => {
    if (code !== 0) {
      console.log(`\n⚠️  ${name} process exited with code ${code}`);
    }
  });

  return process;
}

// Start backend
console.log("📡 Starting Backend Server...");
const backendProcess = startProcess(
  "npm",
  [" run", "dev"],
  path.join(__dirname, "backend"),
  "Backend",
);

// Wait a bit for backend to start
setTimeout(() => {
  console.log("🌐 Starting Frontend Development Server...");
  const frontendProcess = startProcess(
    "npm",
    ["start"],
    path.join(__dirname, "frontend"),
    "Frontend",
  );

  // Handle process termination
  process.on("SIGINT", () => {
    console.log("\n🛑 Shutting down development servers...");
    backendProcess.kill("SIGINT");
    frontendProcess.kill("SIGINT");
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    console.log("\n🛑 Shutting down development servers...");
    backendProcess.kill("SIGTERM");
    frontendProcess.kill("SIGTERM");
    process.exit(0);
  });
}, 2000);

console.log("\n✨ Development environment is starting up!");
console.log("📱 Frontend will be available at: http://localhost:3000");
console.log("🔧 Backend API will be available at: http://localhost:5000");
console.log("\nPress Ctrl+C to stop all servers\n");
