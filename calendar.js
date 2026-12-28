// calendar.js — two tabs that share one document:
//   • "Weekly Calendar": the themes for each week (name, category, week,
//     comments) as an editable list, plus a read-only month view built from it.
//   • "Post Scheduling": a Mon–Sun grid where approved posts are dragged onto
//     days, with time, channel, language, "Posted" and note slots.
// Loaded after app.js and reuses its globals (POSTS, getEntry, inLanguage,
// languagesOf, LANGS, escapeHTML, openModal, renderAll, PILLAR_ORDER).
//
// The calendar is shared through /api/calendar when a Redis store is
// connected; otherwise it is saved in this browser (same as approvals). Each
// slot keeps a snapshot of the post (title, pillar, format, channels) so
// teammates whose browser doesn't have that post — e.g. an AI draft made
// elsewhere — still see what is scheduled.

const CAL_LOCAL_KEY = "karimu-calendar-v1";
const CAL_VIEW_KEY = "karimu-view-v1";
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// Program themes from knowledge/05-content-pillars.md ("Program themes to rotate across pillars").
const PROGRAM_THEMES = ["Education", "Health & maternal care", "Water & sanitation", "Income generation", "Girls & women", "Community leadership & governance", "Transparency & efficiency"];

let cal = { rev: 0, weeks: {}, slots: [], themes: [] };
let calShared = null; // true = /api/calendar, false = this browser only
let calWeek = mondayOf(new Date());
let calAddingDate = null;
let calSyncMsg = "";
let calApprovedFilter = "";
// The approved list is two queues, one per language: a post dragged (or added)
// from the PT queue is scheduled in Português, from the EN queue in English.
let calQueueLang = "en-US";
let calPollTimer = null;
let currentView = "posts";
let wsNotesOpen = false;             // "Week notes" kept open across re-renders
let wkEditId = null;                 // theme being edited in the Weekly Calendar list
let wkMonth = ymd(new Date()).slice(0, 8) + "01"; // month shown in the read-only month view

// ---------- dates (local time, YYYY-MM-DD) ----------
function ymd(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function parseYmd(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function mondayOf(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return ymd(x);
}
function addDays(s, n) {
  const d = parseYmd(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
}
function weekLabel(monday) {
  const a = parseYmd(monday), b = parseYmd(addDays(monday, 6));
  const left = `${MONTHS[a.getMonth()]} ${a.getDate()}`;
  const right = a.getMonth() === b.getMonth() ? `${b.getDate()}` : `${MONTHS[b.getMonth()]} ${b.getDate()}`;
  return `${left} – ${right}, ${b.getFullYear()}`;
}
const calId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

// ---------- storage + sync ----------
function calLoadLocal() {
  try {
    const raw = localStorage.getItem(CAL_LOCAL_KEY);
    const d = raw ? JSON.parse(raw) : null;
    if (d && d.weeks && d.slots) return Object.assign({ themes: [] }, d);
  } catch (e) { /* fall through */ }
  return { rev: 0, weeks: {}, slots: [], themes: [] };
}
function calSaveLocal() {
  try { localStorage.setItem(CAL_LOCAL_KEY, JSON.stringify(cal)); } catch (e) { calSyncMsg = "Could not save in this browser (storage full)."; }
}

async function calFetch() {
  try {
    const r = await fetch("/api/calendar", { cache: "no-store" });
    if (r.ok) {
      const doc = await r.json();
      if (calShared !== true && doc.rev === 0) {
        // First time the shared store is used: bring along what this browser had.
        const local = calLoadLocal();
        if (local.slots.length || Object.keys(local.weeks).length || (local.themes || []).length) {
          cal = Object.assign({}, local, { rev: 0 });
          calShared = true;
          await calPush(() => {});
          return;
        }
      }
      cal = Object.assign({ themes: [] }, doc);
      calShared = true;
      return;
    }
    if (r.status !== 503) calSyncMsg = "Shared calendar unavailable right now — showing this browser's copy.";
  } catch (e) { /* offline or no API (local preview) */ }
  calShared = false;
  cal = calLoadLocal();
}

// Apply a change locally, then save it. With the shared store, a conflict
// (someone saved first) re-applies the same change on top of their version.
async function calMutate(fn) {
  fn(cal);
  renderCalViews();
  if (!calShared) { calSaveLocal(); return; }
  await calPush(fn);
}

async function calPush(fn) {
  setCalSync("Saving…");
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch("/api/calendar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseRev: cal.rev || 0, doc: cal }),
      });
      if (r.ok) {
        const j = await r.json();
        cal.rev = j.rev;
        cal.updatedAt = j.updatedAt;
        setCalSync("Saved for the team");
        return;
      }
      if (r.status === 409) {
        cal = (await r.json()).doc;
        fn(cal);
        renderCalViews();
        continue;
      }
      const j = await r.json().catch(() => ({}));
      setCalSync("Not saved: " + (j.error || r.status));
      return;
    } catch (e) {
      setCalSync("Not saved (offline?) — try again.");
      return;
    }
  }
  setCalSync("Not saved: too many people editing at once — try again.");
}

function setCalSync(msg) {
  calSyncMsg = msg;
  const el = document.getElementById("cal-sync");
  if (el) el.textContent = msg;
}

// ---------- data helpers ----------
function weekData(monday) {
  return cal.weeks[monday] || { notes: "", themes: [] };
}
function ensureWeek(c, monday) {
  if (!c.weeks[monday]) c.weeks[monday] = { notes: "", themes: [] };
  return c.weeks[monday];
}
function approvedPosts() {
  return POSTS.filter((p) => getEntry(p.id).status === "approved");
}
function slotSnapshot(post) {
  return {
    postId: post.id, title: post.title, pillar: post.pillar || "", format: post.format || "",
    channels: post.channels || [], langs: languagesOf(post),
  };
}
function slotTitle(slot) {
  const post = slot.postId && POSTS.find((p) => p.id === slot.postId);
  if (!post) return slot.title || slot.note;
  // The slot's channel picks the platform version (its title can differ).
  const view = inPlatform(post, slot.channel);
  return inLanguage(view, slot.lang || languagesOf(view)[0]).title;
}

// ---------- actions ----------
function calShiftWeek(n) { calWeek = addDays(calWeek, 7 * n); calAddingDate = null; renderCalViews(); }
function calToday() { calWeek = mondayOf(new Date()); calAddingDate = null; renderCalViews(); }

