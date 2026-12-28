const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("diapolabDesktop", {
  isDesktop: true,
  platform: process.platform,
  version: ipcRenderer.sendSync("diapolab:get-version"),
  openExternal: (url) => ipcRenderer.invoke("diapolab:open-external", url),
  toggleFullScreen: () => ipcRenderer.invoke("diapolab:toggle-fullscreen"),
  openDataFolder: () => ipcRenderer.invoke("diapolab:open-data-folder"),
});
