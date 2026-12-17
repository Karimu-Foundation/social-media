// Publishing a scheduled slot to Instagram or Facebook — shared by the cron
// (/api/ig-cron) and the "Test now" button (/api/ig-publish). Only the cron
// publishes: posts go out at their scheduled time, never on demand (the team
// removed "Publish now", Dec 2026); a manual call works in test mode only. The slot's
// channel picks the network; its prepared images, caption and result live in
// `slot.ig` for both (the name is historical: it is the auto-publishing data).
//
// A slot goes out only when ALL of these hold:
//   1. that network's switch is "on" — INSTAGRAM_PUBLISHING or
//      FACEBOOK_PUBLISHING ("test" stops before publishing)
//   2. its channel is Instagram or Facebook and its post is Approved in the
//      Content Studio (the approval is the OK — checked again at publishing time)
//   3. its images + caption were prepared (done automatically by the browser,
//      from that network's version of the post)
//   4. for the cron: it has a time, the time has come, and it's < 24h late

const { redis, hashToObject } = require("./store");
const calDoc = require("./calendar-doc");
const ig = require("./instagram");
const fb = require("./facebook");

// The networks the Content Studio publishes to automatically.
// Instagram has two accounts: a Portuguese slot goes to Karimu Brasil once
// INSTAGRAM_USER_ID_PT is set (lib/instagram.js accountFor), so pass the slot's language.
const PUBLISHERS = { Instagram: ig, Facebook: fb };
const SWITCH = { Instagram: "INSTAGRAM_PUBLISHING", Facebook: "FACEBOOK_PUBLISHING" };
const publisherFor = (channel, lang) => (channel === "Instagram" ? ig.accountFor(lang) : PUBLISHERS[channel] || null);
const switchOf = (channel, pub) => (pub && pub.switchName) || SWITCH[channel];
const netName = (channel, pub) => (pub && pub.label) || channel;

const APPROVALS = "karimu:approvals:v1";
const TZ = process.env.INSTAGRAM_TZ_OFFSET || "-03:00"; // São Paulo (no DST since 2019)
const LATE_MS = 24 * 3600 * 1000;
const MAX_ATTEMPTS = 3;
const PROCESSING_MAX_MS = 60 * 60 * 1000; // a Reel still processing after 1h is an error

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
  if (!publisherFor(s.channel)) out.push("channel is not Instagram or Facebook");
  if (!appr[s.postId] || appr[s.postId].status !== "approved") out.push("post is not Approved in the Content Studio");
  const prepared = g.kind === "REELS" ? !!g.video : !!(g.media && g.media.length && g.kind);
  if (!prepared) out.push("not prepared for " + (s.channel || "publishing"));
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
  const base = baseUrl();
  if (!base) return { ok: false, error: "No public site address (PUBLIC_BASE_URL)." };

  // One publisher per slot at a time.
  const lock = await redis(["SET", "karimu:ig:lock:" + slotId, "1", "NX", "EX", "300"]);
  if (lock !== "OK") return { ok: false, error: "This post is already being published." };
  try {
    const appr = await approvals();
    // Which network: the slot's channel, read from the stored calendar.
    const stored = ((await calDoc.read()).slots || []).find((x) => x.id === slotId);
    const channel = stored && stored.channel;
    const lang = stored && stored.lang;
    const pub = publisherFor(channel, lang);
    const net = netName(channel, pub);
    if (!pub) return { ok: false, error: "Not published: channel is not Instagram or Facebook." };
    const mode = pub.mode();
    if (mode === "off") return { ok: false, error: `Publishing is off (${switchOf(channel, pub)}).` };
    if (trigger !== "cron" && mode === "on") return { ok: false, error: "Posts are published only at their scheduled time. To publish sooner, set the slot's time a few minutes ahead." };
    let slot = null, why = [];
    const claim = await calDoc.mutate((doc) => {
      slot = (doc.slots || []).find((x) => x.id === slotId);
      if (!slot) { why = ["slot not found"]; return false; }
      slot.ig = calDoc.cleanIg(slot.ig);
      why = blockers(slot, appr, trigger === "cron" ? { due: true, now: Date.now() } : {});
      if (slot.channel !== channel) why.push("channel changed");
      if ((slot.lang || "") !== (lang || "")) why.push("language changed");
      if (why.length) return false;
      // Checking on a Reel that Meta is still processing is not a new attempt.
      if (slot.ig.status !== "processing") slot.ig.attempts = (slot.ig.attempts || 0) + 1;
      slot.ig.status = "publishing";
      slot.ig.error = "";
    });
    if (!claim.ok) return { ok: false, error: "Not published: " + why.join("; ") + "." };

    const reel = slot.ig.kind === "REELS";
    const urls = reel ? [`${base}/${slot.ig.video}`] : slot.ig.media.map((id) => `${base}/ig/${id}.jpg`);
    const wasProcessing = !!slot.ig.container;
    let result, error = "";
    try {
      if (reel) {
        if (slot.ig.processingSince && Date.now() - Date.parse(slot.ig.processingSince) > PROCESSING_MAX_MS) {
          throw new Error(`${net} was still processing the video after 1 hour.`);
        }
        result = await pub.publishReel({
          container: slot.ig.container, videoUrl: urls[0],
          coverUrl: slot.ig.cover ? `${base}/${slot.ig.cover}` : "",
          caption: slot.ig.caption, publish: mode === "on",
        });
      } else {
        result = await pub.publishMedia({ kind: slot.ig.kind, urls, caption: slot.ig.caption, publish: mode === "on" });
      }
    } catch (e) {
      error = e.message;
    }

    await calDoc.mutate((doc) => {
      const s = (doc.slots || []).find((x) => x.id === slotId);
      if (!s) return false;
      s.ig = calDoc.cleanIg(s.ig);
      if (error) { s.ig.status = "error"; s.ig.error = error; s.ig.container = ""; s.ig.processingSince = ""; }
      else if (result.processing) {
        // Meta is still processing the video: the cron checks again next run.
        Object.assign(s.ig, { status: "processing", error: "", container: result.container, processingSince: s.ig.processingSince || new Date().toISOString() });
      } else if (result.published) {
        Object.assign(s.ig, { status: "published", error: "", permalink: result.permalink, mediaIds: result.mediaIds, publishedAt: new Date().toISOString(), container: "", processingSince: "" });
        s.posted = true;
      } else {
        Object.assign(s.ig, { status: "tested", error: "", testedAt: new Date().toISOString(), container: "", processingSince: "" });
      }
    });
    if (result && result.published) {
      // Mirror "Posted" on the post's card in the Posts tab.
      try {
        const cur = appr[slot.postId] || { status: "approved", revisions: [] };
        await redis(["HSET", APPROVALS, slot.postId, JSON.stringify(Object.assign({}, cur, { posted: true }))]);
      } catch (e) { /* the slot already says published */ }
    }
    // A Reel still processing is logged once, when it starts.
    if (!(result && result.processing && wasProcessing)) {
      await ig.log({ platform: net, mode, trigger, slotId, postId: slot.postId, title: slot.title, kind: slot.ig.kind, images: urls.length,
        result: error ? "error" : result.processing ? "processing" : result.published ? "published" : "tested", error, permalink: result && result.permalink });
    }
    return error ? { ok: false, error } : Object.assign({ ok: true }, result);
  } finally {
    await redis(["DEL", "karimu:ig:lock:" + slotId]).catch(() => {});
  }
}

module.exports = { publishSlot, blockers, approvals, slotTime, baseUrl, publisherFor, PUBLISHERS };