// ---------- weekly themes (Weekly Calendar tab) ----------
// One flat list: { id, name, category, week (Monday, YYYY-MM-DD), comment, createdAt }.
function themesForWeek(monday) {
  return (cal.themes || []).filter((t) => t.week === monday);
}
// Themes written in the old per-week list ({ text, pillar, owner }) move into
// the flat list the first time the calendar loads.
function hasLegacyThemes(c) {
  return Object.values(c.weeks || {}).some((w) => w.themes && w.themes.length);
}
function migrateLegacyThemes(c) {
  c.themes = c.themes || [];
  Object.keys(c.weeks || {}).forEach((wk) => {
    const w = c.weeks[wk];
    (w.themes || []).forEach((t) => {
      c.themes.push({ id: t.id || calId(), name: t.text, category: t.pillar || "", week: wk, comment: t.owner ? "Who: " + t.owner : "", createdAt: new Date().toISOString() });
    });
    w.themes = [];
  });
}
function wkFormValues(f) {
  return {
    name: f.elements.name.value.trim(),
    category: f.elements.category.value,
    week: f.elements.week.value,
    comment: f.elements.comment.value.trim(),
  };
}
function wkAddTheme(ev) {
  ev.preventDefault();
  const v = wkFormValues(ev.target);
  if (!v.name || !v.week) return;
  const t = Object.assign({ id: calId(), createdAt: new Date().toISOString() }, v);
  wkMonth = v.week.slice(0, 8) + "01";
  calMutate((c) => { (c.themes = c.themes || []).push(t); });
}
function wkStartEdit(id) { wkEditId = id; renderWeekly(); }
function wkCancelEdit() { wkEditId = null; renderWeekly(); }
function wkSaveEdit(ev, id) {
  ev.preventDefault();
  const v = wkFormValues(ev.target);
  if (!v.name || !v.week) return;
  wkEditId = null;
  calMutate((c) => {
    const t = (c.themes || []).find((x) => x.id === id);
    if (t) Object.assign(t, v);
  });
}
function wkDelete(id) {
  const t = (cal.themes || []).find((x) => x.id === id);
  if (!t || !confirm(`Delete the theme “${t.name}”?`)) return;
  if (wkEditId === id) wkEditId = null;
  calMutate((c) => { c.themes = (c.themes || []).filter((x) => x.id !== id); });
}
function wkShiftMonth(n) {
  const d = parseYmd(wkMonth);
  d.setMonth(d.getMonth() + n);
  wkMonth = ymd(d).slice(0, 8) + "01";
  renderWeekly();
}
function wkThisMonth() { wkMonth = ymd(new Date()).slice(0, 8) + "01"; renderWeekly(); }

function calSaveNotes(value) {
  const wk = calWeek;
  if (weekData(wk).notes === value) return;
  calMutate((c) => { ensureWeek(c, wk).notes = value; });
}

function calSchedule(postId, date, lang) {
  const post = POSTS.find((p) => p.id === postId);
  if (!post) return;
  const langs = languagesOf(post);
  const slot = Object.assign({ id: calId(), date, time: "", lang: langs.includes(lang) ? lang : langs[0], channel: (post.channels || [])[0] || "", note: "", posted: false }, slotSnapshot(post));
  calAddingDate = null;
  calMutate((c) => { c.slots.push(slot); });
}
function calAddNote(date, text) {
  if (!text.trim()) return;
  const slot = { id: calId(), date, time: "", postId: "", lang: "", channel: "", title: "", pillar: "", format: "", channels: [], langs: [], note: text.trim(), posted: false };
  calAddingDate = null;
  calMutate((c) => { c.slots.push(slot); });
}
function calSubmitAdd(ev, date) {
  ev.preventDefault();
  const f = ev.target;
  if (f.elements.post.value) calSchedule(f.elements.post.value, date, calQueueLang);
  else calAddNote(date, f.elements.note.value);
}
function calUpdateSlot(id, field, value) {
  calMutate((c) => {
    const s = c.slots.find((x) => x.id === id);
    if (s) s[field] = field === "posted" ? !!value : value;
  });
}
function calRemoveSlot(id) {
  calMutate((c) => { c.slots = c.slots.filter((x) => x.id !== id); });
}
function calOpenAdd(date) { calAddingDate = calAddingDate === date ? null : date; renderCalViews(); }

// Drag and drop: approved posts from the sidebar, or existing slots between days.
function calDragStart(ev, kind, id, lang) {
  ev.dataTransfer.setData("text/plain", JSON.stringify({ kind, id, lang }));
  ev.dataTransfer.effectAllowed = kind === "slot" ? "move" : "copy";
}
function calDragOver(ev) { ev.preventDefault(); ev.currentTarget.classList.add("drop"); }
function calDragLeave(ev) { ev.currentTarget.classList.remove("drop"); }
function calDrop(ev, date) {
  ev.preventDefault();
  ev.currentTarget.classList.remove("drop");
  let d;
  try { d = JSON.parse(ev.dataTransfer.getData("text/plain")); } catch (e) { return; }
  if (d.kind === "post") calSchedule(d.id, date, d.lang);
  if (d.kind === "slot") calUpdateSlot(d.id, "date", date);
}

// ---------- Instagram + Facebook (auto-publishing approved posts) ----------
// A post that is Approved in the Content Studio and scheduled here with the
// Instagram or Facebook channel and a time is published at that time by the
// cron (/api/ig-cron) — the approval is the OK. Both need the slides as
// public JPEGs, and slides are drawn in the browser, so this page prepares
// them automatically from that network's version of the post (and again
// whenever the post content changes). The data lives in `slot.ig` for both.
const AUTO_CHANNELS = ["Instagram", "Facebook"];
const isAuto = (channel) => AUTO_CHANNELS.includes(channel);
// Instagram has two accounts: a Portuguese slot goes to Karimu Brasil once its
// account id is set in Vercel (same rule as lib/instagram.js accountFor).
const igToBrasil = (channel, lang) => channel === "Instagram" && lang === "pt-BR" && !!(igStatus && igStatus.brasil && igStatus.brasil.configured && igStatus.brasil.configured.userId);
const netLabel = (channel, lang) => (igToBrasil(channel, lang) ? "Instagram Brasil" : channel);
// The publishing switch of a network (and, for Instagram, of the slot's account), from /api/ig-status.
function autoMode(channel, lang) {
  if (!igStatus) return "off";
  if (channel === "Facebook") return (igStatus.facebook && igStatus.facebook.mode) || "off";
  if (igToBrasil(channel, lang)) return igStatus.brasil.mode || "off";
  return igStatus.mode || "off";
}
let igStatus = null;          // /api/ig-status
let igBusy = {};              // slotId → message while preparing/publishing
let igQueue = false;          // auto-prepare running
let igFailed = {};            // slotId → last prepare error (not retried until reload)
let igLogOpen = false;

