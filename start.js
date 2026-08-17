const { spawn } = require("child_process");
const path = require("path");

// Ensure system paths are present on Windows to prevent 'spawn ENOENT' errors
if (process.platform === "win32") {
  const sys32 = "C:\\Windows\\System32";
  const sysPowerShell = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0";
  const envPath = process.env.PATH || "";
  
  const pathParts = envPath.split(";");
  if (!pathParts.some(p => p.toLowerCase() === sys32.toLowerCase())) {
    pathParts.unshift(sys32);
  }
  if (!pathParts.some(p => p.toLowerCase() === sysPowerShell.toLowerCase())) {
    pathParts.unshift(sysPowerShell);
  }
  process.env.PATH = pathParts.join(";");
  
  if (!process.env.ComSpec) {
    process.env.ComSpec = `${sys32}\\cmd.exe`;
  }
}

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

console.log("==============================================");
console.log("   Smart Resume Builder - Starting App");
console.log("==============================================");
console.log(" 🟢 Backend Server:  http://localhost:5000");
console.log(" 🟢 Frontend Client: http://localhost:5173");
console.log("==============================================\n");

function spawnProcess(prefix, command, args) {
  const child = spawn(command, args, {
    stdio: "pipe",
    shell: true,
    env: process.env
  });

  child.stdout.on("data", (data) => {
    const lines = data.toString().trim().split("\n");
    lines.forEach(line => {
      if (line) console.log(`[${prefix}] ${line}`);
    });
  });

  child.stderr.on("data", (data) => {
    const lines = data.toString().trim().split("\n");
    lines.forEach(line => {
      if (line) console.error(`[${prefix}] ${line}`);
    });
  });

  child.on("error", (err) => {
    console.error(`[${prefix}] Process error:`, err);
  });

  return child;
}

const serverProcess = spawnProcess("SERVER", npmCmd, ["--prefix", "server", "run", "dev"]);
const clientProcess = spawnProcess("CLIENT", npmCmd, ["--prefix", "client", "run", "dev"]);

function cleanup() {
  console.log("\nShutting down application processes...");
  if (serverProcess) serverProcess.kill();
  if (clientProcess) clientProcess.kill();
  process.exit(0);
}

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);
process.on("exit", cleanup);
