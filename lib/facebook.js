// Facebook Page publishing for the Content Studio (Graph API, Facebook Login
// for Business / a Page access token).
//
// Env vars (Vercel → Settings → Environment Variables). The first name in each
// list is the documented one; the others are accepted so an existing setup
// keeps working:
//   FB_PAGE_ID     (or FACEBOOK_PAGE_ID, META_PAGE_ID)  the Page's numeric id
//   FB_PAGE_TOKEN  (or FACEBOOK_PAGE_ACCESS_TOKEN, FACEBOOK_ACCESS_TOKEN,
//                   FB_PAGE_ACCESS_TOKEN, FB_ACCESS_TOKEN, META_PAGE_ACCESS_TOKEN,
//                   META_ACCESS_TOKEN)
//                  a Page token — or a long-lived user token with
//                  pages_manage_posts, from which the Page token is read
//   (Karimu's Vercel project uses FB_PAGE_ID and FB_PAGE_TOKEN.)
//   FACEBOOK_PUBLISHING         off (default) | test | on
//                                 off  — nothing is sent to Facebook
//                                 test — the Page, the token and the images are checked, nothing is posted
//                                 on   — Approved posts are published at their scheduled time
//   FACEBOOK_API_VERSION        optional, default v22.0
//
// Publishes photos, multi-photo posts, Page stories and Reels (publishReel).
// Permissions the Meta app needs: pages_manage_posts, pages_read_engagement
// (and pages_show_list for a user token). A Page token made from a long-lived
// user token does not expire, so there is nothing to refresh.

const VERSION = process.env.FACEBOOK_API_VERSION || "v22.0";
const BASE = "https://graph.facebook.com/" + VERSION;

const PAGE_ID_VARS = ["FB_PAGE_ID", "FACEBOOK_PAGE_ID", "META_PAGE_ID"];
const TOKEN_VARS = ["FB_PAGE_TOKEN", "FACEBOOK_PAGE_ACCESS_TOKEN", "FACEBOOK_ACCESS_TOKEN", "FB_PAGE_ACCESS_TOKEN", "FB_ACCESS_TOKEN", "META_PAGE_ACCESS_TOKEN", "META_ACCESS_TOKEN"];