async function igFetchStatus() {
  try {
    const r = await fetch("/api/ig-status", { cache: "no-store" });
    igStatus = r.ok ? await r.json() : null;
  } catch (e) { igStatus = null; }
}

// Which media a post becomes, or why it can't be auto-published.
function igKindFor(post) {
  if (!post) return { error: "post not in this browser" };
  if (post.videos) {
    // A Reel: the full video must be committed (videos/full/), in the slot's language.
    const v = reelVideo(post);
    if (!v || !v.file) return { error: "the full video isn't in the repo yet (videos/full/), so it can't be auto-published" };
    if (/\[VERIFY|ASSET NEEDED/i.test(post.copy || "")) return { error: "the copy still has a [VERIFY] or ASSET NEEDED marker" };
    return { kind: "REELS", n: 1 };
  }
  if (!KarimuKit.isKarimuPost(post)) return { error: "only Karimu-style posts can be auto-published" };
  const n = post.slides.length;
  if (post.kformat === "reel-cover") return { error: "a Reel cover needs the video; not auto-published yet" };
  // Never publish unfinished copy.
  if (/\[VERIFY|ASSET NEEDED/i.test(post.copy || "")) return { error: "the copy still has a [VERIFY] or ASSET NEEDED marker" };
  if (post.kformat === "story") return { kind: "STORIES", n };
  if (n > 10) return { error: "carousels take at most 10 slides" };
  return { kind: n > 1 ? "CAROUSEL" : "IMAGE", n };
}

// The video of a video post in the language it is shown in (its `file` is the
// full 1080×1920 MP4 committed under videos/full/).
function reelVideo(post) {
  if (!post || !post.videos) return null;
  return post.videos[post.language || langOf(post)] || post.videos["en-US"] || null;
}

// Fingerprint of what the images/caption are made from (post text + slides
// in the slot's language). Uploaded photos are per browser, so they are left
// out: otherwise two browsers would keep re-preparing each other's images.
function igSrc(raw, lang, channel) {
  const p = inLanguage(inPlatform(raw, channel || "Instagram"), lang);
  const v = reelVideo(p);
  // Image posts keep their old fingerprint (no re-prepare after this change).
  const t = JSON.stringify(v ? [p.copy, p.hashtags, v.file || "", v.cover || "", p.link || ""] : [p.copy, p.hashtags, p.slides, p.kformat, p.size]);
  let h = 5381;
  for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
  return h.toString(16) + t.length.toString(16);
}
const igLangOf = (slot, raw) => slot.lang || languagesOf(raw)[0];
// Images uploaded, or — for a Reel — the video chosen.
const igPrepared = (g) => (g && g.kind === "REELS" ? !!g.video : !!(g && g.media && g.media.length));

// The caption a network gets: copy + hashtags. On Facebook links work, so the
// post's link is added when it is a real address not already in the copy;
// a link still marked [VERIFY] is left out (and the slot says so).
function captionFor(post, channel) {
  let copy = post.copy || "";
  const link = String(post.link || "").trim();
  let linkNote = "";
  if (channel === "Facebook" && link && !/^n\/a/i.test(link)) {
    if (/\[VERIFY/i.test(link)) linkNote = "Caption as approved; no link added (the post's link field has no confirmed address)";
    else if (/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(link) && !copy.includes(link.replace(/^https?:\/\//, ""))) {
      copy += "\n\n" + (/^https?:/i.test(link) ? link : "https://" + link);
    }
  }
  // 2200 characters: Instagram's limit, and what the shared calendar stores.
  return { caption: [copy, (post.hashtags || []).join(" ")].filter(Boolean).join("\n\n").slice(0, 2200), linkNote };
}

// Best-quality JPEG under ~600 KB (Instagram wants JPEG; the store takes
// < 1 MB per request and base64 adds a third).
function canvasToJpeg(canvas) {
  for (const q of [0.9, 0.84, 0.78, 0.7, 0.62, 0.54, 0.46]) {
    const d = canvas.toDataURL("image/jpeg", q);
    if (d.length * 0.75 < 600 * 1024) return d;
  }
  throw new Error("slide image is too large");
}

// Never spin forever: every step either finishes or reports what timed out.
function igTimeout(promise, ms, what) {
  let t;
  return Promise.race([
    promise,
    new Promise((_, rej) => { t = setTimeout(() => rej(new Error(what + " took too long")), ms); }),
  ]).finally(() => clearTimeout(t));
}

// Slots this browser should (re)prepare: Instagram or Facebook, approved,
// supported, not published, not more than a day in the past, images missing
// or stale.
function igNeedsPrepare(s) {
  if (!s.postId || !isAuto(s.channel) || igFailed[s.id] || igBusy[s.id]) return false;
  const g = s.ig || {};
  if (g.status === "published" || g.status === "publishing") return false;
  if (s.date < addDays(ymd(new Date()), -1)) return false;
  const raw = POSTS.find((p) => p.id === s.postId);
  if (!raw || getEntry(raw.id).status !== "approved") return false;
  const lang = igLangOf(s, raw);
  if (igKindFor(inLanguage(inPlatform(raw, s.channel), lang)).error) return false;
  return !igPrepared(g) || g.src !== igSrc(raw, lang, s.channel);
}

async function igPrepare(slotId) {
  const slot = cal.slots.find((x) => x.id === slotId);
  const raw = slot && POSTS.find((p) => p.id === slot.postId);
  if (!raw) return;
  const lang = igLangOf(slot, raw);
  // The slot channel's version of the post (its format, slides and caption).
  const post = withAssets(inLanguage(inPlatform(raw, slot.channel), lang));
  const k = igKindFor(post);
  if (k.error) throw new Error(k.error);
  if (k.kind === "REELS") {
    // Nothing to render: the committed video and its cover are used as they are.
    const v = reelVideo(post);
    const { caption } = captionFor(post, slot.channel);
    const src = igSrc(raw, lang, slot.channel);
    await calMutate((c) => {
      const s = c.slots.find((x) => x.id === slotId);
      if (s) s.ig = Object.assign({}, s.ig || {}, { media: [], video: v.file, cover: v.cover || "", kind: "REELS", caption, src, preparedAt: new Date().toISOString() });
    });
    return;
  }
  const media = [];
  const n = post.slides.length;
  for (let i = 0; i < n; i++) {
    igBusy[slotId] = `Rendering slide ${i + 1}/${n}…`;
    renderCalendar();
    const canvas = await igTimeout(captureKarimuSlide(post, i), 60000, `Rendering slide ${i + 1}`);
    const jpeg = canvasToJpeg(canvas);
    igBusy[slotId] = `Uploading slide ${i + 1}/${n}…`;
    renderCalendar();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 45000);
    let r, j;
    try {
      r = await fetch("/api/ig-image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dataUrl: jpeg }), signal: ctrl.signal });
      j = await r.json().catch(() => ({}));
    } catch (e) {
      throw new Error(e.name === "AbortError" ? `Uploading slide ${i + 1} took too long` : `Uploading slide ${i + 1} failed: ${e.message}`);
    } finally { clearTimeout(timer); }
    if (!r.ok) throw new Error(`Uploading slide ${i + 1} failed: ` + (j.error || "error " + r.status));
    media.push(j.id);
  }
  const { caption } = captionFor(post, slot.channel);
  const src = igSrc(raw, lang, slot.channel);
  await calMutate((c) => {
    const s = c.slots.find((x) => x.id === slotId);
    if (s) s.ig = Object.assign({}, s.ig || {}, { media, kind: k.kind, caption, src, preparedAt: new Date().toISOString() });
  });
}

// Prepare everything that needs it, one slot at a time, in the background.
async function igAutoPrepare() {
  if (igQueue || !calShared || currentView !== "schedule") return;
  igQueue = true;
  try {
    for (;;) {
      const next = cal.slots.filter(igNeedsPrepare).sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")))[0];
      if (!next) break;
      try { await igPrepare(next.id); }
      catch (e) { igFailed[next.id] = e.message; }
      delete igBusy[next.id];
      renderCalendar();
    }
  } finally { igQueue = false; }
}

async function igPublishNow(slotId) {
  const slot = cal.slots.find((x) => x.id === slotId);
  const net = netLabel((slot && slot.channel) || "Instagram", slot && slot.lang);
  const on = autoMode((slot && slot.channel) || "Instagram", slot && slot.lang) === "on";
  if (!confirm(on ? `Publish this post to Karimu's ${net} now?` : `Test this post now? (test mode: ${net} checks the images, nothing is published)`)) return;
  igBusy[slotId] = on ? "Publishing…" : `Testing with ${net}…`;
  renderCalendar();
  try {
    const r = await fetch("/api/ig-publish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slotId }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.ok === false) alert(j.error || "Didn't work (" + r.status + ").");
    else if (j.published && j.permalink) window.open(j.permalink, "_blank");
  } catch (e) { alert("Didn't work: " + e.message); }
  delete igBusy[slotId];
  await calFetch();
  await igFetchStatus();
  renderCalendar();
}
function igRetry(slotId) { delete igFailed[slotId]; igAutoPrepare(); }

function igWhen(s) {
  const d = parseYmd(s.date);
  return `${DAY_NAMES[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]}${s.time ? " " + s.time : ""}`;
}

function igSlotHTML(s, post) {
  if (!calShared || !isAuto(s.channel)) return "";
  const net = s.channel;
  const g = s.ig || {};
  const lang = post ? igLangOf(s, post) : "";
  const k = igKindFor(post && inLanguage(inPlatform(post, net), lang));
  const approved = post && getEntry(post.id).status === "approved";
  const busy = igBusy[s.id];
  const mode = autoMode(net, s.lang);
  const label = netLabel(net, s.lang);
  const ready = igPrepared(g) && post && g.src === igSrc(post, lang, net);
  let body;
  if (g.status === "published") {
    body = `<div class="ig-state ok">✓ Published${g.permalink ? ` · <a href="${escapeHTML(g.permalink)}" target="_blank" rel="noopener">view</a>` : ""}</div>`;
  } else if (busy) {
    body = `<div class="ig-state busy"><i class="spin"></i> ${escapeHTML(busy)}</div>`;
  } else if (k.error) {
    body = `<div class="ig-state muted">Not auto-published: ${escapeHTML(k.error)}</div>`;
  } else if (!approved) {
    body = `<div class="ig-state muted">Waiting for approval — publishes once the post is Approved</div>`;
  } else if (igFailed[s.id]) {
    body = `<div class="cal-warn">Couldn't prepare the images: ${escapeHTML(igFailed[s.id])}</div><a href="javascript:void 0" class="ig-undo" onclick="igRetry('${s.id}')">try again</a>`;
  } else if (!ready) {
    body = `<div class="ig-state busy"><i class="spin"></i> Preparing images…</div>`;
  } else {
    const when = !s.time ? `<div class="cal-warn">Set a time to publish it</div>`
      : mode === "on" ? `<div class="ig-state ok">⏱ Publishes ${escapeHTML(igWhen(s))}</div>`
      : mode === "test" ? `<div class="ig-state muted">Test mode: checked at ${escapeHTML(igWhen(s))}, not published</div>`
      : `<div class="ig-state muted">Ready · publishing is off</div>`;
    body = `
      ${g.kind === "REELS"
        ? `<div class="ig-ready">Reel video · <a href="${location.origin}/${g.video}" target="_blank" rel="noopener">view</a></div>`
        : `<div class="ig-ready">${g.media.length} image${g.media.length > 1 ? "s" : ""} (${g.kind === "STORIES" ? "Story" : g.kind === "CAROUSEL" ? "carousel" : "single"}) ·
        <a href="${location.origin}/ig/${g.media[0]}.jpg" target="_blank" rel="noopener">view</a></div>`}
      ${when}
      ${(() => { const n = post && captionFor(inLanguage(inPlatform(post, net), lang), net).linkNote; return n ? `<div class="ig-state muted">${escapeHTML(n)}</div>` : ""; })()}
      ${net === "Facebook" && post && basePlatform(post) !== "Facebook" && !(post.platforms && post.platforms.Facebook) ? `<div class="cal-warn">This post has no Facebook version: the ${escapeHTML(basePlatform(post))} caption is used</div>` : ""}
      ${g.status === "tested" ? `<div class="ig-state ok">✓ Test passed — ${label} accepted the images</div>` : ""}
      ${g.status === "error" ? `<div class="cal-warn">${label}: ${escapeHTML(g.error)}</div>` : ""}
      ${g.status === "publishing" ? `<div class="cal-warn">Publishing in progress — check ${label} before retrying</div>` : ""}
      ${g.status === "processing" ? `<div class="ig-state busy"><i class="spin"></i> ${label} is processing the video — it is published on the next check (every 10 min)</div>` : ""}
      ${mode === "test" && g.status !== "publishing" ? `<button class="small ghost ig-btn" onclick="igPublishNow('${s.id}')">Test now</button>` : ""}`;
  }
  return `<div class="ig-box${net === "Facebook" ? " fb" : ""}"><div class="ig-head">${escapeHTML(label)}</div>${body}</div>`;
}

// The token in Vercel, as Meta describes it (type, expiry), and whether the
// Page token the app publishes with expires. Never shows the token itself.
function fbTokenHTML(t) {
  if (!t || !t.env) return "";
  const when = (x) => x.expiresAt === "never" ? "never expires" : x.expiresAt ? "expires " + new Date(x.expiresAt).toLocaleString() : "";
  const env = t.env;
  if (!env.valid) return `<span class="cal-warn">Token (FB_PAGE_TOKEN): not valid${env.error ? " — " + escapeHTML(env.error) : ""}</span>`;
  const used = t.page || env;
  const ok = used.valid && used.expiresAt === "never";
  const parts = [`FB_PAGE_TOKEN: ${escapeHTML(env.type || "?")} token, ${when(env)}`];
  if (t.page) parts.push(`Page token used: ${when(t.page)}`);
  return `<span class="${ok ? "muted" : "cal-warn"}">${parts.join(" · ")}${ok ? "" : " — replace it with a Page token that never expires (see the guide)"}</span>`;
}

// The Karimu Brasil line of the auto-publishing panel (Portuguese Instagram account).
function brasilPanelHTML(st) {
  const b = st.brasil;
  if (!b) return "";
  const c = b.configured || {};
  if (!c.userId && !c.token) return `<div class="fb-line mode-off"><b>Instagram Brasil</b> <span class="muted">not set up — Portuguese posts go to the main account (add INSTAGRAM_ACCESS_TOKEN_PT + INSTAGRAM_USER_ID_PT in Vercel)</span></div>`;
  const missing = [!c.token && "INSTAGRAM_ACCESS_TOKEN_PT", !c.userId && "INSTAGRAM_USER_ID_PT"].filter(Boolean);
  const modeLabel = { off: "OFF — nothing is published", test: "TEST — checks only, nothing is published", on: "ON — Approved posts publish at their time" }[b.mode];
  return `<div class="fb-line mode-${b.mode}"><b>Instagram Brasil</b> <span class="muted">(Portuguese slots)</span>
    <span class="ig-mode">${modeLabel}</span>
    ${b.account ? `<span>@${escapeHTML(b.account.username)}</span>` : ""}
    ${b.quota && b.quota.total ? `<span class="muted">${b.quota.used}/${b.quota.total} API posts in 24h</span>` : ""}
    ${missing.length ? `<span class="cal-warn">Missing in Vercel: ${missing.join(", ")}</span>` : ""}
    ${b.error ? `<span class="cal-warn">Instagram Brasil: ${escapeHTML(b.error)}</span>` : ""}</div>`;
}

// The Facebook line of the auto-publishing panel.
function fbPanelHTML(st) {
  const f = st.facebook;
  if (!f) return "";
  const c = f.configured || {};
  const missing = [!c.pageId && "FB_PAGE_ID", !c.token && "FB_PAGE_TOKEN"].filter(Boolean);
  const modeLabel = { off: "OFF — nothing is published", test: "TEST — checks only, nothing is published", on: "ON — Approved posts publish at their time" }[f.mode];
  return `<div class="fb-line mode-${f.mode}"><b>Facebook auto-publishing</b>
    <span class="ig-mode">${modeLabel}</span>
    ${f.page ? `<span>${f.page.link ? `<a href="${escapeHTML(f.page.link)}" target="_blank" rel="noopener">${escapeHTML(f.page.name)}</a>` : escapeHTML(f.page.name)}</span>` : ""}
    ${missing.length ? `<span class="cal-warn">Missing in Vercel: ${missing.join(", ")}</span>` : ""}
    ${f.error ? `<span class="cal-warn">Facebook: ${escapeHTML(f.error)}</span>` : ""}
    ${fbTokenHTML(f.token)}</div>`;
}

function igPanelHTML() {
  if (calShared === false) return "";
  const st = igStatus;
  if (!st) return `<div class="ig-panel"><b>Instagram auto-publishing</b> <span class="muted">— status unavailable</span></div>`;
  const c = st.configured || {};
  const missing = [!c.token && "INSTAGRAM_ACCESS_TOKEN", !c.userId && "INSTAGRAM_USER_ID"].filter(Boolean);
  const modeLabel = { off: "OFF — nothing is published", test: "TEST — checks only, nothing is published", on: "ON — Approved posts publish at their time" }[st.mode];
  const log = (st.log || []).map((l) => `<li><span class="muted">${new Date(l.at).toLocaleString()}</span> · ${escapeHTML(l.platform || "Instagram")} · ${escapeHTML(l.result)} · ${escapeHTML(l.title || l.postId || "")}${l.error ? ` — <span class="cal-warn">${escapeHTML(l.error)}</span>` : ""}${l.permalink ? ` · <a href="${escapeHTML(l.permalink)}" target="_blank" rel="noopener">view</a>` : ""}</li>`).join("");
  return `
    <div class="ig-panel mode-${st.mode}">
      <b>Instagram auto-publishing</b>
      <span class="ig-mode">${modeLabel}</span>
      ${st.account ? `<span>@${escapeHTML(st.account.username)}</span>` : ""}
      ${st.quota && st.quota.total ? `<span class="muted">${st.quota.used}/${st.quota.total} API posts in 24h</span>` : ""}
      ${!st.production ? `<span class="ig-note">Preview site: the automatic schedule only runs on the production site.</span>` : ""}
      ${missing.length ? `<span class="cal-warn">Missing in Vercel: ${missing.join(", ")}</span>` : ""}
      ${st.error ? `<span class="cal-warn">Instagram: ${escapeHTML(st.error)}</span>` : ""}
      ${brasilPanelHTML(st)}
      ${fbPanelHTML(st)}
      ${log ? `<details class="ig-log"${igLogOpen ? " open" : ""} ontoggle="igLogOpen = this.open"><summary>Activity</summary><ul>${log}</ul></details>` : ""}
    </div>`;
}

// ---------- rendering ----------
function slotHTML(s) {
  const post = s.postId && POSTS.find((p) => p.id === s.postId);
  const missing = s.postId && !post;
  const notApproved = post && getEntry(post.id).status !== "approved";
  const chans = (post ? post.channels : s.channels) || [];
  const langs = (post ? languagesOf(post) : s.langs) || [];
  const title = escapeHTML(slotTitle(s));
  return `
    <div class="cal-slot${s.posted ? " posted" : ""}${s.postId ? "" : " note"}" draggable="true" ondragstart="calDragStart(event, 'slot', '${s.id}')">
      <div class="cal-slot-top">
        <input type="time" value="${s.time}" onchange="calUpdateSlot('${s.id}', 'time', this.value)" title="Time" />
        <button class="ghost small x" onclick="calRemoveSlot('${s.id}')" title="Remove from calendar">✕</button>
      </div>
      ${s.postId
        ? `<a class="cal-slot-title" href="javascript:void 0" onclick="${post ? `openModal('${s.postId}', false, '${s.lang}')` : ""}">${title}</a>
           <div class="cal-slot-meta">${escapeHTML(s.format || "")}${s.pillar ? " · " + escapeHTML(s.pillar) : ""}</div>
           <div class="cal-slot-row">
             ${chans.length > 1 ? `<select onchange="calUpdateSlot('${s.id}', 'channel', this.value)">${chans.map((c) => `<option${c === s.channel ? " selected" : ""}>${escapeHTML(c)}</option>`).join("")}</select>` : `<span class="badge channel">${escapeHTML(s.channel || chans[0] || "")}</span>`}
             ${langs.length > 1 ? `<select onchange="calUpdateSlot('${s.id}', 'lang', this.value)">${langs.map((l) => `<option value="${l}"${l === s.lang ? " selected" : ""}>${LANGS[l].short}</option>`).join("")}</select>` : `<span class="badge lang">${langs[0] ? LANGS[langs[0]].short : ""}</span>`}
           </div>
           ${missing ? `<div class="cal-warn">Not in this browser's queue</div>` : ""}
           ${notApproved ? `<div class="cal-warn">No longer approved here</div>` : ""}`
        : `<div class="cal-slot-note">📝 ${escapeHTML(s.note)}</div>`}
      ${s.postId ? igSlotHTML(s, post) : ""}
      <label class="cal-posted"><input type="checkbox" ${s.posted ? "checked" : ""} onchange="calUpdateSlot('${s.id}', 'posted', this.checked)" /> Posted</label>
    </div>`;
}

function renderCalendar() {
  const root = document.getElementById("calendar-view");
  if (!root || root.hidden) return;
  setTimeout(igAutoPrepare, 0);
  const wk = weekData(calWeek);
  const today = ymd(new Date());
  const days = [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(calWeek, i));
  const approved = approvedPosts();
  const ql = calQueueLang;
  // Times a post is scheduled in the queue's language (a slot with no
  // language is in the post's first language, as everywhere else).
  const countFor = (id, lang = ql) => cal.slots.filter((s) => {
    if (s.postId !== id) return false;
    const p = POSTS.find((x) => x.id === id);
    return (s.lang || (p ? languagesOf(p)[0] : "")) === lang;
  }).length;
  const inQueue = (lang) => approved.filter((p) => languagesOf(p).includes(lang));
  const queue = inQueue(ql);
  const noVersion = approved.length - queue.length;
  // Titles in the queue's language ("Os números de Dabil" in the PT queue).
  const titleIn = (p) => inLanguage(p, ql).title;
  const q = calApprovedFilter.toLowerCase();
  const listed = queue.filter((p) => !q || [titleIn(p), p.title, p.pillar, (p.channels || []).join(" ")].join(" ").toLowerCase().includes(q))
    .sort((a, b) => countFor(a.id) - countFor(b.id));

  const weekThemes = themesForWeek(calWeek);
  // One-line, read-only summary of the week's themes (they are managed in the Weekly Calendar tab).
  const themeSummary = weekThemes.map((t) => `<span class="ws-item ${catClass(t.category)}" title="${escapeHTML([t.category, t.comment].filter(Boolean).join(" · "))}"><i></i>${escapeHTML(t.name)}</span>`).join("");

  const grid = days.map((d, i) => {
    const slots = cal.slots.filter((s) => s.date === d).sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));
    const dt = parseYmd(d);
    const adding = calAddingDate === d;
    return `
      <div class="cal-day${d === today ? " today" : ""}" ondragover="calDragOver(event)" ondragleave="calDragLeave(event)" ondrop="calDrop(event, '${d}')">
        <div class="cal-day-head"><b>${DAY_NAMES[i]}</b> ${dt.getDate()} ${MONTHS[dt.getMonth()]}</div>
        ${slots.map(slotHTML).join("")}
        ${adding ? `
          <form class="cal-add" onsubmit="calSubmitAdd(event, '${d}')">
            <select name="post"><option value="">Choose an approved post (${LANGS[ql].short})…</option>${queue.map((p) => `<option value="${p.id}">${escapeHTML(titleIn(p))}</option>`).join("")}</select>
            <input name="note" placeholder="…or write a note (e.g. Story: event reminder)" />
            <div class="actions"><button class="small primary" type="submit">Add</button><button class="small ghost" type="button" onclick="calOpenAdd('${d}')">Cancel</button></div>
          </form>` : `<button class="small ghost cal-add-btn" onclick="calOpenAdd('${d}')">+ Add</button>`}
      </div>`;
  }).join("");

  root.innerHTML = `
    <div class="cal-head">
      <button class="small" onclick="calShiftWeek(-1)" title="Previous week">←</button>
      <h2>Week of ${weekLabel(calWeek)}</h2>
      <button class="small" onclick="calShiftWeek(1)" title="Next week">→</button>
      <button class="small ghost" onclick="calToday()">This week</button>
      <span class="cal-mode ${calShared ? "shared" : "local"}">${calShared ? "Shared with the team" : "Saved in this browser only"}</span>
      <span class="artwork-note" id="cal-sync">${escapeHTML(calSyncMsg)}</span>
    </div>
    ${calShared === false ? `<div class="cal-banner">The calendar is saved <b>in this browser only</b> until a shared store is connected (Vercel → Storage → Upstash for Redis, on this project). After that, everyone sees and edits the same calendar, and what is saved here is carried over.</div>` : ""}

    <div class="week-summary">
      <span class="ws-label">Themes this week</span>
      ${themeSummary || `<span class="ws-none">None yet</span>`}
      <details class="ws-notes"${wsNotesOpen ? " open" : ""} ontoggle="wsNotesOpen = this.open">
        <summary>📝 Week notes${wk.notes ? "" : " (none)"}</summary>
        <textarea class="cal-notes" placeholder="Notes for the week: campaigns, dates, who does what…" onchange="calSaveNotes(this.value)">${escapeHTML(wk.notes)}</textarea>
      </details>
    </div>
    ${igPanelHTML()}

    <div class="cal-body">
      <aside class="cal-approved">
        <h3>Approved posts <span class="muted">(${approved.length})</span></h3>
        <div class="lang-tabs cal-queues">${["en-US", "pt-BR"].map((l) => `<button class="lang-tab${l === ql ? " active" : ""}" onclick="calQueueLang='${l}'; renderCalViews()">${LANGS[l].short} queue (${inQueue(l).length})</button>`).join("")}</div>
        <input type="search" placeholder="Filter…" value="${escapeHTML(calApprovedFilter)}" oninput="calApprovedFilter=this.value; renderCalViews(); const i=document.querySelector('.cal-approved input'); i.focus(); i.setSelectionRange(i.value.length, i.value.length);" />
        <p class="muted small-note">Drag a post onto a day, or use “+ Add” on the day: it is scheduled in ${LANGS[ql].name}.${noVersion ? ` ${noVersion} approved post${noVersion > 1 ? "s have" : " has"} no ${LANGS[ql].name} version yet (open the post and create it).` : ""}</p>
        <div class="cal-approved-list">
          ${listed.map((p) => {
            const n = countFor(p.id);
            return `<div class="cal-approved-item" draggable="true" ondragstart="calDragStart(event, 'post', '${p.id}', '${ql}')">
              <div class="t">${escapeHTML(titleIn(p))}</div>
              <div class="m">${escapeHTML(p.format || "")} · ${escapeHTML((p.channels || []).join(", "))} · ${languagesOf(p).map((l) => LANGS[l].short).join("/")}${n ? ` · <b>scheduled ${n}× in ${LANGS[ql].short}</b>` : ""}</div>
            </div>`;
          }).join("") || `<p class="muted">No approved posts yet. Approve posts in the Posts tab (✓ Approve) and they appear here.</p>`}
        </div>
      </aside>
      <div class="cal-grid">${grid}</div>
    </div>`;
}

// ---------- Weekly Calendar rendering ----------
function categoryOptions(selected) {
  const opt = (v) => `<option${v === selected ? " selected" : ""}>${escapeHTML(v)}</option>`;
  const pillars = PILLAR_ORDER.filter((p) => p);
  const extra = selected && !pillars.includes(selected) && !PROGRAM_THEMES.includes(selected) ? opt(selected) : "";
  return `<option value="">Choose a theme…</option>${extra}
    <optgroup label="Content pillars">${pillars.map(opt).join("")}</optgroup>
    <optgroup label="Program themes">${PROGRAM_THEMES.map(opt).join("")}</optgroup>`;
}
function weekOptions(selected) {
  const start = addDays(mondayOf(new Date()), -7 * 8);
  const weeks = [];
  for (let i = 0; i < 8 + 27; i++) weeks.push(addDays(start, 7 * i));
  if (selected && !weeks.includes(selected)) weeks.push(selected);
  weeks.sort();
  return weeks.map((w) => `<option value="${w}"${w === selected ? " selected" : ""}>Week of ${weekLabel(w)}</option>`).join("");
}
function themeFormFields(t) {
  return `
    <input name="name" placeholder="Theme name (e.g. World Toilet Day — Tsaayo bathrooms)" value="${escapeHTML(t.name || "")}" required />
    <select name="category">${categoryOptions(t.category || "")}</select>
    <select name="week" required>${weekOptions(t.week || mondayOf(new Date()))}</select>
    <textarea name="comment" rows="2" placeholder="Comments (optional): angle, who, links…">${escapeHTML(t.comment || "")}</textarea>`;
}

// Colour per theme category: pillars and program themes share the brand's
// pillar colours (knowledge/10-karimu-carousel-style.md).
const CAT_COLORS = {
  "Karimu Impact Stories": "blue", "Karimu Talks": "purple", "Karimu Transformed Volunteers": "green",
  "Shorts & Reels": "orange", "Institutional & Special Dates": "navy", "Newsletter & Channel Push": "yellow",
  "Fundraising Support": "rust",
  "Education": "purple", "Health & maternal care": "green", "Water & sanitation": "blue",
  "Income generation": "orange", "Girls & women": "rust", "Community leadership & governance": "teal",
  "Transparency & efficiency": "navy",
};
function catClass(cat) { return "cat-" + (CAT_COLORS[cat] || "gray"); }

function monthViewHTML() {
  const first = parseYmd(wkMonth);
  const y = first.getFullYear(), m = first.getMonth();
  const last = new Date(y, m + 1, 0);
  const today = ymd(new Date());
  const thisWeek = mondayOf(new Date());
  const rows = [];
  for (let wk = mondayOf(first); parseYmd(wk) <= last; wk = addDays(wk, 7)) {
    const ts = themesForWeek(wk).sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || ""));
    const span = ts.length + 2; // day-number row + one row per theme + filler
    // Day cells run the full height of the week row, so the theme bars sit
    // on top of real calendar squares.
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const d = addDays(wk, i), dt = parseYmd(d);
      const label = dt.getDate() === 1 ? `<span class="mv-mon">${MONTHS[dt.getMonth()]} </span>1` : String(dt.getDate());
      return `<div class="mv-day${dt.getMonth() !== m ? " out" : ""}${i >= 5 ? " weekend" : ""}${d === today ? " today" : ""}" style="grid-column:${i + 1};grid-row:1 / ${span + 1}"><span class="mv-num">${label}</span></div>`;
    }).join("");
    const bars = ts.map((t, k) => `
      <div class="mv-bar ${catClass(t.category)}${k === 0 ? " first" : ""}" style="grid-row:${k + 2}" title="${escapeHTML(t.comment || "")}">
        <div class="mv-bar-name">${escapeHTML(t.name)}</div>
        ${t.category || t.comment ? `<div class="mv-bar-meta">${t.category ? `<b>${escapeHTML(t.category)}</b>` : ""}${t.category && t.comment ? " · " : ""}${escapeHTML(t.comment || "")}</div>` : ""}
      </div>`).join("");
    const empty = ts.length ? "" : `<div class="mv-empty" style="grid-row:2">No theme yet</div>`;
    rows.push(`<div class="mv-week${wk === thisWeek ? " current" : ""}" style="grid-template-rows:auto${" auto".repeat(Math.max(ts.length, 1))} minmax(10px, 1fr)">${days}${bars}${empty}</div>`);
  }
  return `
    <div class="mv-head">
      <h3>${MONTH_NAMES[m]} ${y}</h3>
      <div class="mv-nav">
        <button class="small" onclick="wkShiftMonth(-1)" title="Previous month">←</button>
        <button class="small ghost" onclick="wkThisMonth()">Today</button>
        <button class="small" onclick="wkShiftMonth(1)" title="Next month">→</button>
      </div>
      <span class="muted mv-hint">Read-only — built from the list above.</span>
    </div>
    <div class="mv-grid">
      <div class="mv-dow">${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d, i) => `<div><span class="full">${d}</span><span class="short">${DAY_NAMES[i]}</span></div>`).join("")}</div>
      ${rows.join("")}
    </div>`;
}

