import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "studio",
    compatibilityDate: "2026-12-22",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/server.ts",
    observability: {
      enabled: true,
    },
  },
});
