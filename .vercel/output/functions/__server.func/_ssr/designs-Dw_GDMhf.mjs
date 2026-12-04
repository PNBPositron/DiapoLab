import { s as supabase } from "./client-D5gVHxz6.mjs";
async function listDesigns() {
  const { data, error } = await supabase.from("designs").select("id, name, canvas_w, canvas_h, pages, thumbnail, updated_at").order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
async function saveDesign(input) {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("Not signed in");
  const payload = {
    user_id: user.id,
    name: input.name,
    canvas_w: input.canvas_w,
    canvas_h: input.canvas_h,
    pages: input.pages,
    thumbnail: input.thumbnail ?? null
  };
  if (input.id) {
    const { data: data2, error: error2 } = await supabase.from("designs").update(payload).eq("id", input.id).select().single();
    if (error2) throw error2;
    return data2;
  }
  const { data, error } = await supabase.from("designs").insert(payload).select().single();
  if (error) throw error;
  return data;
}
async function deleteDesign(id) {
  const { error } = await supabase.from("designs").delete().eq("id", id);
  if (error) throw error;
}
async function createPrivateShare(designId) {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Sign in to create a private link");
  const token = crypto.randomUUID().replaceAll("-", "");
  const { error } = await supabase.from("design_shares").insert({
    design_id: designId,
    user_id: userData.user.id,
    token
  });
  if (error) throw error;
  return token;
}
async function listMyShareLinks() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return [];
  const { data, error } = await supabase.from("design_shares").select("id, design_id, token, created_at").order("created_at", { ascending: false });
  if (error) throw error;
  const rows = data ?? [];
  const ids = [...new Set(rows.map((r) => r.design_id))];
  const names = /* @__PURE__ */ new Map();
  if (ids.length) {
    const { data: designs } = await supabase.from("designs").select("id, name").in("id", ids);
    for (const d of designs ?? []) {
      names.set(d.id, d.name);
    }
  }
  return rows.map((r) => ({ ...r, design_name: names.get(r.design_id) ?? null }));
}
async function deleteShareLink(id) {
  const { error } = await supabase.from("design_shares").delete().eq("id", id);
  if (error) throw error;
}
async function listPublicTemplates() {
  const { data, error } = await supabase.from("public_templates").select("id, user_id, name, canvas_w, canvas_h, pages, thumbnail, created_at, author_name").order("created_at", { ascending: false }).limit(60);
  if (error) throw error;
  const rows = data ?? [];
  const ids = [...new Set(rows.map((row) => row.user_id))];
  if (!ids.length) return rows;
  const { data: profiles } = await supabase.rpc("get_creator_profiles", { _ids: ids });
  const byId = new Map(
    (profiles ?? []).map((profile) => [profile.id, profile])
  );
  return rows.map((row) => ({ ...row, creator_profile: byId.get(row.user_id) ?? null }));
}
async function publishAsTemplate(input) {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("Not signed in");
  const { data, error } = await supabase.from("public_templates").insert({
    user_id: user.id,
    name: input.name,
    canvas_w: input.canvas_w,
    canvas_h: input.canvas_h,
    pages: input.pages,
    thumbnail: input.thumbnail ?? null
  }).select().single();
  if (error) throw error;
  return data;
}
async function listMyPublicTemplates() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return [];
  const { data, error } = await supabase.from("public_templates").select("id, user_id, name, canvas_w, canvas_h, pages, thumbnail, created_at").eq("user_id", u.user.id).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
async function renamePublicTemplate(id, name) {
  const { error } = await supabase.from("public_templates").update({ name }).eq("id", id);
  if (error) throw error;
}
async function deletePublicTemplate(id) {
  const { error } = await supabase.from("public_templates").delete().eq("id", id);
  if (error) throw error;
}
async function listTemplateLikeCounts(templateIds) {
  const remoteIds = templateIds.filter((id) => !id.startsWith("builtin-"));
  if (remoteIds.length === 0) return {};
  const { data, error } = await supabase.rpc("get_template_like_counts", {
    _ids: remoteIds
  });
  if (error) throw error;
  const counts = {};
  for (const row of data ?? []) {
    counts[row.template_id] = Number(row.like_count);
  }
  return counts;
}
async function listMyLikedTemplateIds() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return /* @__PURE__ */ new Set();
  const { data, error } = await supabase.from("template_likes").select("template_id").eq("user_id", u.user.id);
  if (error) throw error;
  return new Set((data ?? []).map((r) => r.template_id));
}
async function likeTemplate(templateId) {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Sign in to like templates");
  const { error } = await supabase.from("template_likes").insert({ template_id: templateId, user_id: u.user.id });
  if (error && !/duplicate key/i.test(error.message)) throw error;
}
async function unlikeTemplate(templateId) {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Not signed in");
  const { error } = await supabase.from("template_likes").delete().eq("template_id", templateId).eq("user_id", u.user.id);
  if (error) throw error;
}
export {
  listTemplateLikeCounts as a,
  listMyLikedTemplateIds as b,
  createPrivateShare as c,
  likeTemplate as d,
  listDesigns as e,
  deleteDesign as f,
  listMyPublicTemplates as g,
  listMyShareLinks as h,
  deleteShareLink as i,
  deletePublicTemplate as j,
  listPublicTemplates as l,
  publishAsTemplate as p,
  renamePublicTemplate as r,
  saveDesign as s,
  unlikeTemplate as u
};