function renderWeekly() {
  const root = document.getElementById("weekly-view");
  if (!root || root.hidden) return;
  const all = (cal.themes || []).slice().sort((a, b) => (a.week + (a.createdAt || "")).localeCompare(b.week + (b.createdAt || "")));
  const weeks = Array.from(new Set(all.map((t) => t.week)));
  const thisWeek = mondayOf(new Date());
  const list = weeks.map((w) => `
    <div class="wk-group${w === thisWeek ? " current" : ""}">
      <div class="wk-group-head">Week of ${weekLabel(w)}${w === thisWeek ? ` <span class="wk-now">This week</span>` : ""}</div>
      ${all.filter((t) => t.week === w).map((t) => wkEditId === t.id ? `
        <form class="wk-form wk-edit" onsubmit="wkSaveEdit(event, '${t.id}')">
          ${themeFormFields(t)}
          <div class="actions"><button class="small primary" type="submit">Save</button><button class="small ghost" type="button" onclick="wkCancelEdit()">Cancel</button></div>
        </form>` : `
        <div class="wk-item">
          <div class="wk-item-main">
            <div class="wk-name">${escapeHTML(t.name)}${t.category ? ` <span class="wk-cat ${catClass(t.category)}">${escapeHTML(t.category)}</span>` : ""}</div>
            ${t.comment ? `<div class="wk-comment">${escapeHTML(t.comment)}</div>` : ""}
          </div>
          <div class="wk-item-actions">
            <button class="small ghost" onclick="wkStartEdit('${t.id}')">Edit</button>
            <button class="small ghost danger" onclick="wkDelete('${t.id}')">Delete</button>
          </div>
        </div>`).join("")}
    </div>`).join("");

  root.innerHTML = `
    <div class="cal-head">
      <h2>Weekly Calendar</h2>
      <span class="cal-mode ${calShared ? "shared" : "local"}">${calShared ? "Shared with the team" : "Saved in this browser only"}</span>
      <span class="artwork-note" id="cal-sync">${escapeHTML(calSyncMsg)}</span>
    </div>
    ${calShared === false ? `<div class="cal-banner">The calendar is saved <b>in this browser only</b> until a shared store is connected (Vercel → Storage → Upstash for Redis, on this project).</div>` : ""}

    <section class="cal-themes">
      <h3>Add a theme</h3>
      <form class="wk-form" onsubmit="wkAddTheme(event)">
        ${themeFormFields({})}
        <div class="actions"><button class="small primary" type="submit">Add theme</button></div>
      </form>
    </section>

    <section class="cal-themes">
      <h3>Themes by week <span class="muted">(${all.length})</span></h3>
      ${list || `<p class="cal-empty">No themes yet. Add the first one above — it appears here in week order and in the month view below.</p>`}
    </section>

    <section class="cal-themes mv">${monthViewHTML()}</section>`;
}

