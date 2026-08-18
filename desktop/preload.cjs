/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopDisplay", {
  setResolution: (width, height) => ipcRenderer.invoke(
    "display:set-resolution",
    { width, height },
  ),
});
