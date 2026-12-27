const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("diapolabDesktop", {
  isDesktop: true,
  platform: process.platform,
});
