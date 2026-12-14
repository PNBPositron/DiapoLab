import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const BUCKET = "presentation-media";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STORAGE_REF_PREFIX = `storage://${BUCKET}/`;
const MAX_REFS_PER_REQUEST = 100;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isStorageRef(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(STORAGE_REF_PREFIX);
}

function getObjectPath(ref: string): string | null {
  if (!isStorageRef(ref)) return null;
  const path = ref.slice(STORAGE_REF_PREFIX.length);
  const parts = path.split("/");
  if (
    path.length > 512 ||
    parts.length !== 3 ||
    parts.some((part) => !part || part === "." || part === "..")
  ) {
    return null;
  }
  return path;
}

function collectRefs(value: unknown, refs = new Set<string>(), depth = 0): Set<string> {
  if (depth > 64) return refs;
  if (typeof value === "string") {
    if (isStorageRef(value)) refs.add(value);
    return refs;
  }
  if (Array.isArray(value)) {
    for (const entry of value) collectRefs(entry, refs, depth + 1);
    return refs;
  }
  if (!isRecord(value)) return refs;
  for (const [key, entry] of Object.entries(value)) {
    if (key === "__assetRefs" && isRecord(entry)) {
      for (const ref of Object.values(entry)) {
        if (isStorageRef(ref)) refs.add(ref);
      }
    } else {
      collectRefs(entry, refs, depth + 1);
    }
  }
  return refs;
}

function json(data: unknown, status = 200): Response {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store", Vary: "Authorization" },
  });
}

export const Route = createFileRoute("/api/design-media/sign")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
        const projectUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
        if (!serviceKey || !projectUrl)
          return json({ error: "Slideshow media is not configured." }, 503);

        const contentLength = Number(request.headers.get("content-length"));
        if (contentLength > 100_000) return json({ error: "Media request is too large." }, 413);
        const body = (await request.json().catch(() => null)) as {
          access?: unknown;
          refs?: unknown;
        } | null;
        if (!body || !isRecord(body.access) || !Array.isArray(body.refs)) {
          return json({ error: "Invalid media request." }, 400);
        }
        if (body.refs.length > MAX_REFS_PER_REQUEST) {
          return json({ error: "Request fewer slideshow images at a time." }, 400);
        }

        const requestedRefs = body.refs.filter(
          (ref): ref is string => isStorageRef(ref) && getObjectPath(ref) !== null,
        );
        if (requestedRefs.length !== body.refs.length)
          return json({ error: "Invalid media reference." }, 400);
        const access = body.access;
        let pages: unknown;

        if (
          access.type === "design" &&
          typeof access.id === "string" &&
          UUID_PATTERN.test(access.id)
        ) {
          const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
          if (!bearer || bearer.length > 4096)
            return json({ error: "Sign in to open this slideshow." }, 401);
          const { data: userData, error: authError } = await supabaseAdmin.auth.getUser(bearer);
          if (authError || !userData.user)
            return json({ error: "Sign in to open this slideshow." }, 401);
          const { data, error } = await supabaseAdmin
            .from("designs")
            .select("pages")
            .eq("id", access.id)
            .eq("user_id", userData.user.id)
            .maybeSingle();
          if (error || !data) return json({ error: "This slideshow is unavailable." }, 404);
          pages = data.pages;
        } else if (
          access.type === "designs" &&
          Array.isArray(access.ids) &&
          access.ids.length > 0 &&
          access.ids.length <= 60 &&
          access.ids.every((id) => typeof id === "string" && UUID_PATTERN.test(id))
        ) {
          const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
          if (!bearer || bearer.length > 4096)
            return json({ error: "Sign in to open these slideshows." }, 401);
          const { data: userData, error: authError } = await supabaseAdmin.auth.getUser(bearer);
          if (authError || !userData.user)
            return json({ error: "Sign in to open these slideshows." }, 401);
          const { data, error } = await supabaseAdmin
            .from("designs")
            .select("pages")
            .eq("user_id", userData.user.id)
            .in("id", access.ids as string[]);
          if (error) return json({ error: "These slideshows are unavailable." }, 404);
          pages = (data ?? []).map((row) => row.pages);
        } else if (
          access.type === "template" &&
          typeof access.id === "string" &&
          UUID_PATTERN.test(access.id)
        ) {
          const { data, error } = await supabaseAdmin
            .from("public_templates")
            .select("pages")
            .eq("id", access.id)
            .maybeSingle();
          if (error || !data) return json({ error: "This public template is unavailable." }, 404);
          pages = data.pages;
        } else if (
          access.type === "templates" &&
          Array.isArray(access.ids) &&
          access.ids.length > 0 &&
          access.ids.length <= 60 &&
          access.ids.every((id) => typeof id === "string" && UUID_PATTERN.test(id))
        ) {
          const { data, error } = await supabaseAdmin
            .from("public_templates")
            .select("pages")
            .in("id", access.ids as string[]);
          if (error) return json({ error: "These public templates are unavailable." }, 404);
          pages = (data ?? []).map((row) => row.pages);
        } else if (
          access.type === "share" &&
          typeof access.id === "string" &&
          UUID_PATTERN.test(access.id) &&
          typeof access.token === "string" &&
          /^[0-9a-f]{32}$/i.test(access.token)
        ) {
          const rpc = supabaseAdmin.rpc as unknown as (
            name: string,
            args: { p_design_id: string; p_token: string },
          ) => Promise<{ data: unknown; error: { message: string } | null }>;
          const { data, error } = await rpc("get_shared_design", {
            p_design_id: access.id,
            p_token: access.token,
          });
          if (error || !isRecord(data) || !Array.isArray(data.pages)) {
            return json({ error: "This private slideshow link is invalid or revoked." }, 404);
          }
          pages = data.pages;
        } else {
          return json({ error: "Invalid media access scope." }, 400);
        }

        const authorizedRefs = collectRefs(pages);
        if (requestedRefs.some((ref) => !authorizedRefs.has(ref))) {
          return json({ error: "This slideshow does not grant access to those images." }, 403);
        }

        const paths = requestedRefs.map(getObjectPath);
        if (paths.some((path) => !path)) return json({ error: "Invalid media reference." }, 400);
        const { data: signed, error: signError } = await supabaseAdmin.storage
          .from(BUCKET)
          .createSignedUrls(paths as string[], 86_400);
        if (signError || !signed)
          return json({ error: "Could not authorize slideshow images." }, 502);

        const urls: Record<string, string> = {};
        for (const item of signed) {
          if (item.path && item.signedUrl && !item.error) {
            urls[`${STORAGE_REF_PREFIX}${item.path}`] = item.signedUrl;
          }
        }
        if (Object.keys(urls).length !== requestedRefs.length) {
          return json({ error: "One or more slideshow images are unavailable." }, 404);
        }
        return json({ urls });
      },
    },
  },
});
