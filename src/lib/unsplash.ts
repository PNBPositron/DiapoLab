/**
 * Unsplash access — runs ONLY on the server (Cloudflare Worker or Node.js).
 *
 * The API key is read from the Worker binding `UNSPLASH_ACCESS_KEY` (or
 * `process.env.UNSPLASH_ACCESS_KEY` on Node.js / Electron) at request time.
 * It is never inlined into the browser bundle.
 */
import { createServerFn } from "@tanstack/react-start";

const UNSPLASH_API = "https://api.unsplash.com";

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

async function readUnsplashKey(): Promise<string | undefined> {
  if (typeof process !== "undefined" && process.env?.UNSPLASH_ACCESS_KEY) {
    return process.env.UNSPLASH_ACCESS_KEY;
  }
  try {
    const cfWorkers = await import(/* @vite-ignore */ "cloudflare:workers");
    return (cfWorkers as { env?: { UNSPLASH_ACCESS_KEY?: string } }).env?.UNSPLASH_ACCESS_KEY;
  } catch {
    return undefined;
  }
}

/**
 * Reads the secret and fails loudly with an actionable message.
 */
async function accessKey(): Promise<string> {
  const key = await readUnsplashKey();
  if (!key) {
    throw new Error(
      "UNSPLASH_ACCESS_KEY is not set. For production run " +
        "`npx wrangler secret put UNSPLASH_ACCESS_KEY --name studio`. " +
        "For local dev add UNSPLASH_ACCESS_KEY=... to .dev.vars or your environment.",
    );
  }
  return key;
}

/**
 * Diagnostic function. Call this first to prove the secret is reachable.
 * Returns a plain object instead of throwing so you can read it in the console.
 */
export const testUnsplash = createServerFn({ method: "GET" }).handler(async () => {
  const key = await readUnsplashKey();
  if (!key) {
    return { ok: false, reason: "UNSPLASH_ACCESS_KEY is undefined" };
  }

  const res = await fetch(`${UNSPLASH_API}/search/photos?query=cat&per_page=1`, {
    headers: {
      Authorization: `Client-ID ${key}`,
      "Accept-Version": "v1",
    },
  });

  return {
    ok: res.ok,
    status: res.status,
    body: (await res.text()).slice(0, 500),
  };
});

/**
 * Real search. Call from a component as:
 *   const result = await searchPhotos({ data: "mountains" });
 *
 * If TypeScript says `inputValidator` does not exist on your
 * @tanstack/react-start version, rename it to `.validator`.
 */
export const searchPhotos = createServerFn({ method: "GET" })
  .inputValidator((query: string) => {
    const q = (query ?? "").trim();
    if (!q) throw new Error("Search query is required");
    return q;
  })
  .handler(async ({ data: query }): Promise<UnsplashSearchResult> => {
    const res = await fetch(
      `${UNSPLASH_API}/search/photos` +
        `?query=${encodeURIComponent(query)}` +
        `&per_page=12&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${await accessKey()}`,
          "Accept-Version": "v1",
        },
      },
    );

    if (!res.ok) {
      throw new Error(`Unsplash returned ${res.status} ${res.statusText}`);
    }

    return (await res.json()) as UnsplashSearchResult;
  });
