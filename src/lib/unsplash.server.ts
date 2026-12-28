/**
 * Server-only Unsplash search helper (Cloudflare Worker or Node.js / Electron).
 *
 * Reads `UNSPLASH_ACCESS_KEY` from the Worker binding or `process.env`.
 * When running without a local key (e.g., packaged Electron desktop app),
 * optionally proxies through `UNSPLASH_PROXY_URL` (or a non-local `APP_URL` /
 * `VITE_APP_URL`) at `/api/unsplash`.
 */
import type { UnsplashSearchResult } from "./unsplash";

const UNSPLASH_API = "https://api.unsplash.com";

export async function readEnvVar(name: string): Promise<string | undefined> {
  if (typeof process !== "undefined" && process.env?.[name]) {
    return process.env[name]?.trim() || undefined;
  }
  try {
    const cfWorkers = await import(/* @vite-ignore */ "cloudflare:workers");
    const val = (cfWorkers as { env?: Record<string, string | undefined> }).env?.[name];
    return typeof val === "string" ? val.trim() || undefined : undefined;
  } catch {
    return undefined;
  }
}

export async function readUnsplashKey(): Promise<string | undefined> {
  return readEnvVar("UNSPLASH_ACCESS_KEY");
}

function isLocalHostname(urlString: string): boolean {
  try {
    const host = new URL(urlString).hostname.toLowerCase();
    return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "0.0.0.0";
  } catch {
    return true;
  }
}

export async function readProxyBaseUrl(): Promise<string | undefined> {
  const candidates = [
    await readEnvVar("UNSPLASH_PROXY_URL"),
    await readEnvVar("APP_URL"),
    await readEnvVar("VITE_APP_URL"),
    typeof import.meta !== "undefined" ? import.meta.env?.VITE_APP_URL : undefined,
  ];
  for (const raw of candidates) {
    const clean = typeof raw === "string" ? raw.trim().replace(/\/+$/, "") : "";
    if (!clean || !/^https?:\/\//i.test(clean) || isLocalHostname(clean)) continue;
    return clean;
  }
  return undefined;
}

export async function queryUnsplashPhotos(
  query: string,
  { allowProxy = false }: { allowProxy?: boolean } = {},
): Promise<UnsplashSearchResult> {
  const cleanQuery = (query ?? "").trim().slice(0, 120);
  if (!cleanQuery) {
    throw new Error("Search query is required");
  }

  const key = await readUnsplashKey();
  if (key) {
    const res = await fetch(
      `${UNSPLASH_API}/search/photos` +
        `?query=${encodeURIComponent(cleanQuery)}` +
        `&per_page=12&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${key}`,
          "Accept-Version": "v1",
        },
      },
    );
    if (!res.ok) {
      throw new Error(`Unsplash returned ${res.status} ${res.statusText}`);
    }
    return (await res.json()) as UnsplashSearchResult;
  }

  if (allowProxy) {
    const proxyBase = await readProxyBaseUrl();
    if (proxyBase) {
      const res = await fetch(`${proxyBase}/api/unsplash?query=${encodeURIComponent(cleanQuery)}`, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || `Unsplash proxy returned ${res.status}`);
      }
      return (await res.json()) as UnsplashSearchResult;
    }
  }

  throw new Error(
    "Unsplash is not configured. Add UNSPLASH_ACCESS_KEY (or UNSPLASH_PROXY_URL) to your server environment or desktop .env file.",
  );
}

export async function runUnsplashDiagnostic() {
  const key = await readUnsplashKey();
  if (!key) {
    const proxyBase = await readProxyBaseUrl();
    if (proxyBase) {
      return { ok: true, mode: "proxy", proxyBase };
    }
    return { ok: false, reason: "UNSPLASH_ACCESS_KEY and UNSPLASH_PROXY_URL are undefined" };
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
}
