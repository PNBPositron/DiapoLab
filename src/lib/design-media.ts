import { supabase } from "@/integrations/supabase/client";
import type { Page } from "@/store/editor";

export const PRESENTATION_MEDIA_BUCKET = "presentation-media";
const STORAGE_REF_PREFIX = `storage://${PRESENTATION_MEDIA_BUCKET}/`;
const MAX_MEDIA_BYTES = 25 * 1024 * 1024;
const SIGN_BATCH_SIZE = 100;

type AssetAccess =
  | { type: "design"; id: string }
  | { type: "designs"; ids: string[] }
  | { type: "template"; id: string }
  | { type: "templates"; ids: string[] }
  | { type: "share"; id: string; token: string };

type AssetRefs = Record<string, string>;
type AssetProgress = (completed: number, total: number) => void;

type UploadJob = {
  key: string;
  source: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

export function isPresentationMediaRef(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(STORAGE_REF_PREFIX);
}

function getObjectPath(ref: string): string | null {
  if (!isPresentationMediaRef(ref)) return null;
  const path = ref.slice(STORAGE_REF_PREFIX.length);
  if (
    path.length > 512 ||
    path.split("/").length !== 3 ||
    path.split("/").some((part) => !part || part === "." || part === "..")
  ) {
    return null;
  }
  return path;
}

function getOwnerId(ref: string): string | null {
  return getObjectPath(ref)?.split("/", 1)[0] ?? null;
}

function collectReferences(value: unknown, refs = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    if (isPresentationMediaRef(value)) refs.add(value);
    return refs;
  }
  if (Array.isArray(value)) {
    value.forEach((entry) => collectReferences(entry, refs));
    return refs;
  }
  if (!isRecord(value)) return refs;

  for (const [key, entry] of Object.entries(value)) {
    if (key === "__assetRefs" && isRecord(entry)) {
      for (const ref of Object.values(entry)) {
        if (isPresentationMediaRef(ref)) refs.add(ref);
      }
    } else {
      collectReferences(entry, refs);
    }
  }
  return refs;
}

function mapReferences(value: unknown, signedUrls: Map<string, string>): unknown {
  if (Array.isArray(value)) return value.map((entry) => mapReferences(entry, signedUrls));
  if (!isRecord(value)) return value;

  const previousRefs = isRecord(value.__assetRefs) ? value.__assetRefs : {};
  const next: Record<string, unknown> = {};
  const nextRefs: AssetRefs = {};

  for (const [key, entry] of Object.entries(value)) {
    if (key === "__assetRefs") continue;
    if (typeof entry === "string") {
      const ref = isPresentationMediaRef(entry)
        ? entry
        : typeof previousRefs[key] === "string" && isPresentationMediaRef(previousRefs[key])
          ? previousRefs[key]
          : null;
      const signedUrl = ref ? signedUrls.get(ref) : undefined;
      next[key] = signedUrl ?? entry;
      if (ref) nextRefs[key] = ref;
    } else {
      next[key] = mapReferences(entry, signedUrls);
    }
  }

  if (Object.keys(nextRefs).length) next.__assetRefs = nextRefs;
  return next;
}

function collectUploadJobs(value: unknown, userId: string, jobs: Map<string, UploadJob>): void {
  if (Array.isArray(value)) {
    value.forEach((entry) => collectUploadJobs(entry, userId, jobs));
    return;
  }
  if (!isRecord(value)) return;

  const assetRefs = isRecord(value.__assetRefs) ? value.__assetRefs : {};
  for (const [key, entry] of Object.entries(value)) {
    if (key === "__assetRefs") continue;
    if (typeof entry === "string") {
      const ref = typeof assetRefs[key] === "string" ? (assetRefs[key] as string) : null;
      if (entry.startsWith("data:image/")) {
        jobs.set(`inline:${entry}`, { key: `inline:${entry}`, source: entry });
      } else if (ref && isPresentationMediaRef(ref) && getOwnerId(ref) !== userId) {
        if (!/^https:\/\//i.test(entry)) {
          throw new Error(
            "Reopen this shared template before saving a copy so its images can be transferred.",
          );
        }
        jobs.set(`remote:${ref}`, { key: `remote:${ref}`, source: entry });
      } else if (isPresentationMediaRef(entry) && getOwnerId(entry) !== userId) {
        throw new Error(
          "Reopen this shared template before saving a copy so its images can be transferred.",
        );
      }
    } else {
      collectUploadJobs(entry, userId, jobs);
    }
  }
}

function getFileExtension(contentType: string): string {
  const subtype = contentType.split("/")[1]?.split(";")[0]?.toLowerCase() ?? "webp";
  if (subtype === "jpeg") return "jpg";
  if (subtype === "svg+xml") return "svg";
  return /^[a-z0-9]{1,8}$/.test(subtype) ? subtype : "img";
}

async function toImageBlob(source: string): Promise<Blob> {
  const response = await fetch(source);
  if (!response.ok) throw new Error("Could not prepare a slideshow image for cloud saving.");
  const blob = await response.blob();
  if (!blob.type.startsWith("image/"))
    throw new Error("A slideshow image has an unsupported format.");
  if (blob.size > MAX_MEDIA_BYTES)
    throw new Error("Each slideshow image must be 25 MB or smaller.");
  return blob;
}

function retryableStorageError(error: { statusCode?: string | number; message?: string }): boolean {
  const status = Number(error.statusCode);
  return !status || status === 408 || status === 429 || status >= 500;
}

