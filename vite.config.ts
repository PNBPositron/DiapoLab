// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { isBuiltin } from "node:module";
import { resolve } from "node:path";
import { loadEnv, type ConfigEnv, type Plugin } from "vite";

function isCloudflareBuild(): boolean {
  if (process.env.NODE_TARGET === "1") return false;
  if (
    process.env.CLOUDFLARE === "1" ||
    process.env.WORKERS_CI === "1" ||
    process.env.CF_PAGES === "1"
  ) {
    return true;
  }
  // AI Studio's Linux sandbox CPU does not support the workerd binary (SIGILL).
  return !(process.env.APPLET_ID || process.env.CONTROL_PLANE_PORT);
}

// @lovable.dev/mcp-js compares Vite's forward-slash config.root against
// path.resolve() output, which fails on Windows runners (D:/... vs D:\...).
function crossPlatformMcpPlugin(): Plugin | Plugin[] {
  const raw = mcpPlugin();
  const patch = (p: Plugin): Plugin => {
    const orig = p.configResolved;
    if (!orig) return p;
    if (typeof orig === "function") {
      return {
        ...p,
        configResolved(config) {
          return orig.call(this, { ...config, root: resolve(config.root) });
        },
      };
    }
    return {
      ...p,
      configResolved: {
        ...orig,
        handler(config) {
          return orig.handler.call(this, { ...config, root: resolve(config.root) });
        },
      },
    };
  };
  return Array.isArray(raw) ? raw.map(patch) : patch(raw as Plugin);
}

function nodeBuiltinCompatPlugin(useCloudflare: boolean): Plugin {
  const clientBuiltinVirtualId = "\0browser-external:https";
  return {
    name: "node-builtin-compat",
    enforce: "pre",
    resolveId(source) {
      const envName = this.environment?.name;
      const consumer = this.environment?.config?.consumer;
      const isServerEnv =
        consumer === "server" || envName === "ssr" || envName === "server" || !this.environment;

      if (
        isServerEnv &&
        (isBuiltin(source) || (!useCloudflare && source.startsWith("cloudflare:")))
      ) {
        const id =
          source.startsWith("node:") || source.startsWith("cloudflare:")
            ? source
            : `node:${source}`;
        return { id, external: true };
      }
      if (!isServerEnv && (source === "https" || source === "node:https")) {
        return clientBuiltinVirtualId;
      }
      return null;
    },
    load(id) {
      if (id === clientBuiltinVirtualId) {
        return "export default {};";
      }
      return null;
    },
  };
}

export default (configEnv: ConfigEnv) => {
  const env = loadEnv(configEnv.mode, process.cwd(), "");
  const useCloudflare = isCloudflareBuild();
  const supabaseUrl =
    env.VITE_SUPABASE_URL ||
    env.SUPABASE_URL ||
    env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey =
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    env.SUPABASE_ANON_KEY ||
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const appUrl =
    env.VITE_APP_URL || env.APP_URL || process.env.VITE_APP_URL || process.env.APP_URL || "";

  return defineConfig({
    vite: {
      // MCP route validation uses node:path.resolve on Windows. Use the native
      // process root here so Vite and the MCP plugin share the same separators.
      root: process.cwd(),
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
      ssr: {
        noExternal: ["@astryxdesign/theme-neutral"],
      },
      build: {
        reportCompressedSize: false,
        chunkSizeWarningLimit: 2000,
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
          "@tanstack/react-router > @tanstack/react-store",
          "@tanstack/react-query",
          "@tanstack/router-core",
          "@tanstack/router-core/isServer",
          "@tanstack/router-core/ssr/client",
          "@astryxdesign/core/theme",
          "@astryxdesign/theme-neutral/built",
          "@radix-ui/react-dialog",
          "@radix-ui/react-popover",
          "@radix-ui/react-slot",
          "@supabase/supabase-js",
          "class-variance-authority",
          "clsx",
          "gifenc",
          "html-to-image",
          "jspdf",
          "jszip",
          "lucide-react",
          "motion/react",
          "pptxgenjs",
          "qrcode.react",
          "seroval",
          "sonner",
          "tailwind-merge",
          "three",
          "three/examples/jsm/environments/RoomEnvironment.js",
          "zustand",
          "zustand/middleware",
        ],
        esbuildOptions: {
          plugins: [
            {
              name: "externalize-cloudflare-builtins",
              setup(build) {
                build.onResolve({ filter: /^cloudflare:/ }, (args) => ({
                  path: args.path,
                  external: true,
                }));
              },
            },
          ],
        },
      },
      // Emits the MCP server routes (POST /mcp + /.well-known/oauth-protected-resource)
      // from src/lib/mcp/index.ts at build time.
      plugins: [
        nodeBuiltinCompatPlugin(useCloudflare),
        crossPlatformMcpPlugin(),
        ...(useCloudflare ? [cloudflare({ viteEnvironment: { name: "ssr" } })] : []),
      ],
      define: {
        "import.meta.env.VITE_APP_URL": JSON.stringify(appUrl),
        "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(supabaseUrl ?? ""),
        "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(
          supabasePublishableKey ?? "",
        ),
      },
    },
    nitro: false,
    tanstackStart: {
      server: { entry: "server" },
    },
  })(configEnv);
};
