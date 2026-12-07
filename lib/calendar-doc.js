// The shared calendar document (Weekly Calendar themes + Post Scheduling
// slots), stored as one JSON value in Redis with compare-and-set on `rev`.
// Used by /api/calendar (browsers) and by the Instagram endpoints.

const { redis } = require("./store");

const KEY = "karimu:calendar:v1";
const MAX_BYTES = 900 * 1024;

// Write only if the stored rev is still the one we started from; otherwise
// return the current document.
const CAS = `local cur = redis.call('GET', KEYS[1])
local r = 0
if cur then r = tonumber(cjson.decode(cur)['rev']) or 0 end
if r ~= tonumber(ARGV[2]) then return cur or '' end
redis.call('SET', KEYS[1], ARGV[1])
return 'OK'`;

const empty = () => ({ rev: 0, updatedAt: null, weeks: {}, slots: [], themes: [] });
const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const IMG_ID = /^[a-z0-9]{8,40}$/;
const KINDS = new Set(["IMAGE", "CAROUSEL", "STORIES", "REELS"]);
// A Reel's video and cover: files committed to the repo, served by the site.
const VIDEO_PATH = /^videos\/full\/[A-Za-z0-9._-]+\.mp4$/;
const COVER_PATH = /^videos\/previews\/[A-Za-z0-9._-]+\.jpg$/;

// Auto-publishing fields on a slot (Instagram or Facebook). The browser sets
// what was prepared (images — or, for a Reel, the video and cover paths —,
// caption, kind, and `src`, a fingerprint of the post content they were made
// from); the publishing result belongs to the server. `container` is the id
// of a Reel that Meta is still processing (published on a later run).
function cleanIg(ig) {
  ig = ig || {};
  return {
    media: (Array.isArray(ig.media) ? ig.media : []).filter((m) => IMG_ID.test(m)).slice(0, 10),
    kind: KINDS.has(ig.kind) ? ig.kind : "",
    video: VIDEO_PATH.test(ig.video || "") ? ig.video : "",
    cover: COVER_PATH.test(ig.cover || "") ? ig.cover : "",
    caption: str(ig.caption, 2200),
    preparedAt: str(ig.preparedAt, 40), src: str(ig.src, 40),
    status: ["", "tested", "publishing", "processing", "published", "error", "missed"].includes(ig.status) ? ig.status : "",
    container: str(ig.container, 40), processingSince: str(ig.processingSince, 40),
    error: str(ig.error, 500), permalink: str(ig.permalink, 300),
    mediaIds: (Array.isArray(ig.mediaIds) ? ig.mediaIds : []).map((x) => str(String(x), 40)).slice(0, 10),
    publishedAt: str(ig.publishedAt, 40), testedAt: str(ig.testedAt, 40),
    attempts: Math.max(0, Math.min(99, parseInt(ig.attempts, 10) || 0)),
  };
}
const SERVER_IG = ["status", "error", "permalink", "mediaIds", "publishedAt", "testedAt", "attempts", "container", "processingSince"];

// Keep only the fields the calendar uses, with sane sizes.
function clean(doc) {
  const weeks = {};
  Object.keys((doc && doc.weeks) || {}).filter((k) => DATE.test(k)).slice(0, 520).forEach((k) => {
    const w = doc.weeks[k] || {};
    weeks[k] = {
      notes: str(w.notes, 4000),
      themes: (Array.isArray(w.themes) ? w.themes : []).slice(0, 60).map((t) => ({
        id: str(t.id, 40), text: str(t.text, 300), pillar: str(t.pillar, 80), owner: str(t.owner, 80), done: !!t.done,
      })).filter((t) => t.id && t.text),
    };
  });
  const slots = (Array.isArray(doc && doc.slots) ? doc.slots : []).slice(0, 3000).map((s) => ({
    id: str(s.id, 40), date: DATE.test(s.date) ? s.date : "", time: /^\d{2}:\d{2}$/.test(s.time) ? s.time : "",
    postId: str(s.postId, 80), lang: s.lang === "pt-BR" ? "pt-BR" : s.lang === "en-US" ? "en-US" : "",
    channel: str(s.channel, 40), title: str(s.title, 200), pillar: str(s.pillar, 80), format: str(s.format, 60),
    channels: (Array.isArray(s.channels) ? s.channels : []).slice(0, 8).map((c) => str(c, 40)),
    langs: (Array.isArray(s.langs) ? s.langs : []).filter((l) => l === "en-US" || l === "pt-BR"),
    note: str(s.note, 500), posted: !!s.posted,
    ig: cleanIg(s.ig),
  })).filter((s) => s.id && s.date && (s.postId || s.note));
  // Weekly Calendar themes: one flat list, each tied to a week (its Monday).
  const themes = (Array.isArray(doc && doc.themes) ? doc.themes : []).slice(0, 2000).map((t) => ({
    id: str(t.id, 40), name: str(t.name, 200), category: str(t.category, 80),
    week: DATE.test(t.week) ? t.week : "", comment: str(t.comment, 2000), createdAt: str(t.createdAt, 40),
  })).filter((t) => t.id && t.name && t.week);
  return { weeks, slots, themes };
}

// A browser save: the server-owned Instagram fields come from the stored
// document, never from the browser. When a slot's time, images or caption
// change, an old error/test result is cleared so it can be tried again.
function protectServerFields(next, current) {
  const byId = {};
  ((current && current.slots) || []).forEach((s) => { byId[s.id] = s; });
  next.slots.forEach((s) => {
    const cur = byId[s.id];
    const curIg = cleanIg(cur && cur.ig);
    SERVER_IG.forEach((k) => { s.ig[k] = curIg[k]; });
    if (!cur || curIg.status === "published" || curIg.status === "publishing" || curIg.status === "processing") return;
    const fp = (x) => JSON.stringify([x.date, x.time, x.lang, x.channel, (x.ig || {}).media, (x.ig || {}).video || "", (x.ig || {}).caption]);
    if (fp(s) !== fp(cur)) { s.ig.status = ""; s.ig.error = ""; s.ig.attempts = 0; s.ig.container = ""; s.ig.processingSince = ""; }
  });
  return next;
}

async function read() {
  const raw = await redis(["GET", KEY]);
  return raw ? Object.assign(empty(), JSON.parse(raw)) : empty();
}

// Write `doc` on top of rev `baseRev`. Returns { ok: true, rev } or { ok: false, current }.
async function write(doc, baseRev) {
  const next = Object.assign({ rev: baseRev + 1, updatedAt: new Date().toISOString() }, clean(doc));
  const json = JSON.stringify(next);
  if (Buffer.byteLength(json) > MAX_BYTES) {
    const e = new Error("The calendar is too large to save. Remove old weeks first.");
    e.status = 413;
    throw e;
  }
  const out = await redis(["EVAL", CAS, "1", KEY, json, String(baseRev)]);
  if (out === "OK") return { ok: true, rev: next.rev, updatedAt: next.updatedAt };
  return { ok: false, current: out ? JSON.parse(out) : empty() };
}

// Server-side change with retries: read, apply fn(doc), write; on a conflict
// re-read and apply again. fn may return false to cancel.
async function mutate(fn) {
  for (let i = 0; i < 6; i++) {
    const doc = await read();
    const res = fn(doc);
    if (res === false) return { ok: false, cancelled: true, doc };
    const w = await write(doc, doc.rev || 0);
    if (w.ok) return { ok: true, doc: Object.assign(doc, { rev: w.rev }) };
  }
  throw new Error("Too many people editing the calendar at once — try again.");
}

module.exports = { KEY, empty, clean, cleanIg, protectServerFields, read, write, mutate };
