// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";
import { isBuiltin } from "node:module";
import { loadEnv, type ConfigEnv, type Plugin } from "vite";

function nitroCompatPlugin(): Plugin {
  const clientBuiltinVirtualId = "\0browser-external:https";
  return {
    name: "nitro-vercel-compat",
    enforce: "pre",
    resolveId(source) {
      if (source === "cloudflare:workers") {
        return { id: source, external: true };
      }
      const envName = this.environment?.name;
      const consumer = this.environment?.config?.consumer;
      const isServerEnv =
        consumer === "server" ||
        envName === "nitro" ||
        envName === "ssr" ||
        envName === "server" ||
        envName === "vercel" ||
        !this.environment;

      if (isServerEnv && isBuiltin(source)) {
        return { id: source.startsWith("node:") ? source : `node:${source}`, external: true };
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

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default (configEnv: ConfigEnv) => {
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
      plugins: [nitroCompatPlugin(), mcpPlugin()],
      envPrefix: ["VITE_", "NEXT_PUBLIC_", "SUPABASE_"],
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
    nitro:
      process.env.VERCEL || process.env.VERCEL_ENV || process.env.VERCEL_URL
        ? { preset: "vercel" }
        : process.env.NITRO_PRESET || process.env.SERVER_PRESET
          ? true
          : false,
    tanstackStart: {
      server: { entry: "server" },
    },
  })(configEnv);
};
