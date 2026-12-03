// Publishing a scheduled slot to Instagram — shared by the cron
// (/api/ig-cron) and the "Publish now" button (/api/ig-ok).
//
// A slot goes out only when ALL of these hold:
//   1. INSTAGRAM_PUBLISHING is "on" ("test" stops before publishing)
//   2. its channel is Instagram and its post is Approved in the Content Studio
//   3. it was prepared (images + caption) and given the "OK to publish" (PIN)
//   4. for the cron: it has a time, the time has come, and it's < 24h late
// Anything that changes after the OK drops the OK (lib/calendar-doc.js).

const { redis, hashToObject } = require("./store");
const calDoc = require("./calendar-doc");
const ig = require("./instagram");

const APPROVALS = "karimu:approvals:v1";
const TZ = process.env.INSTAGRAM_TZ_OFFSET || "-03:00"; // São Paulo (no DST since 2019)
const LATE_MS = 24 * 3600 * 1000;
const MAX_ATTEMPTS = 3;

function baseUrl() {
  const b = process.env.PUBLIC_BASE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "");
  return b.replace(/\/$/, "");
}
const slotTime = (s) => (s.date && s.time ? Date.parse(`${s.date}T${s.time}:00${TZ}`) : NaN);

async function approvals() {
  return hashToObject(await redis(["HGETALL", APPROVALS]));
}

// Why a slot can't be published (empty list = ready). `due` adds the time checks.
function blockers(s, appr, { due, now } = {}) {
  const out = [];
  const g = s.ig || {};
  if (!s.postId) out.push("not a post");
  if (s.channel !== "Instagram") out.push("channel is not Instagram");
  if (!appr[s.postId] || appr[s.postId].status !== "approved") out.push("post is not Approved in the Content Studio");
  if (!g.media || !g.media.length || !g.kind) out.push("not prepared for Instagram");
  if (!g.ok) out.push("no OK to publish");
  if (g.status === "published") out.push("already published");
  if (g.status === "publishing") out.push("being published");
  if (due) {
    const t = slotTime(s);
    if (isNaN(t)) out.push("no time set");
    else if (t > now) out.push("not time yet");
    else if (now - t > LATE_MS) out.push("more than 24h late");
    if (g.status === "error" && (g.attempts || 0) >= MAX_ATTEMPTS) out.push("failed " + MAX_ATTEMPTS + " times");
  }
  return out;
}

async function publishSlot(slotId, { trigger }) {
  const mode = ig.mode();
  if (mode === "off") return { ok: false, error: "Publishing is off (INSTAGRAM_PUBLISHING)." };
  const base = baseUrl();
  if (!base) return { ok: false, error: "No public site address (PUBLIC_BASE_URL)." };

  // One publisher per slot at a time.
  const lock = await redis(["SET", "karimu:ig:lock:" + slotId, "1", "NX", "EX", "300"]);
  if (lock !== "OK") return { ok: false, error: "This post is already being published." };
  try {
    const appr = await approvals();
    let slot = null, why = [];
    const claim = await calDoc.mutate((doc) => {
      slot = (doc.slots || []).find((x) => x.id === slotId);
      if (!slot) { why = ["slot not found"]; return false; }
      slot.ig = calDoc.cleanIg(slot.ig);
      why = blockers(slot, appr, trigger === "cron" ? { due: true, now: Date.now() } : {});
      if (why.length) return false;
      slot.ig.status = "publishing";
      slot.ig.attempts = (slot.ig.attempts || 0) + 1;
      slot.ig.error = "";
    });
    if (!claim.ok) return { ok: false, error: "Not published: " + why.join("; ") + "." };

    const urls = slot.ig.media.map((id) => `${base}/ig/${id}.jpg`);
    let result, error = "";
    try {
      result = await ig.publishMedia({ kind: slot.ig.kind, urls, caption: slot.ig.caption, publish: mode === "on" });
    } catch (e) {
      error = e.message;
    }

    await calDoc.mutate((doc) => {
      const s = (doc.slots || []).find((x) => x.id === slotId);
      if (!s) return false;
      s.ig = calDoc.cleanIg(s.ig);
      if (error) { s.ig.status = "error"; s.ig.error = error; }
      else if (result.published) {
        Object.assign(s.ig, { status: "published", error: "", permalink: result.permalink, mediaIds: result.mediaIds, publishedAt: new Date().toISOString() });
        s.posted = true;
      } else {
        Object.assign(s.ig, { status: "tested", error: "", testedAt: new Date().toISOString() });
      }
    });
    if (result && result.published) {
      // Mirror "Posted" on the post's card in the Posts tab.
      try {
        const cur = appr[slot.postId] || { status: "approved", revisions: [] };
        await redis(["HSET", APPROVALS, slot.postId, JSON.stringify(Object.assign({}, cur, { posted: true }))]);
      } catch (e) { /* the slot already says published */ }
    }
    await ig.log({ trigger, slotId, postId: slot.postId, title: slot.title, kind: slot.ig.kind, images: urls.length,
      result: error ? "error" : result.published ? "published" : "tested", error, permalink: result && result.permalink });
    return error ? { ok: false, error } : Object.assign({ ok: true }, result);
  } finally {
    await redis(["DEL", "karimu:ig:lock:" + slotId]).catch(() => {});
  }
}

module.exports = { publishSlot, blockers, approvals, slotTime, baseUrl };