function pick(names) {
  for (const n of names) {
    const v = String(process.env[n] || "").trim().replace(/^["']|["']$/g, "");
    if (v) return { name: n, value: v };
  }
  return null;
}

function mode() {
  const m = String(process.env.FACEBOOK_PUBLISHING || "off").trim().toLowerCase();
  return m === "on" || m === "test" ? m : "off";
}
const pageId = () => (pick(PAGE_ID_VARS) || {}).value || "";
const envToken = () => (pick(TOKEN_VARS) || {}).value || "";
// Which env var names were found (never the values), for the status panel.
const configuredVars = () => ({ pageId: (pick(PAGE_ID_VARS) || {}).name || "", token: (pick(TOKEN_VARS) || {}).name || "" });

async function graph(method, path, params, token) {
  const qs = new URLSearchParams(Object.assign({}, params || {}, { access_token: token }));
  const url = method === "GET" ? `${BASE}${path}?${qs}` : `${BASE}${path}`;
  const r = await fetch(url, method === "GET" ? {} : {
    method, headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: qs.toString(),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = j.error || {};
    throw new Error((e.error_user_msg || e.message || `Facebook answered ${r.status}`) + (e.code ? ` (code ${e.code})` : ""));
  }
  return j;
}

// The Page token: read from the Page with the env token (works when the env
// token is a user token with access to the Page); otherwise the env token is
// used as the Page token itself. Kept in memory and in Redis (it does not
// expire), so it is looked up once per env token, not on every call — Meta
// limits how many calls the app may make per hour.
const crypto = require("crypto");
const { configured: storeConfigured, redis } = require("./store");
const PAGE_TOKEN_KEY = "karimu:fb:pagetoken";
const envKey = () => crypto.createHash("sha256").update(envToken() + "|" + pageId()).digest("hex").slice(0, 16);
let cached = null;
async function pageToken() {
  const token = envToken();
  const pid = pageId();
  if (!token) throw new Error("FB_PAGE_TOKEN is not set.");
  if (!pid) throw new Error("FB_PAGE_ID is not set.");
  const key = envKey();
  if (cached && cached.key === key) return cached.token;
  if (storeConfigured()) {
    try {
      const raw = await redis(["GET", PAGE_TOKEN_KEY]);
      const c = raw && JSON.parse(raw);
      if (c && c.key === key && c.token) { cached = c; return c.token; }
    } catch (e) { /* look it up below */ }
  }
  let t = token;
  try {
    const p = await graph("GET", `/${pid}`, { fields: "access_token" }, token);
    if (p && p.access_token) t = p.access_token;
  } catch (e) {
    // A rate limit or network error says nothing about the token: use the env
    // token for this call only and look the Page token up again next time.
    if (/\(code (4|17|32|613)\)|limit|timeout|fetch failed/i.test(e.message)) return token;
  }
  cached = { key, token: t };
  if (storeConfigured()) { try { await redis(["SET", PAGE_TOKEN_KEY, JSON.stringify(cached)]); } catch (e) { /* memory copy is enough */ } }
  return t;
}

const call = async (method, path, params) => graph(method, path, params, await pageToken());

// ---------- page ----------
const page = () => call("GET", `/${pageId()}`, { fields: "id,name,link" });

// What the token in Vercel is: type (USER / PAGE), validity, expiry (0 = never)
// and permissions, from Meta's debug_token. Never returns the token itself.
// Also says whether the Page token the app uses never expires.
async function tokenInfo() {
  const env = envToken();
  if (!env) return null;
  const debug = async (t) => {
    const d = (await graph("GET", "/debug_token", { input_token: t }, t)).data || {};
    return {
      type: d.type || "", valid: !!d.is_valid,
      expiresAt: d.expires_at ? new Date(d.expires_at * 1000).toISOString() : (d.is_valid ? "never" : ""),
      scopes: Array.isArray(d.scopes) ? d.scopes : [],
      error: d.error ? (d.error.message || "") : "",
    };
  };
  const out = { env: null, page: null };
  try { out.env = await debug(env); } catch (e) { out.env = { valid: false, error: e.message }; }
  try {
    const pt = await pageToken();
    if (pt !== env) out.page = await debug(pt);
  } catch (e) { /* reported by page() */ }
  return out;
}

// ---------- publishing ----------
async function checkImages(urls) {
  for (const u of urls) {
    const r = await fetch(u, { method: "GET" });
    if (!r.ok) throw new Error(`An image is not reachable (${r.status}): ${u}`);
  }
}

async function uploadUnpublished(url) {
  return (await call("POST", `/${pageId()}/photos`, { url, published: "false" })).id;
}

async function permalinkOf(postId) {
  try { return (await call("GET", `/${postId}`, { fields: "permalink_url" })).permalink_url || ""; }
  catch (e) { return ""; }
}

// kind: IMAGE (1 url) | CAROUSEL (2–10 urls, one multi-photo post) | STORIES
// (one Page story per url). publish=false (test mode) checks the Page, the
// token and the images and posts nothing.
async function publishMedia({ kind, urls, caption, publish }) {
  const pid = pageId();
  if (!pid) throw new Error("FB_PAGE_ID is not set.");
  if (!urls || !urls.length) throw new Error("No images prepared.");
  if (!publish) {
    await page();
    await checkImages(urls);
    return { tested: true, containers: urls.length };
  }
  const done = [];
  if (kind === "CAROUSEL") {
    if (urls.length < 2 || urls.length > 10) throw new Error("A multi-photo post needs 2 to 10 images.");
    const ids = [];
    for (const url of urls) ids.push(await uploadUnpublished(url));
    const post = await call("POST", `/${pid}/feed`, {
      message: caption || "",
      attached_media: JSON.stringify(ids.map((id) => ({ media_fbid: id }))),
    });
    done.push(post.id);
  } else if (kind === "STORIES") {
    for (const url of urls) {
      const photoId = await uploadUnpublished(url);
      const s = await call("POST", `/${pid}/photo_stories`, { photo_id: photoId });
      done.push(s.post_id || s.id || photoId);
    }
  } else {
    const p = await call("POST", `/${pid}/photos`, { url: urls[0], message: caption || "", published: "true" });
    done.push(p.post_id || p.id);
  }
  const permalink = kind === "STORIES" ? "" : await permalinkOf(done[0]);
  return { published: true, mediaIds: done.map(String), permalink };
}

// ---------- Reels ----------
// Facebook Reels API: start an upload, let Facebook fetch the video from its
// public URL, then finish with video_state=PUBLISHED — Facebook processes the
// video and publishes it by itself (it can take a few minutes to appear).
// test mode: checks the Page, the token and the video URL; posts nothing.
async function publishReel({ videoUrl, caption, publish }) {
  const pid = pageId();
  if (!pid) throw new Error("FB_PAGE_ID is not set.");
  if (!videoUrl) throw new Error("No video prepared.");
  if (!publish) {
    await page();
    await checkImages([videoUrl]);
    return { tested: true, containers: 1 };
  }
  const start = await call("POST", `/${pid}/video_reels`, { upload_phase: "start" });
  if (!start.video_id) throw new Error("Facebook did not start the Reel upload.");
  const r = await fetch(`https://rupload.facebook.com/video-upload/${VERSION}/${start.video_id}`, {
    method: "POST",
    headers: { Authorization: "OAuth " + (await pageToken()), file_url: videoUrl },
  });
  const up = await r.json().catch(() => ({}));
  if (!r.ok || up.error || up.success === false) {
    const e = up.error || {};
    throw new Error("Facebook could not fetch the video: " + (e.message || up.debug_info && up.debug_info.message || `answered ${r.status}`));
  }
  const fin = await call("POST", `/${pid}/video_reels`, {
    upload_phase: "finish", video_id: start.video_id, video_state: "PUBLISHED", description: caption || "",
  });
  if (fin.success === false) throw new Error("Facebook did not accept the Reel.");
  const permalink = await permalinkOf(start.video_id);
  return { published: true, mediaIds: [String(start.video_id)], permalink };
}

module.exports = { mode, pageId, configuredVars, envKey, page, tokenInfo, publishMedia, publishReel, PAGE_ID_VARS, TOKEN_VARS };
