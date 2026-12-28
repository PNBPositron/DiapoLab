const { app, BrowserWindow, Menu, dialog, ipcMain, screen, session, shell } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const isDev = Boolean(process.env.ELECTRON_START_URL);
const APP_ROOT = path.resolve(__dirname, "..");
const CLIENT_DIR = path.join(APP_ROOT, "dist", "client");
const SERVER_ENTRY = path.join(APP_ROOT, "dist", "server", "server.js");
const ICON_PATH = path.join(APP_ROOT, "public", "pwa-512x512.png");
const DEFAULT_APP_TITLE = "DiapoLab";
const ALLOWED_PERMISSIONS = new Set([
  "clipboard-read",
  "clipboard-sanitized-write",
  "fullscreen",
  "media",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".wasm": "application/wasm",
  ".pdf": "application/pdf",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

let mainWindow = null;
let localServer = null;
let saveStateTimer = null;

/**
 * Load simple KEY=VALUE pairs from a local .env file without overriding
 * environment variables already present in process.env.
 */
function loadEnvFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) return;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) || process.env[key]) continue;
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (val) process.env[key] = val;
    }
  } catch {
    // Ignore unreadable optional env files
  }
}

function loadDesktopEnv() {
  // End-users can place optional server-only vars (e.g. UNSPLASH_ACCESS_KEY or
  // UNSPLASH_PROXY_URL) in the app userData folder without bundling secrets.
  loadEnvFile(path.join(app.getPath("userData"), ".env"));
  if (isDev) {
    loadEnvFile(path.join(APP_ROOT, ".env.local"));
    loadEnvFile(path.join(APP_ROOT, ".env"));
    loadEnvFile(path.join(APP_ROOT, ".dev.vars"));
  }
}

function windowStatePath() {
  return path.join(app.getPath("userData"), "window-state.json");
}

function clampBoundsToDisplay(bounds) {
  const fallback = { width: 1440, height: 900 };
  if (!Number.isFinite(bounds.width) || !Number.isFinite(bounds.height)) return fallback;
  const width = Math.max(960, Math.round(bounds.width));
  const height = Math.max(640, Math.round(bounds.height));
  if (!Number.isFinite(bounds.x) || !Number.isFinite(bounds.y)) return { width, height };

  const rect = { x: Math.round(bounds.x), y: Math.round(bounds.y), width, height };
  const area = screen.getDisplayMatching(rect).workArea;
  const clampedW = Math.min(width, area.width);
  const clampedH = Math.min(height, area.height);
  const x = Math.min(Math.max(rect.x, area.x), area.x + area.width - clampedW);
  const y = Math.min(Math.max(rect.y, area.y), area.y + area.height - clampedH);
  return { x, y, width: clampedW, height: clampedH };
}

function readWindowState() {
  try {
    const raw = JSON.parse(fs.readFileSync(windowStatePath(), "utf8"));
    return {
      bounds: clampBoundsToDisplay(raw),
      isMaximized: Boolean(raw.isMaximized),
    };
  } catch {
    return { bounds: { width: 1440, height: 900 }, isMaximized: false };
  }
}

function saveWindowState(win) {
  if (!win || win.isDestroyed()) return;
  try {
    const isMaximized = win.isMaximized();
    const bounds = isMaximized ? win.getNormalBounds() : win.getBounds();
    fs.writeFileSync(windowStatePath(), JSON.stringify({ ...bounds, isMaximized }), "utf8");
  } catch {
    // Ignore non-fatal state persistence errors
  }
}

function scheduleSaveWindowState(win) {
  if (saveStateTimer) clearTimeout(saveStateTimer);
  saveStateTimer = setTimeout(() => {
    saveStateTimer = null;
    saveWindowState(win);
  }, 300);
}

