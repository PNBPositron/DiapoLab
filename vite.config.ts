// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";
import { loadEnv, type ConfigEnv } from "vite";

function nitroCompatPlugin() {
  return {
    name: "nitro-vercel-compat",
    enforce: "pre" as const,
    resolveId(this: { environment?: { config?: { consumer?: string } } }, source: string) {
      if (source === "cloudflare:workers") {
        return { id: source, external: true };
      }
      if (source === "https" && this.environment?.config?.consumer === "server") {
        return { id: "node:https", external: true };
      }
      return null;
    },
  };
}

function outputPreviewPlugin() {
  return {
    name: "diapolab:output-preview",
    apply: (_config: unknown, env: ConfigEnv) =>
      Boolean(env.isPreview) && process.env.TSS_PRERENDERING !== "true",
    async configurePreviewServer(server: {
      httpServer: { once: (event: string, cb: () => void) => void } | null;
      middlewares: {
        use: (
          fn: (
            req: import("node:http").IncomingMessage,
            res: import("node:http").ServerResponse,
            next: (err?: unknown) => void,
          ) => void,
        ) => void;
      };
    }) {
      const { existsSync } = await import("node:fs");
      const { resolve } = await import("node:path");
      const { spawn } = await import("node:child_process");
      const net = await import("node:net");
      const http = await import("node:http");

      const wranglerConfig = resolve(process.cwd(), ".output/server/wrangler.json");
      if (!existsSync(wranglerConfig)) return;

      const port = await new Promise<number>((resolvePort, rejectPort) => {
        const srv = net.createServer();
        srv.listen(0, "127.0.0.1", () => {
          const addr = srv.address();
          srv.close(() => {
            if (addr && typeof addr === "object") resolvePort(addr.port);
            else rejectPort(new Error("Failed to allocate preview port"));
          });
        });
        srv.on("error", rejectPort);
      });

      const wranglerBin = resolve(process.cwd(), "node_modules/.bin/wrangler");
      const child = spawn(
        wranglerBin,
        ["--config", wranglerConfig, "dev", "--port", String(port), "--ip", "127.0.0.1", "--local"],
        { cwd: process.cwd(), stdio: "pipe", env: process.env },
      );

      const ready = new Promise<void>((resolveReady, rejectReady) => {
        const deadline = Date.now() + 20_000;
        const check = () => {
          const sock = net.connect({ host: "127.0.0.1", port }, () => {
            sock.destroy();
            resolveReady();
          });
          sock.on("error", () => {
            if (child.exitCode !== null) {
              rejectReady(new Error(`Preview worker exited with code ${child.exitCode}`));
              return;
            }
            if (Date.now() > deadline) {
              rejectReady(new Error("Timed out waiting for preview worker"));
              return;
            }
            setTimeout(check, 200);
          });
        };
        check();
      });

      server.httpServer?.once("close", () => {
        if (!child.killed) child.kill("SIGTERM");
      });

      server.middlewares.use(async (req, res, next) => {
        try {
          await ready;
          const proxyReq = http.request(
            {
              host: "127.0.0.1",
              port,
              method: req.method,
              path: req.url ?? "/",
              headers: { ...req.headers, host: `127.0.0.1:${port}` },
            },
            (proxyRes) => {
              res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
              proxyRes.pipe(res);
            },
          );
          proxyReq.on("error", next);
          req.pipe(proxyReq);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default (configEnv: ConfigEnv) => {
  // Container environments may set NODE_ENV=development globally; ensure production builds
  // always compile JSX with the production runtime rather than jsxDEV.
  if (configEnv.command === "build" && configEnv.mode !== "development") {
    process.env.NODE_ENV = "production";
  }

  const env = loadEnv(configEnv.mode, process.cwd(), "");
  // Vite's loadEnv only reads env files. Cloud deployments provide secrets
  // through process.env, so include both sources when defining client values.
  const supabaseUrl =
    env.SUPABASE_URL ||
    env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey =
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    env.SUPABASE_ANON_KEY ||
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const appUrl =
    env.VITE_APP_URL || env.APP_URL || process.env.VITE_APP_URL || process.env.APP_URL || "";

  return defineConfig({
    vite: {
      server: {
        host: "0.0.0.0",
        port: 3000,
        allowedHosts: true,
      },
      resolve: {
        dedupe: [
          "react",
          "react-dom",
          "react/jsx-runtime",
          "react/jsx-dev-runtime",
          "@tanstack/react-query",
          "@tanstack/react-router",
        ],
      },
      build: {
        rollupOptions: {
          onwarn(
            warning: { code?: string; message: string },
            warn: (warning: { code?: string; message: string }) => void,
          ) {
            if (warning.code === "MODULE_LEVEL_DIRECTIVE" && /use client/i.test(warning.message)) {
              return;
            }
            warn(warning);
          },
        },
      },
      // Pre-bundle core React/TanStack/UI dependencies upfront so Vite never triggers
      // mid-session re-optimization with mismatched React chunk hashes.
      optimizeDeps: {
        include: [
          "react",
          "react-dom",
          "react-dom/client",
          "react/jsx-runtime",
          "react/jsx-dev-runtime",
          "@tanstack/react-router",
          "@tanstack/react-query",
          "@astryxdesign/core/theme",
          "@astryxdesign/theme-neutral/built",
          "zustand",
          "zustand/middleware",
          "lucide-react",
          "motion/react",
        ],
      },
      // Emits the MCP server routes (POST /mcp + /.well-known/oauth-protected-resource)
      // from src/lib/mcp/index.ts at build time.
      plugins: [nitroCompatPlugin(), mcpPlugin(), outputPreviewPlugin()],
      envPrefix: ["VITE_", "NEXT_PUBLIC_"],
      define: {
        "import.meta.env.VITE_APP_URL": JSON.stringify(appUrl),
        "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(supabaseUrl ?? ""),
        "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(
          supabasePublishableKey ?? "",
        ),
        "import.meta.env.SUPABASE_URL": JSON.stringify(supabaseUrl ?? ""),
        "import.meta.env.SUPABASE_PUBLISHABLE_KEY": JSON.stringify(supabasePublishableKey ?? ""),
      },
    },
    tanstackStart: {
      server: { entry: "server" },
      router: {
        routeFileIgnorePattern: "^api\\.slide-agent\\.ts$",
      },
    },
  })(configEnv);
};
