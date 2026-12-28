/**
 * Unsplash access — client-safe types and TanStack Start server functions.
 * All server-only env/API logic lives in `./unsplash.server.ts`.
 */
import { createServerFn } from "@tanstack/react-start";

export interface UnsplashPhoto {
  id: string;
  description: string | null;
  alt_description: string | null;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  user: {
    name: string;
    username: string;
    links: { html: string };
  };
}

export interface UnsplashSearchResult {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
}

/**
 * Diagnostic function. Call this first to prove the secret or proxy is reachable.
 */
export const testUnsplash = createServerFn({ method: "GET" }).handler(async () => {
  const { runUnsplashDiagnostic } = await import("./unsplash.server");
  return runUnsplashDiagnostic();
});

/**
 * Real search. Call from a component as:
 *   const result = await searchPhotos({ data: "mountains" });
 */
export const searchPhotos = createServerFn({ method: "GET" })
  .inputValidator((query: string) => {
    const q = (query ?? "").trim();
    if (!q) throw new Error("Search query is required");
    return q;
  })
  .handler(async ({ data: query }): Promise<UnsplashSearchResult> => {
    const { queryUnsplashPhotos } = await import("./unsplash.server");
    return queryUnsplashPhotos(query, { allowProxy: true });
  });