function isSafeExternalUrl(raw) {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isSameOriginUrl(raw, origin) {
  try {
    return new URL(raw).origin === new URL(origin).origin;
  } catch {
    return false;
  }
}

function serveStatic(reqPath, method, res) {
  let decoded;
  try {
    decoded = decodeURIComponent(reqPath);
  } catch {
    return false;
  }
  const safePath = path.normalize(path.join(CLIENT_DIR, decoded));
  if (safePath !== CLIENT_DIR && !safePath.startsWith(CLIENT_DIR + path.sep)) return false;

  try {
    const stat = fs.statSync(safePath);
    if (!stat.isFile()) return false;
    const ext = path.extname(safePath).toLowerCase();
    const isHashedAsset = decoded.startsWith("/assets/");
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": isHashedAsset
        ? "public, max-age=31536000, immutable"
        : "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    });
    if (method === "HEAD") {
      res.end();
    } else {
      fs.createReadStream(safePath).pipe(res);
    }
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
          if (serveStatic(reqUrl.pathname, req.method, res)) return;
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
          if (k.toLowerCase() !== "set-cookie") responseHeaders[k] = v;
        });
        const setCookies =
          typeof webResponse.headers.getSetCookie === "function"
            ? webResponse.headers.getSetCookie()
            : [];
        if (setCookies.length > 0) {
          responseHeaders["set-cookie"] = setCookies;
        }
        res.writeHead(webResponse.status, responseHeaders);
        if (req.method === "HEAD") {
          res.end();
        } else {
          const buf = Buffer.from(await webResponse.arrayBuffer());
          res.end(buf);
        }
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
        {
          label: "Open Data Folder",
          click: () => void shell.openPath(app.getPath("userData")),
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
        { role: "toggleDevTools" },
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

function attachContextMenu(win) {
  win.webContents.on("context-menu", (_event, params) => {
    const items = [];
    if (params.isEditable) {
      items.push(
        { role: "undo", enabled: params.editFlags.canUndo },
        { role: "redo", enabled: params.editFlags.canRedo },
        { type: "separator" },
        { role: "cut", enabled: params.editFlags.canCut },
        { role: "copy", enabled: params.editFlags.canCopy },
        { role: "paste", enabled: params.editFlags.canPaste },
        { type: "separator" },
        { role: "selectAll", enabled: params.editFlags.canSelectAll },
      );
    } else if (params.selectionText?.trim()) {
      items.push({ role: "copy" });
    }
    if (isDev) {
      if (items.length > 0) items.push({ type: "separator" });
      items.push({
        label: "Inspect Element",
        click: () => win.webContents.inspectElement(params.x, params.y),
      });
    }
    if (items.length > 0) {
      Menu.buildFromTemplate(items).popup({ window: win });
    }
  });
}

function registerIpcHandlers() {
  ipcMain.handle("diapolab:open-external", async (_event, url) => {
    if (typeof url !== "string" || !isSafeExternalUrl(url)) return false;
    await shell.openExternal(url);
    return true;
  });

  ipcMain.handle("diapolab:toggle-fullscreen", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return false;
    const next = !win.isFullScreen();
    win.setFullScreen(next);
    return next;
  });

  ipcMain.handle("diapolab:open-data-folder", async () => {
    await shell.openPath(app.getPath("userData"));
    return true;
  });

  ipcMain.on("diapolab:get-version", (event) => {
    event.returnValue = app.getVersion();
  });
}

function hardenSession() {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(ALLOWED_PERMISSIONS.has(permission));
  });
}

async function createWindow() {
  const startUrl = isDev
    ? process.env.ELECTRON_START_URL
    : localServer
      ? localServer.url
      : "http://127.0.0.1:3000/";

  const { bounds, isMaximized } = readWindowState();
  const win = new BrowserWindow({
    ...bounds,
    minWidth: 960,
    minHeight: 640,
    title: DEFAULT_APP_TITLE,
    icon: fs.existsSync(ICON_PATH) ? ICON_PATH : undefined,
    backgroundColor: "#f8fafc",
    autoHideMenuBar: process.platform !== "darwin",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once("ready-to-show", () => {
    if (isMaximized) win.maximize();
    win.show();
  });
  win.on("resize", () => scheduleSaveWindowState(win));
  win.on("move", () => scheduleSaveWindowState(win));
  win.on("maximize", () => saveWindowState(win));
  win.on("unmaximize", () => saveWindowState(win));
  win.on("close", () => saveWindowState(win));
  win.on("closed", () => {
    if (mainWindow === win) mainWindow = null;
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) void shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (!isSameOriginUrl(url, startUrl)) {
      event.preventDefault();
      if (isSafeExternalUrl(url)) void shell.openExternal(url);
    }
  });

  attachContextMenu(win);
  mainWindow = win;
  await win.loadURL(startUrl);
}

if (process.platform === "win32") {
  app.setAppUserModelId("com.diapolab.desktop");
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
    loadDesktopEnv();
    hardenSession();
    registerIpcHandlers();
    buildMenu();

    try {
      if (!isDev && fs.existsSync(SERVER_ENTRY)) {
        localServer = await startEmbeddedServer();
      } else if (!isDev) {
        throw new Error(`Missing built server entry at ${SERVER_ENTRY}. Run npm run build first.`);
      }
      await createWindow();
    } catch (err) {
      console.error("[DiapoLab Desktop] Startup failed:", err);
      dialog.showErrorBox(
        "DiapoLab failed to start",
        err instanceof Error ? err.message : String(err),
      );
      app.quit();
    }

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) void createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("before-quit", () => {
    if (saveStateTimer) {
      clearTimeout(saveStateTimer);
      saveStateTimer = null;
    }
    if (localServer?.server) {
      localServer.server.closeAllConnections?.();
      localServer.server.close();
      localServer = null;
    }
  });
}
