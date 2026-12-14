import { supabase } from "@/integrations/supabase/client";
import { externalizeDesignMedia, resolveDesignMedia } from "@/lib/design-media";
import type { Page } from "@/store/editor";

type UntypedQueryResult = Promise<{ data: unknown; error: Error | null }>;
type UntypedTableQuery = {
  select: (cols: string) => UntypedTableQuery;
  insert: (row: Record<string, unknown>) => UntypedQueryResult;
  delete: () => UntypedTableQuery;
  eq: (col: string, val: string) => UntypedQueryResult;
  order: (col: string, opts: { ascending: boolean }) => UntypedQueryResult;
};
const untypedSupabase = supabase as unknown as {
  from: (table: string) => UntypedTableQuery;
  rpc: (fn: string, args: Record<string, unknown>) => UntypedQueryResult;
};

export type SavedDesign = {
  id: string;
  name: string;
  canvas_w: number;
  canvas_h: number;
  pages: Page[];
  thumbnail: string | null;
  updated_at: string;
};

export async function listDesigns(): Promise<SavedDesign[]> {
  const { data, error } = await supabase
    .from("designs")
    .select("id, name, canvas_w, canvas_h, pages, thumbnail, updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as SavedDesign[];
}

export async function saveDesign(input: {
  id?: string | null;
  name: string;
  canvas_w: number;
  canvas_h: number;
  pages: Page[];
  thumbnail?: string | null;
  onAssetProgress?: (completed: number, total: number) => void;
}): Promise<SavedDesign> {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("Not signed in");

  const designId = input.id || crypto.randomUUID();
  const { value: pages, uploadedPaths } = await externalizeDesignMedia(
    input.pages,
    user.id,
    designId,
    input.onAssetProgress,
  );
  const payload = {
    user_id: user.id,
    name: input.name,
    canvas_w: input.canvas_w,
    canvas_h: input.canvas_h,
    pages: pages as unknown as never,
    thumbnail: input.thumbnail ?? null,
  };

  let savedRow: SavedDesign;
  try {
    const result = input.id
      ? await supabase.from("designs").update(payload).eq("id", designId).select().single()
      : await supabase
          .from("designs")
          .insert({ ...payload, id: designId })
          .select()
          .single();
    if (result.error) throw result.error;
    savedRow = result.data as unknown as SavedDesign;
  } catch (error) {
    if (uploadedPaths.length) {
      await supabase.storage
        .from("presentation-media")
        .remove(uploadedPaths)
        .catch(() => undefined);
    }
    throw error;
  }

  try {
    const resolvedPages = await resolveDesignMedia(savedRow.pages, {
      type: "design",
      id: designId,
    });
    return { ...savedRow, pages: resolvedPages };
  } catch {
    return { ...savedRow, pages: input.pages };
  }
}

export async function deleteDesign(id: string) {
  const { error } = await supabase.from("designs").delete().eq("id", id);
  if (error) throw error;
}

export async function createPrivateShare(designId: string): Promise<string> {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Sign in to create a private link");
  const token = crypto.randomUUID().replaceAll("-", "");
  const { error } = await untypedSupabase.from("design_shares").insert({
    design_id: designId,
    user_id: userData.user.id,
    token,
  });
  if (error) throw error;
  return token;
}

/* ---------------- Private share links ---------------- */

export type ShareLink = {
  id: string;
  design_id: string;
  token: string;
  created_at: string;
  /** Nom du design lié — null si le design a été supprimé depuis. */
  design_name: string | null;
};

/** Liste les liens de partage privés de l'utilisateur courant (RLS owner). */
export async function listMyShareLinks(): Promise<ShareLink[]> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return [];
  const { data, error } = await untypedSupabase
    .from("design_shares")
    .select("id, design_id, token, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  const rows = (data ?? []) as Array<{
    id: string;
    design_id: string;
    token: string;
    created_at: string;
  }>;
  // Résolution des noms de designs séparément (le design peut avoir été supprimé).
  const ids = [...new Set(rows.map((r) => r.design_id))];
  const names = new Map<string, string>();
  if (ids.length) {
    const { data: designs } = await supabase.from("designs").select("id, name").in("id", ids);
    for (const d of (designs ?? []) as Array<{ id: string; name: string }>) {
      names.set(d.id, d.name);
    }
  }
  return rows.map((r) => ({ ...r, design_name: names.get(r.design_id) ?? null }));
}

/** Révoque un lien de partage privé (RLS owner delete). */
export async function deleteShareLink(id: string): Promise<void> {
  const { error } = await untypedSupabase.from("design_shares").delete().eq("id", id);
  if (error) throw error;
}

/* ---------------- Public templates ---------------- */

