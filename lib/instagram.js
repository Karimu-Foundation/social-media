// Instagram publishing for the Content Studio (Instagram API with Instagram Login).
//
// Env vars (Vercel → Settings → Environment Variables):
//   INSTAGRAM_ACCESS_TOKEN  long-lived token from the Meta app ("API setup with Instagram login")
//   INSTAGRAM_USER_ID       the Instagram account id shown next to the token
//   INSTAGRAM_PUBLISHING    off (default) | test | on
//                             off  — nothing is sent to Instagram
//                             test — media containers are created and checked, never published
//                             on   — Approved posts are published at their scheduled time
//   INSTAGRAM_API_VERSION   optional, default v22.0
//   CRON_SECRET             optional; when set, /api/ig-cron only runs for Vercel Cron
//
// Karimu Brasil (the Portuguese account) has its own set, same meaning:
//   INSTAGRAM_ACCESS_TOKEN_PT, INSTAGRAM_USER_ID_PT, INSTAGRAM_PUBLISHING_PT
// Once INSTAGRAM_USER_ID_PT is set, an Instagram slot in Portuguese (pt-BR)
// goes to the Brazil account and an English one to @karimufoundation
// (accountFor). Each account has its own switch, token and refresh.
//
// The token is refreshed by the cron and the fresh one is kept in Redis
// (karimu:ig:token), because a function cannot rewrite its own env vars.
// The stored copy remembers which env token it came from: when someone puts a
// new token in Vercel, the new one wins and the old refreshed copy is ignored.

const crypto = require("crypto");
const { configured: storeConfigured, redis } = require("./store");

const LOG_KEY = "karimu:ig:log";
const VERSION = process.env.INSTAGRAM_API_VERSION || "v22.0";
const BASE = "https://graph.instagram.com/" + VERSION;

