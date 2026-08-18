/* eslint-disable @typescript-eslint/no-require-imports */
const { app, BrowserWindow, ipcMain, screen, shell } = require("electron");
const path = require("node:path");

const APP_TITLE = "抽象塔防demo v1.1";
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;
const DESIGN_ASPECT_RATIO = DESIGN_WIDTH / DESIGN_HEIGHT;
const RESOLUTION_PRESETS = new Set(["1280x720", "1920x1080", "2560x1440"]);

function measureInterfaceScale(window) {
  const [contentWidth, contentHeight] = window.getContentSize();
  return Math.max(
    0.25,
    Math.min(contentWidth / DESIGN_WIDTH, contentHeight / DESIGN_HEIGHT),
  );
}

function lockContentAspectRatio(window) {
  const [windowWidth, windowHeight] = window.getSize();
  const [contentWidth, contentHeight] = window.getContentSize();
  window.setAspectRatio(DESIGN_ASPECT_RATIO, {
    width: Math.max(0, windowWidth - contentWidth),
    height: Math.max(0, windowHeight - contentHeight),
  });
}

function applyResolution(window, requestedWidth, requestedHeight) {
  const presetKey = `${requestedWidth}x${requestedHeight}`;
  if (!RESOLUTION_PRESETS.has(presetKey)) {
    throw new Error(`Unsupported resolution: ${presetKey}`);
  }

  if (window.isMaximized()) window.unmaximize();
  if (window.isFullScreen()) window.setFullScreen(false);

  const display = screen.getDisplayMatching(window.getBounds());
  const [windowWidth, windowHeight] = window.getSize();
  const [contentWidth, contentHeight] = window.getContentSize();
  const frameWidth = Math.max(0, windowWidth - contentWidth);
  const frameHeight = Math.max(0, windowHeight - contentHeight);
  const availableWidth = Math.max(640, display.workAreaSize.width - frameWidth);
  const availableHeight = Math.max(360, display.workAreaSize.height - frameHeight);
  const fitScale = Math.min(
    1,
    availableWidth / requestedWidth,
    availableHeight / requestedHeight,
  );
  const fittedWidth = Math.round(requestedWidth * fitScale);
  const fittedHeight = Math.round(requestedHeight * fitScale);

  window.setContentSize(fittedWidth, fittedHeight, true);
  window.center();
  lockContentAspectRatio(window);
  const scale = measureInterfaceScale(window);

  return { width: fittedWidth, height: fittedHeight, scale };
}

function createWindow() {
  const workArea = screen.getPrimaryDisplay().workAreaSize;
  const initialScale = Math.min(
    1,
    workArea.width / DESIGN_WIDTH,
    workArea.height / DESIGN_HEIGHT,
  );
  const window = new BrowserWindow({
    title: APP_TITLE,
    width: Math.round(DESIGN_WIDTH * initialScale),
    height: Math.round(DESIGN_HEIGHT * initialScale),
    minWidth: 960,
    minHeight: 540,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#0d1114",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "preload.cjs"),
    },
  });

  window.once("ready-to-show", () => {
    lockContentAspectRatio(window);
    window.show();
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });

  window.webContents.on("will-navigate", (event, url) => {
    if (url !== window.webContents.getURL()) {
      event.preventDefault();
    }
  });

  void window.loadFile(
    path.join(__dirname, "..", "desktop-dist", "index.html"),
  );
}

app.whenReady().then(() => {
  ipcMain.handle("display:set-resolution", (event, { width, height }) => {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) throw new Error("Display window is unavailable.");
    return applyResolution(window, Number(width), Number(height));
  });

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  app.quit();
});
