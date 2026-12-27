const { app, BrowserWindow, Menu, shell } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const isDev = Boolean(process.env.ELECTRON_START_URL);
const APP_ROOT = path.resolve(__dirname, "..");
const CLIENT_DIR = path.join(APP_ROOT, "dist", "client");
const SERVER_ENTRY = path.join(APP_ROOT, "dist", "server", "server.js");
const ICON_PATH = path.join(APP_ROOT, "public", "pwa-512x512.png");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

let mainWindow = null;
let localServer = null;

function readWindowState() {
  const file = path.join(app.getPath("userData"), "window-state.json");
  try {
    const raw = JSON.parse(fs.readFileSync(file, "utf8"));
    return {
      width: Number.isFinite(raw.width) ? Math.max(960, raw.width) : 1440,
      height: Number.isFinite(raw.height) ? Math.max(640, raw.height) : 900,
      x: Number.isFinite(raw.x) ? raw.x : undefined,
      y: Number.isFinite(raw.y) ? raw.y : undefined,
    };
  } catch {
    return { width: 1440, height: 900 };
  }
}

function saveWindowState(win) {
  if (!win || win.isDestroyed() || win.isMinimized() || win.isFullScreen()) return;
  const file = path.join(app.getPath("userData"), "window-state.json");
  try {
    fs.writeFileSync(file, JSON.stringify(win.getBounds()), "utf8");
  } catch {
    // Ignore non-fatal state persistence errors
  }
}

function serveStatic(reqPath, res) {
  const decoded = decodeURIComponent(reqPath);
  const safePath = path.normalize(path.join(CLIENT_DIR, decoded));
  if (!safePath.startsWith(CLIENT_DIR)) return false;

  try {
    const stat = fs.statSync(safePath);
    if (!stat.isFile()) return false;
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Content-Length": stat.size,
    });
    fs.createReadStream(safePath).pipe(res);
    return true;
  } catch {
    return false;
  }
}

async function startEmbeddedServer() {
  const serverModule = await import(pathToFileURL(SERVER_ENTRY).href);
  const handler = serverModule.default ?? serverModule;

  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);
        if ((req.method === "GET" || req.method === "HEAD") && reqUrl.pathname !== "/") {
          if (serveStatic(reqUrl.pathname, res)) return;
        }

        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
          else if (typeof value === "string") headers.set(key, value);
        }

        const hasBody = req.method !== "GET" && req.method !== "HEAD";
        const body = hasBody
          ? await new Promise((resBody, rejBody) => {
              const chunks = [];
              req.on("data", (c) => chunks.push(c));
              req.on("end", () => resBody(Buffer.concat(chunks)));
              req.on("error", rejBody);
            })
          : undefined;

        const webRequest = new Request(reqUrl.toString(), {
          method: req.method,
          headers,
          body,
        });
        const webResponse = await handler.fetch(webRequest, process.env, {});
        const responseHeaders = {};
        webResponse.headers.forEach((v, k) => {
          responseHeaders[k] = v;
        });
        res.writeHead(webResponse.status, responseHeaders);
        const buf = Buffer.from(await webResponse.arrayBuffer());
        res.end(buf);
      } catch (err) {
        console.error("[DiapoLab Desktop] Request error:", err);
        if (!res.headersSent) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        }
        res.end("Internal Server Error");
      }
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

function buildMenu() {
  const isMac = process.platform === "darwin";
  const template = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: "about" },
              { type: "separator" },
              { role: "hide" },
              { role: "hideOthers" },
              { role: "unhide" },
              { type: "separator" },
              { role: "quit" },
            ],
          },
        ]
      : []),
    {
      label: "File",
      submenu: [
        {
          label: "New Window",
          accelerator: "CmdOrCtrl+Shift+N",
          click: () => void createWindow(),
        },
        { type: "separator" },
        isMac ? { role: "close" } : { role: "quit" },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectAll" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
    {
      label: "Window",
      submenu: [{ role: "minimize" }, { role: "zoom" }, ...(isMac ? [{ role: "front" }] : [])],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function isSafeExternalUrl(raw) {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

async function createWindow() {
  const startUrl = isDev
    ? process.env.ELECTRON_START_URL
    : localServer
      ? localServer.url
      : "http://127.0.0.1:3000/";

  const bounds = readWindowState();
  const win = new BrowserWindow({
    ...bounds,
    minWidth: 960,
    minHeight: 640,
    title: "DiapoLab",
    icon: fs.existsSync(ICON_PATH) ? ICON_PATH : undefined,
    backgroundColor: "#f8fafc",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once("ready-to-show", () => win.show());
  win.on("resize", () => saveWindowState(win));
  win.on("move", () => saveWindowState(win));
  win.on("closed", () => {
    if (mainWindow === win) mainWindow = null;
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) void shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow = win;
  await win.loadURL(startUrl);
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    buildMenu();
    if (!isDev && fs.existsSync(SERVER_ENTRY)) {
      localServer = await startEmbeddedServer();
    }
    await createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) void createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("before-quit", () => {
    if (localServer?.server) {
      localServer.server.close();
      localServer = null;
    }
  });
}
