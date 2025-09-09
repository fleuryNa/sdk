// main/electron.js
const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    icon: path.join(
      __dirname,
      "../public/icons/Mediabox_Logo_Orange_Black.png"
    ),
    webPreferences: {
      contextIsolation: false,
      nodeIntegration: true,
    },
  });

  // en dev : charger React via vite
  win.loadURL("http://localhost:5173");
}

app.whenReady().then(createWindow);