const delay = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function uploadWithRetry(path: string, blob: Blob): Promise<void> {
  let lastError: { statusCode?: string | number; message?: string } | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const { error } = await supabase.storage.from(PRESENTATION_MEDIA_BUCKET).upload(path, blob, {
      contentType: blob.type,
      cacheControl: "3600",
      upsert: false,
    });
    if (!error) return;
    if (Number(error.statusCode) === 409) return;
    lastError = error;
    if (attempt === 2 || !retryableStorageError(error)) break;
    await delay(250 * 2 ** attempt);
  }
  throw new Error(lastError?.message || "Could not upload a slideshow image.");
}

function rewriteAfterUpload(
  value: unknown,
  userId: string,
  uploadedRefs: Map<string, string>,
): unknown {
  if (Array.isArray(value))
    return value.map((entry) => rewriteAfterUpload(entry, userId, uploadedRefs));
  if (typeof value === "string") {
    if (value.startsWith("data:image/")) return uploadedRefs.get(`inline:${value}`) ?? value;
    if (isPresentationMediaRef(value) && getOwnerId(value) !== userId) {
      throw new Error("A shared slideshow image could not be copied to your account.");
    }
    return value;
  }
  if (!isRecord(value)) return value;

  const priorRefs = isRecord(value.__assetRefs) ? value.__assetRefs : {};
  const next: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (key === "__assetRefs") continue;
    if (typeof entry === "string") {
      const stableRef = typeof priorRefs[key] === "string" ? (priorRefs[key] as string) : null;
      if (stableRef && isPresentationMediaRef(stableRef)) {
        if (getOwnerId(stableRef) === userId) {
          next[key] = stableRef;
        } else {
          next[key] = uploadedRefs.get(`remote:${stableRef}`) ?? stableRef;
        }
      } else if (entry.startsWith("data:image/")) {
        next[key] = uploadedRefs.get(`inline:${entry}`) ?? entry;
      } else {
        next[key] = entry;
      }
    } else {
      next[key] = rewriteAfterUpload(entry, userId, uploadedRefs);
    }
  }
  return next;
}

export async function externalizeDesignMedia<T>(
  value: T,
  userId: string,
  containerId: string,
  onProgress?: AssetProgress,
): Promise<{ value: T; uploadedPaths: string[] }> {
  const jobs = new Map<string, UploadJob>();
  collectUploadJobs(value, userId, jobs);
  const uploadedRefs = new Map<string, string>();
  const uploadedPaths: string[] = [];
  const entries = [...jobs.values()];
  let completed = 0;
  onProgress?.(0, entries.length);

  try {
    for (let start = 0; start < entries.length; start += 3) {
      const results = await Promise.allSettled(
        entries.slice(start, start + 3).map(async (job) => {
          const blob = await toImageBlob(job.source);
          const path = `${userId}/${containerId}/${crypto.randomUUID()}.${getFileExtension(blob.type)}`;
          await uploadWithRetry(path, blob);
          uploadedPaths.push(path);
          uploadedRefs.set(job.key, `${STORAGE_REF_PREFIX}${path}`);
          completed += 1;
          onProgress?.(completed, entries.length);
        }),
      );
      const failed = results.find((result) => result.status === "rejected");
      if (failed?.status === "rejected") throw failed.reason;
    }
  } catch (error) {
    if (uploadedPaths.length) {
      await supabase.storage
        .from(PRESENTATION_MEDIA_BUCKET)
        .remove(uploadedPaths)
        .catch(() => undefined);
    }
    throw error;
  }

  return {
    value: rewriteAfterUpload(value, userId, uploadedRefs) as T,
    uploadedPaths,
  };
}

export async function resolveDesignMedia<T>(value: T, access: AssetAccess): Promise<T> {
  const refs = [...collectReferences(value)];
  if (!refs.length) return value;

  const urls = new Map<string, string>();
  for (let start = 0; start < refs.length; start += SIGN_BATCH_SIZE) {
    const headers = new Headers({ "Content-Type": "application/json" });
    if (access.type === "design" || access.type === "designs") {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error("Sign in to open this saved slideshow.");
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch("/api/design-media/sign", {
      method: "POST",
      credentials: "same-origin",
      headers,
      body: JSON.stringify({ access, refs: refs.slice(start, start + SIGN_BATCH_SIZE) }),
    });
    const payload = (await response.json().catch(() => null)) as {
      urls?: Record<string, string>;
      error?: string;
    } | null;
    if (!response.ok || !payload?.urls) {
      throw new Error(payload?.error || "Could not load slideshow images.");
    }
    for (const [ref, url] of Object.entries(payload.urls)) urls.set(ref, url);
  }

  return mapReferences(value, urls) as T;
}

export async function inlineDesignMediaForExport<T>(value: T): Promise<T> {
  const cached = new Map<string, Promise<string>>();
  const inlineUrl = (url: string): Promise<string> => {
    let result = cached.get(url);
    if (!result) {
      result = (async () => {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Could not prepare a slideshow image for JSON export.");
        const blob = await response.blob();
        return await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("Could not read a slideshow image for export."));
          reader.readAsDataURL(blob);
        });
      })();
      cached.set(url, result);
    }
    return result;
  };

  const visit = async (entry: unknown): Promise<unknown> => {
    if (Array.isArray(entry)) return Promise.all(entry.map(visit));
    if (!isRecord(entry)) return entry;
    const assetRefs = isRecord(entry.__assetRefs) ? entry.__assetRefs : {};
    const next: Record<string, unknown> = {};
    await Promise.all(
      Object.entries(entry).map(async ([key, child]) => {
        if (key === "__assetRefs") return;
        const ref = typeof assetRefs[key] === "string" ? assetRefs[key] : null;
        if (ref && typeof child === "string" && /^https:\/\//i.test(child)) {
          next[key] = await inlineUrl(child);
        } else {
          next[key] = await visit(child);
        }
      }),
    );
    return next;
  };

  return (await visit(value)) as T;
}