// One Instagram account. suffix "" = @karimufoundation, "_PT" = Karimu Brasil.
function account(suffix, label) {
const TOKEN_KEY = "karimu:ig:token" + suffix.toLowerCase().replace("_", ":");
const SWITCH = "INSTAGRAM_PUBLISHING" + suffix;
const TOKEN_VAR = "INSTAGRAM_ACCESS_TOKEN" + suffix;
const USER_VAR = "INSTAGRAM_USER_ID" + suffix;

function mode() {
  const m = String(process.env[SWITCH] || "off").trim().toLowerCase();
  return m === "on" || m === "test" ? m : "off";
}
const userId = () => String(process.env[USER_VAR] || "").trim();

const envToken = () => String(process.env[TOKEN_VAR] || "").trim().replace(/^["']|["']$/g, "");
const envHash = () => crypto.createHash("sha256").update(envToken()).digest("hex").slice(0, 16);

async function getToken() {
  const token = envToken();
  if (storeConfigured() && token) {
    try {
      const raw = await redis(["GET", TOKEN_KEY]);
      if (raw) {
        const t = JSON.parse(raw);
        if (t && t.token && t.envHash === envHash()) return t;
      }
    } catch (e) { /* fall back to the env var */ }
  }
  return token ? { token, refreshedAt: null, source: "env" } : null;
}

async function call(method, path, params) {
  const t = await getToken();
  if (!t) throw new Error(TOKEN_VAR + " is not set.");
  const qs = new URLSearchParams(Object.assign({}, params || {}, { access_token: t.token }));
  const url = method === "GET" ? `${BASE}${path}?${qs}` : `${BASE}${path}`;
  const r = await fetch(url, method === "GET" ? {} : {
    method, headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: qs.toString(),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = j.error || {};
    throw new Error((e.error_user_msg || e.message || `Instagram answered ${r.status}`) + (e.code ? ` (code ${e.code})` : ""));
  }
  return j;
}

// ---------- account ----------
const me = () => call("GET", "/me", { fields: "user_id,username" });
const publishingLimit = () => call("GET", `/${userId()}/content_publishing_limit`, { fields: "quota_usage,config" });

// Long-lived tokens last ~60 days; refreshing (allowed once the token is
// 24h old) gives another 60. The cron refreshes when the last one is >7 days old.
async function refreshTokenIfDue() {
  const t = await getToken();
  if (!t || !storeConfigured()) return { refreshed: false };
  const age = t.refreshedAt ? Date.now() - Date.parse(t.refreshedAt) : Infinity;
  if (age < 7 * 24 * 3600 * 1000) return { refreshed: false };
  const qs = new URLSearchParams({ grant_type: "ig_refresh_token", access_token: t.token });
  const r = await fetch("https://graph.instagram.com/refresh_access_token?" + qs);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) {
    // First run with a brand-new env token (<24h old) fails here; try again next time.
    return { refreshed: false, error: (j.error && j.error.message) || `refresh answered ${r.status}` };
  }
  await redis(["SET", TOKEN_KEY, JSON.stringify({ token: j.access_token, refreshedAt: new Date().toISOString(), expiresIn: j.expires_in, envHash: envHash() })]);
  return { refreshed: true };
}

// ---------- publishing ----------
async function waitFinished(containerId, maxMs) {
  const until = Date.now() + (maxMs || 25000);
  for (;;) {
    const s = await call("GET", `/${containerId}`, { fields: "status_code,status" });
    if (s.status_code === "FINISHED") return;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") throw new Error(`Instagram could not process the media (${s.status || s.status_code}).`);
    if (Date.now() > until) throw new Error("Instagram is still processing the media; it will be retried.");
    await new Promise((r) => setTimeout(r, 2000));
  }
}

// kind: IMAGE (1 url) | CAROUSEL (2–10 urls) | STORIES (1+ urls, one story each).
// publish=false (test mode) stops after the containers are created and checked.
async function publishMedia({ kind, urls, caption, publish }) {
  const uid = userId();
  if (!uid) throw new Error(USER_VAR + " is not set.");
  if (!urls || !urls.length) throw new Error("No images prepared.");
  const done = [];
  if (kind === "CAROUSEL") {
    if (urls.length < 2 || urls.length > 10) throw new Error("A carousel needs 2 to 10 images.");
    const children = [];
    for (const url of urls) children.push((await call("POST", `/${uid}/media`, { image_url: url, is_carousel_item: "true" })).id);
    for (const c of children) await waitFinished(c);
    const parent = (await call("POST", `/${uid}/media`, { media_type: "CAROUSEL", children: children.join(","), caption: caption || "" })).id;
    await waitFinished(parent);
    if (!publish) return { tested: true, containers: children.length + 1 };
    done.push((await call("POST", `/${uid}/media_publish`, { creation_id: parent })).id);
  } else if (kind === "STORIES") {
    const ids = [];
    for (const url of urls) ids.push((await call("POST", `/${uid}/media`, { image_url: url, media_type: "STORIES" })).id);
    for (const c of ids) await waitFinished(c);
    if (!publish) return { tested: true, containers: ids.length };
    for (const c of ids) done.push((await call("POST", `/${uid}/media_publish`, { creation_id: c })).id);
  } else {
    const c = (await call("POST", `/${uid}/media`, { image_url: urls[0], caption: caption || "" })).id;
    await waitFinished(c);
    if (!publish) return { tested: true, containers: 1 };
    done.push((await call("POST", `/${uid}/media_publish`, { creation_id: c })).id);
  }
  let permalink = "";
  try { permalink = (await call("GET", `/${done[0]}`, { fields: "permalink" })).permalink || ""; } catch (e) { /* optional */ }
  return { published: true, mediaIds: done, permalink };
}

// ---------- Reels ----------
// A video takes Meta a while to process (often more than one 60s function
// run), so a Reel is two steps: create the container, then publish it once
// its status is FINISHED — on the same run if it is quick, otherwise on a
// later cron run (the container id is kept on the slot).
// Returns { processing, container } | { tested, containers } | { published, mediaIds, permalink }.
async function publishReel({ container, videoUrl, coverUrl, caption, publish, waitMs }) {
  const uid = userId();
  if (!uid) throw new Error(USER_VAR + " is not set.");
  if (!container) {
    if (!videoUrl) throw new Error("No video prepared.");
    const params = { media_type: "REELS", video_url: videoUrl, caption: caption || "", share_to_feed: "true" };
    if (coverUrl) params.cover_url = coverUrl;
    container = (await call("POST", `/${uid}/media`, params)).id;
  }
  const until = Date.now() + (waitMs == null ? 35000 : waitMs);
  for (;;) {
    const st = await call("GET", `/${container}`, { fields: "status_code,status" });
    if (st.status_code === "FINISHED") break;
    if (st.status_code === "ERROR" || st.status_code === "EXPIRED") throw new Error(`Instagram could not process the video (${st.status || st.status_code}).`);
    if (Date.now() > until) return { processing: true, container };
    await new Promise((r) => setTimeout(r, 4000));
  }
  if (!publish) return { tested: true, containers: 1 };
  const id = (await call("POST", `/${uid}/media_publish`, { creation_id: container })).id;
  let permalink = "";
  try { permalink = (await call("GET", `/${id}`, { fields: "permalink" })).permalink || ""; } catch (e) { /* optional */ }
  return { published: true, mediaIds: [id], permalink };
}

return { label, suffix, switchName: SWITCH, tokenVar: TOKEN_VAR, userVar: USER_VAR,
  mode, userId, getToken, me, publishingLimit, refreshTokenIfDue, publishMedia, publishReel };
}

const main = account("", "Instagram");
const pt = account("_PT", "Instagram Brasil");

// Which account an Instagram slot goes to: Portuguese slots to Karimu Brasil
// once its account id is set in Vercel; everything else to @karimufoundation.
const accountFor = (lang) => (lang === "pt-BR" && pt.userId() ? pt : main);

// ---------- activity log (last 100 events) ----------
async function log(event) {
  if (!storeConfigured()) return;
  const row = JSON.stringify(Object.assign({ at: new Date().toISOString() }, event));
  try {
    await redis(["LPUSH", LOG_KEY, row]);
    await redis(["LTRIM", LOG_KEY, "0", "99"]);
  } catch (e) { /* logging never blocks publishing */ }
}
async function readLog(n) {
  if (!storeConfigured()) return [];
  const rows = await redis(["LRANGE", LOG_KEY, "0", String((n || 20) - 1)]);
  return (rows || []).map((r) => { try { return JSON.parse(r); } catch (e) { return null; } }).filter(Boolean);
}

module.exports = Object.assign({}, main, { main, pt, accountFor, log, readLog });