export type PublicTemplate = {
  id: string;
  user_id: string;
  name: string;
  canvas_w: number;
  canvas_h: number;
  pages: Page[];
  thumbnail: string | null;
  created_at: string;
  style?: string | null;
  creator?: string | null;
  license?: string | null;
  creator_profile?: {
    id?: string;
    username?: string | null;
    pronouns?: string | null;
    display_name: string | null;
    avatar_url: string | null;
  } | null;
};

export async function listPublicTemplates(): Promise<PublicTemplate[]> {
  const { data, error } = await supabase
    .from("public_templates")
    .select("id, user_id, name, canvas_w, canvas_h, pages, thumbnail, created_at, author_name")
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) throw error;
  const rows = (data ?? []) as unknown as PublicTemplate[];
  if (!rows.length) return rows;
  const previewPages = await resolveDesignMedia(
    rows.map((row) => row.pages?.[0] ?? null),
    { type: "templates", ids: rows.map((row) => row.id) },
  );
  const withPreviews = rows.map((row, index) => ({
    ...row,
    pages: previewPages[index] ? [previewPages[index] as Page, ...row.pages.slice(1)] : row.pages,
  }));
  const ids = [...new Set(rows.map((row) => row.user_id))];
  if (!ids.length) return withPreviews;
  const { data: profiles } = await untypedSupabase.rpc("get_creator_profiles", { _ids: ids });
  const profileRows = (profiles ?? []) as Array<
    NonNullable<PublicTemplate["creator_profile"]> & { id: string }
  >;
  const byId = new Map<string, NonNullable<PublicTemplate["creator_profile"]>>(
    profileRows.map((profile) => [profile.id, profile]),
  );
  return withPreviews.map((row) => ({ ...row, creator_profile: byId.get(row.user_id) ?? null }));
}

export async function publishAsTemplate(input: {
  name: string;
  canvas_w: number;
  canvas_h: number;
  pages: Page[];
  thumbnail?: string | null;
}): Promise<PublicTemplate> {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("Not signed in");
  const templateId = crypto.randomUUID();
  const { value: pages, uploadedPaths } = await externalizeDesignMedia(
    input.pages,
    user.id,
    `template-${templateId}`,
  );
  try {
    const { data, error } = await supabase
      .from("public_templates")
      .insert({
        id: templateId,
        user_id: user.id,
        name: input.name,
        canvas_w: input.canvas_w,
        canvas_h: input.canvas_h,
        pages: pages as unknown as never,
        thumbnail: input.thumbnail ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return data as unknown as PublicTemplate;
  } catch (error) {
    if (uploadedPaths.length) {
      await supabase.storage
        .from("presentation-media")
        .remove(uploadedPaths)
        .catch(() => undefined);
    }
    throw error;
  }
}

export async function listMyPublicTemplates(): Promise<PublicTemplate[]> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return [];
  const { data, error } = await supabase
    .from("public_templates")
    .select("id, user_id, name, canvas_w, canvas_h, pages, thumbnail, created_at")
    .eq("user_id", u.user.id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PublicTemplate[];
}

export async function renamePublicTemplate(id: string, name: string): Promise<void> {
  const { error } = await supabase.from("public_templates").update({ name }).eq("id", id);
  if (error) throw error;
}

export async function deletePublicTemplate(id: string): Promise<void> {
  const { error } = await supabase.from("public_templates").delete().eq("id", id);
  if (error) throw error;
}

/* ---------------- Template likes ---------------- */

export async function listTemplateLikeCounts(
  templateIds: string[],
): Promise<Record<string, number>> {
  const remoteIds = templateIds.filter((id) => !id.startsWith("builtin-"));
  if (remoteIds.length === 0) return {};
  const { data, error } = await untypedSupabase.rpc("get_template_like_counts", {
    _ids: remoteIds,
  });
  if (error) throw error;
  const counts: Record<string, number> = {};
  for (const row of (data ?? []) as Array<{ template_id: string; like_count: number }>) {
    counts[row.template_id] = Number(row.like_count);
  }
  return counts;
}

export async function listMyLikedTemplateIds(): Promise<Set<string>> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return new Set();
  const { data, error } = await supabase
    .from("template_likes")
    .select("template_id")
    .eq("user_id", u.user.id);
  if (error) throw error;
  return new Set((data ?? []).map((r: { template_id: string }) => r.template_id));
}

export async function likeTemplate(templateId: string): Promise<void> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Sign in to like templates");
  const { error } = await supabase
    .from("template_likes")
    .insert({ template_id: templateId, user_id: u.user.id });
  if (error && !/duplicate key/i.test(error.message)) throw error;
}

export async function unlikeTemplate(templateId: string): Promise<void> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Not signed in");
  const { error } = await supabase
    .from("template_likes")
    .delete()
    .eq("template_id", templateId)
    .eq("user_id", u.user.id);
  if (error) throw error;
}
