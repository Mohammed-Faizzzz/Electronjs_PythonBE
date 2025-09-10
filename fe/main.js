const { app, BrowserWindow } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

let backend;

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: { nodeIntegration: true }
  });
  win.loadFile("index.html");
}

app.whenReady().then(() => {
  console.log("test")
  const backendPath = path.join(__dirname, "../backend", 
    process.platform === "win32" ? "backend.exe" : "backend"
  );
  backend = spawn(backendPath);

  backend.stdout.on("data", (data) => {
  console.log(`Backend stdout: ${data.toString()}`);
  });
  
  backend.stderr.on("data", (data) => {
  console.error(`Backend stderr: ${data.toString()}`);
  });

  backend.on("error", (err) => {
  console.error("Failed to start backend:", err);
  });

  createWindow();
});

app.on("will-quit", () => {
  if (backend) backend.kill();
});