function renderCalViews() {
  renderWeekly();
  renderCalendar();
}

// ---------- view switching ----------
// Tabs: Posts (#posts) · Weekly Calendar (#weekly-calendar) · Post Scheduling (#post-scheduling).
const VIEW_HASH = { posts: "posts", weekly: "weekly-calendar", schedule: "post-scheduling" };
function viewFromHash(h) {
  h = (h || "").replace(/^#/, "");
  if (h === "posts" || h === "review") return "posts";
  if (h === "weekly-calendar" || h === "weekly") return "weekly";
  if (h === "post-scheduling" || h === "schedule" || h === "calendar") return "schedule";
  return null;
}
function setView(view) {
  if (!VIEW_HASH[view]) view = "posts";
  currentView = view;
  ["posts", "weekly", "schedule"].forEach((v) => document.body.classList.toggle("view-" + v, v === view));
  document.getElementById("review-view").hidden = view !== "posts";
  document.getElementById("weekly-view").hidden = view !== "weekly";
  document.getElementById("calendar-view").hidden = view !== "schedule";
  document.querySelectorAll(".view-tabs button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  try { localStorage.setItem(CAL_VIEW_KEY, view); } catch (e) { /* ignore */ }
  if (location.hash !== "#" + VIEW_HASH[view]) history.replaceState(null, "", "#" + VIEW_HASH[view]);
  clearInterval(calPollTimer);
  if (view !== "posts") {
    renderCalViews();
    calFetch().then(async () => {
      if (hasLegacyThemes(cal)) await calMutate(migrateLegacyThemes);
      if (view === "schedule") await igFetchStatus();
      renderCalViews();
    });
    // Pick up teammates' changes; skip while someone is typing here.
    calPollTimer = setInterval(async () => {
      if (!calShared || document.hidden) return;
      const a = document.activeElement;
      if (a && a.closest && a.closest("#calendar-view, #weekly-view") && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return;
      if (wkEditId) return;
      const before = cal.rev;
      await calFetch();
      const igBefore = JSON.stringify(igStatus);
      if (currentView === "schedule") await igFetchStatus();
      if (cal.rev !== before || JSON.stringify(igStatus) !== igBefore) renderCalViews();
    }, 30000);
  }
}

// Approving a post in the modal should refresh the scheduling list too.
const renderAllReview = renderAll;
renderAll = function () {
  renderAllReview();
  renderCalendar();
};

document.addEventListener("DOMContentLoaded", () => {
  let start = viewFromHash(location.hash);
  if (!start) {
    try {
      const saved = localStorage.getItem(CAL_VIEW_KEY);
      start = saved === "review" ? "posts" : saved === "calendar" ? "schedule" : saved;
    } catch (e) { /* ignore */ }
  }
  setView(VIEW_HASH[start] ? start : "posts");
});
