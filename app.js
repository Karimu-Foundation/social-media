// Karimu Content Studio — app logic
// Approval state is stored in this browser's localStorage only (no backend).
// See README.md for how to upgrade to shared/synced storage later.

const STORAGE_KEY = "karimu-posts-state-v1";
const GENERATED_KEY = "karimu-posts-generated-v1";
const DELETED_KEY = "karimu-posts-deleted-v1";

function loadDeleted() {
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveDeleted(list) {
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("Could not save the deleted list.", e);
  }
}

let deletedIds = loadDeleted();

function loadGenerated() {
  try {
    const raw = localStorage.getItem(GENERATED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("Could not read generated posts, starting fresh.", e);
    return [];
  }
}

function saveGenerated(list) {
  try {
    localStorage.setItem(GENERATED_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("Could not save generated posts.", e);
  }
}

// ---- uploaded photo assets (this browser only, same as approval state) ----
// Photos are kept as resized data URLs. Same-origin, so the PNG export's canvas
// stays untainted (the reason Drive URLs were rejected), and small enough that a
// batch fits in localStorage's ~5MB budget — a full-resolution phone photo would
// exhaust the quota on the second file.
const ASSETS_KEY = "karimu-posts-assets-v1";
const ASSET_MAX_DIM = 1280; // the widest kraft photo slot renders at 1080
const ASSET_QUALITY = 0.78;

function loadAssets() {
  try {
    const raw = localStorage.getItem(ASSETS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn("Could not read uploaded assets, starting fresh.", e);
    return {};
  }
}

let ASSETS = loadAssets();

// The artwork photo slots each format actually renders — see kraft-render.js.
function photoSlotsFor(post) {
  if (typeof KarimuKit !== "undefined" && KarimuKit.isKarimuPost(post)) {
    return KarimuKit.photoSlots(post);
  }
  const format = post.format;
  if (format === "Before / After") {
    return [
      { key: "beforePhotoFile", label: "Before photo" },
      { key: "afterPhotoFile", label: "After photo" },
    ];
  }
  if (format === "Data card" || format === "Single-stat card" || format === "CTA card") {
    return []; // these templates are type-only
  }
  return [{ key: "photoFile", label: "Photo" }];
}

// Shrink an upload to something that both renders well and can be persisted.
function fileToResizedDataURL(file) {
  return new Promise((resolve, reject) => {
    if (!/^image\//.test(file.type)) {
      reject(new Error('"' + file.name + '" is not an image.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read "' + file.name + '".'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('"' + file.name + '" could not be decoded. iPhone photos are often HEIC, which browsers cannot read — export as JPEG first.'));
      img.onload = () => {
        const scale = Math.min(1, ASSET_MAX_DIM / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", ASSET_QUALITY));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function persistAssets(next) {
  try {
    localStorage.setItem(ASSETS_KEY, JSON.stringify(next));
  } catch (e) {
    throw new Error("This browser's storage is full. Uploaded photos live in localStorage (about 5MB in total), so remove a photo from another post before adding more.");
  }
  ASSETS = next;
}

function storeAsset(postId, slotKey, dataUrl) {
  const next = Object.assign({}, ASSETS);
  next[postId] = Object.assign({}, next[postId]);
  next[postId][slotKey] = dataUrl;
  persistAssets(next);
}

function clearAsset(postId, slotKey) {
  const next = Object.assign({}, ASSETS);
  if (!next[postId]) return;
  next[postId] = Object.assign({}, next[postId]);
  delete next[postId][slotKey];
  if (!Object.keys(next[postId]).length) delete next[postId];
  persistAssets(next);
}

// Merge stored uploads into a post at render time rather than mutating it:
// templates with photo slots get the real photo in place of the dashed shot
// brief, type-only templates and seed posts get the plain card thumbnail.
// Nothing is written back, so removing a photo just stops merging it and the
// saved drafts never carry data URLs.
function withAssets(post) {
  const stored = ASSETS[post.id];
  if (!stored || !Object.keys(stored).length) return post;
  if (typeof KarimuKit !== "undefined" && KarimuKit.isKarimuPost(post)) {
    return KarimuKit.withUploads(post, stored);
  }
  const slots = photoSlotsFor(post);
  const merged = Object.assign({}, post);
  if (post.artwork && slots.length) {
    const art = Object.assign({}, post.artwork);
    slots.forEach((s) => { if (stored[s.key]) art[s.key] = stored[s.key]; });
    merged.artwork = art;
    return merged;
  }
  const first = stored.photoFile || Object.values(stored)[0];
  if (!first) return post;
  merged.images = [{
    thumb: first,
    full: first,
    caption: "Uploaded by the team — confirm consent before publishing",
    needsConfirmation: true,
  }].concat(post.images || []);
  return merged;
}

// Keep an untouched snapshot of the seed posts so removals can be undone.
const SEED_POSTS = POSTS.slice();

// Merge locally-generated posts (this browser only, same as approval state)
// into the seed POSTS array so they render in the same pillars/grid.
// Any pillar name a generated post uses that isn't already in PILLAR_ORDER
// gets appended so it still shows up.
const generatedPosts = loadGenerated();
POSTS.push(...generatedPosts);
generatedPosts.forEach((p) => {
  if (p.pillar && !PILLAR_ORDER.includes(p.pillar)) PILLAR_ORDER.push(p.pillar);
});

// Drop anything the user removed earlier.
for (let i = POSTS.length - 1; i >= 0; i--) {
  if (deletedIds.includes(POSTS[i].id)) POSTS.splice(i, 1);
}


function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn("Could not read saved state, starting fresh.", e);
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save state — approvals won't persist in this browser.", e);
  }
}

let state = loadState();

function getEntry(id) {
  if (!state[id]) {
    state[id] = { status: "pending", posted: false, revisions: [] };
  }
  return state[id];
}

function setStatus(id, status) {
  getEntry(id).status = status;
  saveState(state);
  renderAll();
}

function togglePosted(id) {
  const entry = getEntry(id);
  entry.posted = !entry.posted;
  saveState(state);
  renderAll();
}

function addRevisionNote(id, note) {
  const entry = getEntry(id);
  entry.status = "review";
  entry.revisions.push({ note, date: new Date().toISOString() });
  saveState(state);
  renderAll();
  openModal(id); // keep modal open, refreshed
}

// ---- languages ----
// Karimu carousels can carry a Portuguese and an English version of the same
// slides: `language` is the version the post was drafted in, `versions` holds
// the other one(s) as { "en-US": { title, copy, cta, hashtags, altText, slides } }.
// Photos, layouts and approval state are shared by every version.
// Kraft and seed posts are English only.
const LANGS = { "pt-BR": { short: "PT", name: "Português" }, "en-US": { short: "EN", name: "English" } };

function langOf(post) {
  if (post.language && LANGS[post.language]) return post.language;
  return post.style === "karimu" ? "pt-BR" : "en-US";
}

// English always comes first (tabs, badges, zip folders), whatever language
// the post was drafted in.
function languagesOf(post) {
  const all = [langOf(post)].concat(Object.keys(post.versions || {}).filter((l) => LANGS[l] && l !== langOf(post)));
  return all.sort((a, b) => (a === "en-US" ? -1 : b === "en-US" ? 1 : 0));
}

function inLanguage(post, lang) {
  if (!lang || lang === langOf(post) || !(post.versions && post.versions[lang])) return post;
  const v = post.versions[lang];
  return Object.assign({}, post, {
    title: v.title || post.title,
    copy: v.copy || post.copy,
    cta: v.cta || post.cta,
    hashtags: v.hashtags || post.hashtags,
    altText: v.altText || post.altText,
    slides: v.slides || post.slides,
    language: lang,
  });
}

// ---- platforms ----
// Every Karimu post is created for Instagram, Facebook, LinkedIn and YouTube,
// each in its own format (rules in lib/platforms.js). The post's own fields
// are its base platform (channels[0], normally Instagram); the others live in
// `post.platforms[<name>]` with their own format, copy, slides (optional:
// without them the base slides are reused) and language `versions`.
const PLATFORMS = ["Instagram", "Facebook", "LinkedIn", "YouTube"];

function basePlatform(post) {
  return (post && post.channels && post.channels[0]) || "Instagram";
}

function platformsOf(post) {
  const base = basePlatform(post);
  const all = [base].concat(Object.keys((post && post.platforms) || {}).filter((p) => p !== base));
  return all.sort((a, b) => (PLATFORMS.indexOf(a) + 99 * (PLATFORMS.indexOf(a) < 0)) - (PLATFORMS.indexOf(b) + 99 * (PLATFORMS.indexOf(b) < 0)));
}

// The post as it is on one platform. Language versions come from the
// platform version; slides it doesn't have come from the base post.
function inPlatform(post, platform) {
  if (!post || !platform || platform === basePlatform(post) || !(post.platforms && post.platforms[platform])) return post;
  const v = post.platforms[platform];
  const out = Object.assign({}, post, v, { platform });
  delete out.platforms;
  const versions = {};
  Object.keys(v.versions || {}).forEach((l) => {
    const baseV = (post.versions || {})[l] || {};
    versions[l] = Object.assign({}, v.versions[l]);
    if (!versions[l].slides && !v.slides) versions[l].slides = baseV.slides;
  });
  out.versions = versions;
  if (!v.slides) out.slides = post.slides;
  // The Instagram visual direction doesn't describe the other formats.
  if (!v.visual) {
    out.visual = (v.format || platform) + (v.slides
      ? ": new slide with the Instagram photo and figures."
      : ": reuses the Instagram " + (post.videos ? "video" : "slides") + " as they are.");
  }
  return out;
}

function platformOf(post) {
  return (post && post.platform) || basePlatform(post);
}

// What a video is called on the platform it is shown for.
function videoLabel(post, vid) {
  const p = platformOf(post);
  if (p === "Facebook") return "Facebook Reel";
  if (p === "LinkedIn") return "LinkedIn video";
  if (p === "YouTube") return "YouTube Short";
  if (p === "Instagram") return "Instagram Reel";
  return vid && vid.platform === "short" ? "YouTube Short" : "Instagram Reel";
}

// The platform a card shows: the channel filter's, when the post has it.
function displayPlatform(post) {
  if (filters.channel !== "all" && platformsOf(post).includes(filters.channel)) return filters.channel;
  return basePlatform(post);
}

// Reels / Shorts: a post can carry `videos: { "en-US": {...}, "pt-BR": {...} }`
// with a small preview MP4 committed to the repo (videos/previews/), a cover
// JPG, and the Drive id of the full-quality file. The preview follows the
// language the post is shown in.
function videoOf(post) {
  if (!post || !post.videos) return null;
  return post.videos[post.language || langOf(post)] || post.videos["en-US"] || null;
}

function driveLink(id, download) {
  return download
    ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`
    : `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}

// The version a card shows: the language filter's, when the post has it.
function displayLanguage(post) {
  if (filters.language !== "all" && languagesOf(post).includes(filters.language)) return filters.language;
  return languagesOf(post)[0]; // English when the post has it
}

function otherLanguage(lang) {
  return lang === "en-US" ? "pt-BR" : "en-US";
}

// ---- filters ----
let filters = { channel: "all", status: "all", search: "", language: "all" };

function matchesFilters(post) {
  const entry = getEntry(post.id);
  if (filters.channel !== "all" && !post.channels.includes(filters.channel)) return false;
  if (filters.status !== "all" && entry.status !== filters.status) return false;
  if (filters.language !== "all" && !languagesOf(post).includes(filters.language)) return false;
  if (filters.search) {
    const hay = (post.title + " " + post.copy + " " + post.program).toLowerCase();
    if (!hay.includes(filters.search.toLowerCase())) return false;
  }
  return true;
}

// ---- rendering ----
function renderOverview() {
  const total = POSTS.length;
  let pending = 0, review = 0, approved = 0, posted = 0;
  POSTS.forEach((p) => {
    const e = getEntry(p.id);
    if (e.status === "pending") pending++;
    if (e.status === "review") review++;
    if (e.status === "approved") approved++;
    if (e.posted) posted++;
  });
  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-pending").textContent = pending;
  document.getElementById("stat-review").textContent = review;
  document.getElementById("stat-approved").textContent = approved;
  document.getElementById("stat-posted").textContent = posted;
}

function statusBadge(status) {
  const labels = { pending: "Pending", review: "In Review", approved: "Approved" };
  return `<span class="badge status-${status}">${labels[status] || status}</span>`;
}

function cardHTML(post) {
  post = inPlatform(post, displayPlatform(post));
  const langs = languagesOf(post);
  post = withAssets(inLanguage(post, displayLanguage(post)));
  const entry = getEntry(post.id);
  const channelBadges = post.channels.map((c) => `<span class="badge channel${c === platformOf(post) && post.channels.length > 1 ? " active" : ""}">${c}</span>`).join("");
  const flaggedBadge = post.flagged ? `<span class="badge flag">Needs sign-off</span>` : "";
  const generatedBadge = post.generated ? `<span class="badge ai-drafted">AI-drafted</span>` : "";
  const langBadge = post.style === "karimu"
    ? `<span class="badge lang">${langs.map((l) => LANGS[l].short).join(" · ")}</span>`
    : "";
  const postedBadge = entry.posted ? `<span class="badge status-posted">Posted</span>` : "";
  const hasImages = post.images && post.images.length > 0;
  // The kraft artwork is what actually gets published, so it belongs on the
  // card where the approve/revise decision is made — not only behind "View".
  const art = artworkFor(post);
  const artHTML = art ? art.html : null;
  const artSize = art ? art.size : null;
  const slideCount = art && art.slides > 1 ? `<span class="badge slide-count">${art.slides} slides</span>` : "";
  const vid = videoOf(post);
  const thumb = vid ? `
    <div class="card-thumb card-thumb-video">
      <img src="${vid.cover}" alt="${escapeHTML(post.title)}" loading="lazy" />
      <span class="play-badge">▶</span>
      <span class="badge slide-count">${videoLabel(post, vid)}${vid.duration ? ` · ${Math.round(vid.duration)}s` : ""}</span>
    </div>` : artHTML ? `
    <div class="card-thumb card-thumb-art" style="aspect-ratio:${artSize.w}/${artSize.h}">
      <div class="thumb-scaler">${artHTML}</div>${slideCount}
    </div>` : hasImages ? `
    <div class="card-thumb">
      <img src="${post.images[0].thumb}" alt="${escapeHTML(post.images[0].caption || post.title)}" loading="lazy" />
      ${post.images[0].needsConfirmation ? `<span class="badge photo-flag">Photo needs confirmation</span>` : ""}
    </div>` : `
    <div class="card-thumb card-thumb-empty">
      <span>No photo sourced yet — see Assets</span>
    </div>`;
  return `
  <div class="card ${post.flagged ? "flagged" : ""}" data-id="${post.id}">
    ${thumb}
    <div class="badges">
      ${statusBadge(entry.status)}
      ${channelBadges}
      ${flaggedBadge}
      ${generatedBadge}
      ${langBadge}
      ${postedBadge}
    </div>
    <h3>${escapeHTML(post.title)}</h3>
    <div class="meta">${platformsOf(post).length > 1 ? platformOf(post) + " · " : ""}${post.format} · ${post.funnelStage} · ${escapeHTML(post.program)}</div>
    <div class="snippet">${escapeHTML(post.copy.slice(0, 220))}</div>
    <div class="actions">
      <button class="small" onclick="openModal('${post.id}')">View →</button>
      <button class="small primary" ${entry.status === "approved" ? "disabled" : ""} onclick="setStatus('${post.id}', 'approved')">✓ Approve</button>
      <button class="small warn" onclick="openModal('${post.id}', true)">↩ Revise</button>
      <button class="small ghost" onclick="togglePosted('${post.id}')">${entry.posted ? "Posted ✓" : "📤 Mark Posted"}</button>
      <button class="small ghost danger" title="Remove this post" onclick="deletePost('${post.id}')">🗑</button>
    </div>
  </div>`;
}

// The first frame of a post's artwork, for the card thumbnail. Karimu-style
// carousels show their cover; kraft posts show their single card.
function artworkFor(post) {
  if (typeof KarimuKit !== "undefined" && KarimuKit.isKarimuPost(post)) {
    const slides = KarimuKit.renderPost(post);
    const sz = KarimuKit.postSize(post);
    return { html: slides[0], size: { w: sz.w, h: sz.h }, slides: slides.length };
  }
  const html = (typeof KraftRender !== "undefined" && KraftRender.render(post)) || null;
  return html ? { html, size: KraftRender.sizeFor(post.format), slides: 1 } : null;
}

function renderPillars() {
  const container = document.getElementById("pillars");
  container.innerHTML = "";
  let anyVisible = false;

  PILLAR_ORDER.forEach((pillar) => {
    const posts = POSTS.filter((p) => p.pillar === pillar && matchesFilters(p));
    if (posts.length === 0) return;
    anyVisible = true;
    const section = document.createElement("section");
    section.className = "pillar-section";
    section.innerHTML = `
      <div class="pillar-header">
        <h2>${pillar}</h2>
        <span class="count">${posts.length} post${posts.length === 1 ? "" : "s"}</span>
      </div>
      <div class="grid">${posts.map(cardHTML).join("")}</div>
    `;
    container.appendChild(section);
  });

  if (!anyVisible) {
    container.innerHTML = `<div class="empty-state">No posts match these filters.</div>`;
  }
}

// The kraft artwork is authored at a fixed 1080px width while the grid column
// is fluid, so each thumbnail gets its own zoom. Using zoom (not transform)
// keeps the scaled card in flow, so it fills the reserved box exactly.
function sizeArtThumbs() {
  document.querySelectorAll(".card-thumb-art").forEach((box) => {
    const scaler = box.querySelector(".thumb-scaler");
    if (!scaler) return;
    const w = box.clientWidth;
    // Karimu artwork can be 1080 or 1200 wide (LinkedIn); kraft is 1080.
    const root = scaler.firstElementChild;
    const native = (root && parseInt(root.style.width, 10)) || 1080;
    if (w) scaler.style.zoom = String(w / native);
  });
}

function renderAll() {
  renderOverview();
  renderPillars();
  sizeArtThumbs();
}

window.addEventListener("resize", sizeArtThumbs);

// ---- modal ----
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// The language tab each open post shows, remembered while the page is open.
const MODAL_LANG = {};
// The platform tab each open post shows.
const MODAL_PLATFORM = {};

function modalPlatform(raw) {
  const p = MODAL_PLATFORM[raw.id];
  return p && platformsOf(raw).includes(p) ? p : displayPlatform(raw);
}

// The post on the platform the modal shows (any language).
function viewOf(raw) {
  return raw ? inPlatform(raw, modalPlatform(raw)) : null;
}

function setModalPlatform(id, platform) {
  MODAL_PLATFORM[id] = platform;
  openModal(id);
}

function modalLanguage(post) {
  const l = MODAL_LANG[post.id];
  return l && languagesOf(post).includes(l) ? l : displayLanguage(post);
}

function openModal(id, focusRevision, lang) {
  const rawPost = POSTS.find((p) => p.id === id);
  if (lang) MODAL_LANG[id] = lang;
  const view = viewOf(rawPost);
  const basePost = view ? inLanguage(view, modalLanguage(view)) : null;
  if (!basePost) return;
  const post = withAssets(basePost);
  const entry = getEntry(id);

  const shotsTable = post.shots ? `
    <section>
      <h4>Shot-by-shot</h4>
      <table class="shots">
        <tr><th>Time</th><th>On-screen</th><th>Voiceover / dialogue</th></tr>
        ${post.shots.map((s) => `<tr><td>${escapeHTML(s.time)}</td><td>${escapeHTML(s.onscreen)}</td><td>${escapeHTML(s.voiceover)}</td></tr>`).join("")}
      </table>
      ${post.videoTitle ? `<div class="field" style="margin-top:8px;"><b>Video title:</b> ${escapeHTML(post.videoTitle)}</div>` : ""}
    </section>` : "";

  const gallery = (post.images && post.images.length) ? `
    <section>
      <h4>Sourced photos <span style="text-transform:none; letter-spacing:0; font-weight:400;">(from the Karimu Pictures shared drive — pick final shot &amp; confirm consent before publishing)</span></h4>
      <div class="gallery">
        ${post.images.map((img, i) => `
          <figure class="gallery-item">
            <img src="${img.full}" alt="${escapeHTML(img.caption || post.title)}" loading="lazy" onclick="openLightbox('${post.id}', ${i})" />
            <figcaption>${escapeHTML(img.caption || "")}${img.needsConfirmation ? ` <span class="badge photo-flag" style="margin-left:4px;">Needs confirmation</span>` : ""}</figcaption>
          </figure>
        `).join("")}
      </div>
    </section>` : "";

  const revisionLog = entry.revisions.length ? `
    <div class="revision-log">
      ${entry.revisions.map((r) => `<div class="entry"><b>${new Date(r.date).toLocaleString()}:</b> ${escapeHTML(r.note)}</div>`).join("")}
    </div>` : "";

  const isKarimu = typeof KarimuKit !== "undefined" && KarimuKit.isKarimuPost(post);
  const artworkHTML = isKarimu ? null : ((typeof KraftRender !== "undefined" && KraftRender.render(post)) || null);
  const artSize = artworkHTML && typeof KraftRender !== "undefined" ? KraftRender.sizeFor(post.format) : null;
  const tallClass = artSize && artSize.h >= 1900 ? " tall" : "";
  const vid = videoOf(post);
  const videoSection = vid ? `
    <section>
      <h4>Video <span style="text-transform:none; letter-spacing:0; font-weight:400;">(preview in reduced quality — the full 1080×1920 file is on the Drive)</span></h4>
      <div class="video-stage">
        <video controls playsinline preload="metadata" poster="${vid.cover}" src="${vid.preview}"></video>
      </div>
      <div class="actions" style="margin-top:10px;">
        ${vid.driveId ? `<a class="button small" href="${driveLink(vid.driveId, true)}" target="_blank" rel="noopener">⬇ Download full video (Drive)</a>
        <a class="button small ghost" href="${driveLink(vid.driveId, false)}" target="_blank" rel="noopener">Open in Drive</a>` : `<span class="artwork-note">Full file not uploaded yet.</span>`}
        <span class="artwork-note">${videoLabel(post, vid)} · 1080×1920${vid.duration ? ` · ${Math.round(vid.duration)}s` : ""}</span>
      </div>
      ${vid.note ? `<div class="artwork-note" style="margin-top:6px;">${escapeHTML(vid.note)}</div>` : ""}
    </section>` : "";
  // A video post that also has a Karimu cover slide shows both: the video and
  // the cover artwork (used as the Reel / Short thumbnail).
  const artworkSection = videoSection + (isKarimu ? karimuArtworkSection(post) : (!vid && artworkHTML) ? `
    <section>
      <h4>Artwork <span style="text-transform:none; letter-spacing:0; font-weight:400;">(kraft template — photo slots are shot briefs until a real photo is dropped in)</span></h4>
      <div class="artwork-stage">
        <div class="artwork-scaler${tallClass}" id="artwork-scaler">${artworkHTML}</div>
      </div>
      <div class="actions" style="margin-top:10px;">
        <button class="small" onclick="downloadArtwork('${post.id}')">⬇ Download PNG</button>
        <span class="artwork-note" id="artwork-note"></span>
      </div>
    </section>` : "");

  // Photo slots the team can fill themselves. Uploads are per-browser, like
  // approvals, and always land flagged for consent review.
  const slots = photoSlotsFor(post);
  const storedForPost = ASSETS[post.id] || {};
  let uploadBody;
  if (slots.length) {
    uploadBody = slots.map((sl) => {
      const has = !!storedForPost[sl.key];
      return `
        <div class="upload-row">
          <span class="upload-label">${sl.label}</span>
          <label class="small upload-btn">${has ? "Replace" : "Upload"}
            <input type="file" accept="image/*" onchange="uploadSlot('${post.id}', '${sl.key}', this)" />
          </label>
          ${has ? `<button class="small ghost danger" onclick="removeSlotPhoto('${post.id}', '${sl.key}')">Remove</button>` : ""}
          <span class="upload-state">${has ? "photo attached" : "shot brief only"}</span>
        </div>`;
    }).join("");
  } else if (!post.artwork) {
    const has = !!storedForPost.photoFile;
    uploadBody = `
      <div class="upload-row">
        <span class="upload-label">Photo</span>
        <label class="small upload-btn">${has ? "Replace" : "Upload"}
          <input type="file" accept="image/*" onchange="uploadSlot('${post.id}', 'photoFile', this)" />
        </label>
        ${has ? `<button class="small ghost danger" onclick="removeSlotPhoto('${post.id}', 'photoFile')">Remove</button>` : ""}
        <span class="upload-state">${has ? "photo attached" : "no photo yet"}</span>
      </div>`;
  } else {
    uploadBody = `<div class="upload-row"><span class="upload-state">The ${escapeHTML(post.format)} template is type-only — it has no photo slot to fill.</span></div>`;
  }

  const uploadSection = `
    <section>
      <h4>Photos <span style="text-transform:none; letter-spacing:0; font-weight:400;">(stored in this browser only — confirm consent and the dignity / child-safety rules before anything is published)</span></h4>
      ${uploadBody}
      <div class="artwork-note" id="upload-note"></div>
    </section>`;

  document.getElementById("modal-root").innerHTML = `
  <div class="overlay" id="overlay">
    <div class="modal">
      <div class="modal-head">
        <div>
          <div class="badges" style="margin-bottom:8px;">
            ${statusBadge(entry.status)}
            ${post.channels.map((c) => `<span class="badge channel">${c}</span>`).join("")}
            ${post.flagged ? `<span class="badge flag">Needs sign-off</span>` : ""}
          </div>
          <h2>${escapeHTML(post.title)}</h2>
          ${platformTabs(rawPost)}
          ${languageTabs(view)}
          <div class="meta">${post.pillar} · ${post.format} · Funnel: ${post.funnelStage} · Persona: ${escapeHTML(post.persona)}</div>
        </div>
        <button class="close-btn" onclick="closeModal()">✕</button>
      </div>

      <section>
        <h4>Copy</h4>
        <div class="copy-block" id="copy-block">${escapeHTML(post.copy)}</div>
        <div class="actions" style="margin-top:8px;">
          <button class="small" onclick="copyCaption('${post.id}')">📋 Copy caption + hashtags</button>
          <span class="artwork-note" id="copy-note"></span>
        </div>
      </section>

      ${shotsTable}

      ${artworkSection}
      ${vid && !isKarimu ? "" : uploadSection}

      ${gallery}

      <section>
        <h4>Delivery details</h4>
        ${post.formatReason ? `<div class="field"><b>Why this format:</b> ${escapeHTML(post.formatReason)}</div>` : ""}
        ${platformsOf(rawPost).length > 1 ? `<div class="field"><b>Platform:</b> ${escapeHTML(platformOf(post))} · ${escapeHTML(post.format)}${post.size ? ` · ${KarimuKit && KarimuKit.SIZES && KarimuKit.SIZES[post.size] ? KarimuKit.SIZES[post.size].w + "×" + KarimuKit.SIZES[post.size].h : escapeHTML(post.size)}` : ""}</div>` : ""}
        <div class="field"><b>CTA:</b> ${escapeHTML(post.cta)}</div>
        <div class="field"><b>Link:</b> ${escapeHTML(post.link)}</div>
        <div class="field"><b>Hashtags:</b> ${post.hashtags.length ? escapeHTML(post.hashtags.join(" ")) : "n/a"}</div>
        <div class="field"><b>Visual direction:</b> ${escapeHTML(post.visual)}</div>
        <div class="field"><b>Assets:</b> ${escapeHTML(post.assets)}</div>
        <div class="field"><b>Alt text:</b> ${escapeHTML(post.altText)}</div>
        <div class="field"><b>Notes / verify:</b> ${escapeHTML(post.notes)}</div>
      </section>

      <section>
        <h4>Review</h4>
        <div class="actions">
          <button class="primary" ${entry.status === "approved" ? "disabled" : ""} onclick="setStatus('${post.id}', 'approved')">✓ Approve</button>
          <button class="ghost" onclick="setStatus('${post.id}', 'pending')">Reset to Pending</button>
          <button class="ghost" onclick="togglePosted('${post.id}')">${entry.posted ? "Posted ✓ (undo)" : "📤 Mark Posted"}</button>
          <button class="ghost danger" onclick="deletePost('${post.id}')">🗑 Remove post</button>
        </div>
        <div class="revision-box">
          <textarea id="revision-note" placeholder="What needs to change before this can be approved?">${focusRevision ? "" : ""}</textarea>
          <div class="actions" style="margin-top:6px;">
            <button class="warn" onclick="submitRevision('${post.id}')">↩ Request Revision</button>
          </div>
        </div>
        ${revisionLog}
      </section>
    </div>
  </div>`;
  document.getElementById("overlay").addEventListener("click", (e) => {
    if (e.target.id === "overlay") closeModal();
  });
  if (focusRevision) {
    setTimeout(() => document.getElementById("revision-note")?.focus(), 50);
  }
}

// Export the rendered kraft frame as a PNG at full size (1080px wide).
// Uses html2canvas, loaded on demand from a CDN.
function loadHtml2Canvas() {
  if (window.html2canvas) return Promise.resolve(window.html2canvas);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    s.onload = () => resolve(window.html2canvas);
    s.onerror = () => reject(new Error("Could not load the image exporter."));
    document.head.appendChild(s);
  });
}

// ---- photo uploads ----
async function uploadSlot(postId, slotKey, input) {
  const note = document.getElementById("upload-note");
  const file = input.files && input.files[0];
  input.value = ""; // so picking the same file again still fires onchange
  if (!file) return;
  if (note) { note.textContent = "Processing photo…"; note.classList.remove("error"); }
  try {
    const dataUrl = await fileToResizedDataURL(file);
    storeAsset(postId, slotKey, dataUrl);
    renderAll();
    openModal(postId);
  } catch (e) {
    if (note) { note.textContent = e.message; note.classList.add("error"); }
  }
}

function removeSlotPhoto(postId, slotKey) {
  try {
    clearAsset(postId, slotKey);
    renderAll();
    openModal(postId);
  } catch (e) {
    const note = document.getElementById("upload-note");
    if (note) { note.textContent = e.message; note.classList.add("error"); }
  }
}

async function downloadArtwork(id) {
  const post = POSTS.find((p) => p.id === id);
  const note = document.getElementById("artwork-note");
  const scaler = document.getElementById("artwork-scaler");
  if (!post || !scaler) return;
  const frame = scaler.querySelector(".kraft-root");
  if (!frame) return;

  if (note) note.textContent = "Rendering…";
  try {
    const html2canvas = await loadHtml2Canvas();
    // The preview is zoomed down; capture at true 1080px by neutralizing zoom.
    const prevZoom = scaler.style.zoom;
    scaler.style.zoom = "1";
    const canvas = await html2canvas(frame, {
      backgroundColor: null,
      scale: 1,
      useCORS: true,
      logging: false,
      width: frame.offsetWidth,
      height: frame.offsetHeight,
    });
    scaler.style.zoom = prevZoom;

    const link = document.createElement("a");
    const safe = (post.title || "karimu-post").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    link.download = safe + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    if (note) note.textContent = "Saved.";
  } catch (e) {
    if (note) note.textContent = "Couldn't export: " + e.message;
  }
}

// ---- Karimu-style carousels ----
function karimuArtworkSection(post) {
  const slides = KarimuKit.renderPost(post);
  const sz = KarimuKit.postSize(post);
  // Previews are 260px wide, except tall Stories which would get too long.
  const boxW = sz.h > 1500 ? 200 : 260;
  const boxH = Math.round(sz.h * boxW / sz.w);
  const zoom = (boxW / sz.w).toFixed(5);
  const fmt = (KarimuKit.FORMATS[post.kformat] || KarimuKit.FORMATS.carousel).label.replace(/^Karimu /, "");
  const strip = slides.map((html, i) => `
    <figure class="kk-slide" style="width:${boxW}px">
      <div class="kk-slide-box" style="width:${boxW}px;height:${boxH}px"><div class="kk-slide-scaler" style="zoom:${zoom}">${html}</div></div>
      <figcaption>
        <span>${i + 1} / ${slides.length} · ${escapeHTML(post.slides[i].layout || "")}</span>
        <button class="small ghost" onclick="downloadSlide('${post.id}', ${i})">⬇ PNG</button>
      </figcaption>
    </figure>`).join("");
  return `
    <section>
      <h4>Artwork <span style="text-transform:none; letter-spacing:0; font-weight:400;">(Karimu style · ${escapeHTML(fmt)} · ${slides.length} ${sz.key === "story" ? "frame" : "slide"}${slides.length === 1 ? "" : "s"} · ${sz.w}×${sz.h} — dashed boxes are photos still to be sourced)</span></h4>
      <div class="kk-strip">${strip}</div>
      <div class="actions" style="margin-top:10px;">
        ${platformOf(post) === "LinkedIn" && slides.length > 1 ? `<button class="small primary" onclick="downloadPdf('${post.id}')">⬇ Download PDF (LinkedIn document)</button>` : ""}
        <button class="small primary" onclick="downloadAllSlides('${post.id}')">⬇ Download all slides (.zip${languagesOf(viewOf(POSTS.find((p) => p.id === post.id)) || post).length > 1 ? ", PT + EN" : ""})</button>
        <span class="artwork-note" id="artwork-note"></span>
      </div>
    </section>`;
}

// Platform tabs (Instagram · Facebook · LinkedIn · YouTube), plus a button
// that creates a missing platform version through /api/adapt-post.
function platformTabs(raw) {
  if (!raw || raw.style !== "karimu") return "";
  const current = modalPlatform(raw);
  const have = platformsOf(raw);
  const removable = (p) => raw.generated && p !== basePlatform(raw);
  const tabs = have.map((p) =>
    `<button class="lang-tab platform-tab${p === current ? " active" : ""}" onclick="setModalPlatform('${raw.id}', '${p}')">${p}${removable(p) ? `<span class="tab-x" title="Remove the ${p} version" onclick="event.stopPropagation(); removePlatformVersion('${raw.id}', '${p}')">×</span>` : ""}</button>`).join("");
  const missing = basePlatform(raw) === "Instagram" ? PLATFORMS.filter((p) => !have.includes(p)) : [];
  const add = missing.map((p) =>
    `<button class="lang-tab add" onclick="createPlatformVersion('${raw.id}', '${p}')">+ Create ${p} version</button>`).join("");
  return `<div class="lang-tabs platform-tabs">${tabs}${add}<span class="artwork-note" id="platform-note"></span></div>`;
}

// Ask the server for a post's version on another platform. Uploaded photos
// never leave the browser; the version reuses the post's photos.
async function requestPlatformVersion(post, platform) {
  const resp = await fetch("/api/adapt-post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post, platform }),
  });
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || "The adapter returned an error.");
  return data.variant;
}

function savePlatformVersion(post, platform, variant) {
  post.platforms = Object.assign({}, post.platforms, { [platform]: variant });
  if (!post.channels.includes(platform)) post.channels = post.channels.concat(platform);
  if (post.generated) {
    saveGenerated(loadGenerated().map((p) => (p.id === post.id ? post : p)));
  }
}

// The requester doesn't want this network for this post.
function removePlatformVersion(id, platform) {
  const post = POSTS.find((p) => p.id === id);
  if (!post || !post.platforms || !post.platforms[platform]) return;
  if (!confirm(`Remove the ${platform} version of this post?`)) return;
  const next = Object.assign({}, post.platforms);
  delete next[platform];
  post.platforms = next;
  post.channels = post.channels.filter((c) => c !== platform);
  if (post.generated) saveGenerated(loadGenerated().map((p) => (p.id === post.id ? post : p)));
  if (MODAL_PLATFORM[id] === platform) delete MODAL_PLATFORM[id];
  renderAll();
  openModal(id);
}

async function createPlatformVersion(id, platform) {
  const post = POSTS.find((p) => p.id === id);
  const note = document.getElementById("platform-note");
  if (!post) return;
  document.querySelectorAll(".platform-tabs .add").forEach((b) => { b.disabled = true; });
  if (note) { note.textContent = "Writing the " + platform + " version — up to a minute…"; note.classList.remove("error"); }
  try {
    savePlatformVersion(post, platform, await requestPlatformVersion(post, platform));
    MODAL_PLATFORM[id] = platform;
    renderAll();
    openModal(id);
  } catch (e) {
    if (note) { note.textContent = "Couldn't create it: " + e.message; note.classList.add("error"); }
    document.querySelectorAll(".platform-tabs .add").forEach((b) => { b.disabled = false; });
  }
}

// Language tabs for a Karimu carousel, plus a button that creates the
// missing version through /api/translate-post.
function languageTabs(raw) {
  if (!raw || raw.style !== "karimu") return "";
  const current = modalLanguage(raw);
  const langs = languagesOf(raw);
  const tabs = langs.map((l) =>
    `<button class="lang-tab${l === current ? " active" : ""}" onclick="openModal('${raw.id}', false, '${l}')">${LANGS[l].name}</button>`).join("");
  const missing = raw.platform ? [] : Object.keys(LANGS).filter((l) => !langs.includes(l));
  const add = missing.map((l) =>
    `<button class="lang-tab add" id="translate-btn" onclick="createTranslation('${raw.id}', '${l}')">+ Create ${LANGS[l].name} version</button>`).join("");
  return `<div class="lang-tabs">${tabs}${add}<span class="artwork-note" id="translate-note"></span></div>`;
}

// Ask the server for the other-language version of a generated carousel and
// store it on the post. The source post is sent without uploads: photos are
// shared between versions and never leave the browser.
async function requestTranslation(post, to) {
  const resp = await fetch("/api/translate-post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post, to }),
  });
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || "The translator returned an error.");
  return data.version;
}

function saveVersion(post, lang, version) {
  post.versions = Object.assign({}, post.versions, { [lang]: version });
  if (post.generated) {
    saveGenerated(loadGenerated().map((p) => (p.id === post.id ? post : p)));
  }
}

async function createTranslation(id, to) {
  const post = POSTS.find((p) => p.id === id);
  const note = document.getElementById("translate-note");
  const btn = document.getElementById("translate-btn");
  if (!post) return;
  if (btn) btn.disabled = true;
  if (note) { note.textContent = "Writing the " + LANGS[to].name + " version — up to a minute…"; note.classList.remove("error"); }
  try {
    saveVersion(post, to, await requestTranslation(post, to));
    renderAll();
    openModal(id, false, to);
  } catch (e) {
    if (note) { note.textContent = "Couldn't translate: " + e.message; note.classList.add("error"); }
    if (btn) btn.disabled = false;
  }
}

function slugify(text) {
  return (text || "karimu-post").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "karimu-post";
}

// Render one slide off-screen at true size and rasterise it. Rendering a
// fresh copy (instead of the zoomed preview) keeps html2canvas away from the
// preview's zoom and gives an exact 1080x1350 PNG.
async function captureKarimuSlide(post, index) {
  const html2canvas = await loadHtml2Canvas();
  const host = document.createElement("div");
  const sz = KarimuKit.postSize(post);
  host.style.cssText = "position:fixed;left:-20000px;top:0;width:" + sz.w + "px;height:" + sz.h + "px;z-index:-1";
  host.innerHTML = KarimuKit.renderPost(post)[index];
  document.body.appendChild(host);
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const frame = host.querySelector(".kk-root");
    // Wait for the slide's photos (background images) to be decoded.
    const urls = [];
    frame.querySelectorAll("[style*='url(']").forEach((el) => {
      const m = /url\(["']?([^"')]+)["']?\)/.exec(el.getAttribute("style"));
      if (m) urls.push(m[1]);
    });
    frame.querySelectorAll("img").forEach((img) => urls.push(img.src));
    await Promise.all(urls.map((u) => new Promise((res) => { const im = new Image(); im.onload = im.onerror = res; im.src = u; })));
    return await html2canvas(frame, { backgroundColor: "#ffffff", scale: 1, useCORS: true, logging: false, width: sz.w, height: sz.h });
  } finally {
    host.remove();
  }
}

// The post as the modal currently shows it: chosen language + uploads.
function postForModal(id) {
  const view = viewOf(POSTS.find((p) => p.id === id));
  return view ? withAssets(inLanguage(view, modalLanguage(view))) : null;
}

async function downloadSlide(id, index) {
  const post = postForModal(id);
  const note = document.getElementById("artwork-note");
  if (!post) return;
  if (note) note.textContent = "Rendering slide " + (index + 1) + "…";
  try {
    const canvas = await captureKarimuSlide(post, index);
    const link = document.createElement("a");
    link.download = slugify(post.title) + "-" + slugify(platformOf(post)) + "-" + LANGS[langOf(post)].short.toLowerCase() + "-" + String(index + 1).padStart(2, "0") + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    if (note) note.textContent = "Saved.";
  } catch (e) {
    if (note) note.textContent = "Couldn't export: " + e.message;
  }
}

function loadJSZip() {
  if (window.JSZip) return Promise.resolve(window.JSZip);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
    s.onload = () => resolve(window.JSZip);
    s.onerror = () => reject(new Error("Could not load the zip library."));
    document.head.appendChild(s);
  });
}

// Every slide as PNG plus the caption, ready for Instagram. A post with both
// languages gets one folder per language (pt/, en/) in the same zip.
async function downloadAllSlides(id) {
  const raw = viewOf(POSTS.find((p) => p.id === id));
  const note = document.getElementById("artwork-note");
  if (!raw) return;
  try {
    const JSZip = await loadJSZip();
    const zip = new JSZip();
    const langs = languagesOf(raw);
    const slug = slugify(withAssets(inLanguage(raw, langOf(raw))).title) + "-" + slugify(platformOf(raw));
    let count = 0;
    for (const lang of langs) {
      const post = withAssets(inLanguage(raw, lang));
      const short = LANGS[lang].short.toLowerCase();
      const folder = langs.length > 1 ? zip.folder(short) : zip;
      for (let i = 0; i < post.slides.length; i++) {
        if (note) note.textContent = "Rendering " + LANGS[lang].short + " slide " + (i + 1) + " of " + post.slides.length + "…";
        const canvas = await captureKarimuSlide(post, i);
        folder.file(slug + "-" + short + "-" + String(i + 1).padStart(2, "0") + ".png", canvas.toDataURL("image/png").split(",")[1], { base64: true });
        count++;
      }
      folder.file(slug + "-" + short + "-caption.txt", captionText(post));
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.download = slug + ".zip";
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    if (note) note.textContent = "Saved " + count + " slides + caption" + (langs.length > 1 ? "s in " + langs.map((l) => LANGS[l].short).join(" and ") : "") + ".";
  } catch (e) {
    if (note) note.textContent = "Couldn't export: " + e.message;
  }
}

function loadJsPDF() {
  if (window.jspdf) return Promise.resolve(window.jspdf.jsPDF);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.onload = () => resolve(window.jspdf.jsPDF);
    s.onerror = () => reject(new Error("Could not load the PDF library."));
    document.head.appendChild(s);
  });
}

// LinkedIn document carousel: the slides as one PDF, one page per slide, in
// the language the modal shows.
async function downloadPdf(id) {
  const post = postForModal(id);
  const note = document.getElementById("artwork-note");
  if (!post) return;
  try {
    const JsPDF = await loadJsPDF();
    const sz = KarimuKit.postSize(post);
    const pdf = new JsPDF({ orientation: sz.w > sz.h ? "landscape" : "portrait", unit: "px", format: [sz.w, sz.h], hotfixes: ["px_scaling"] });
    for (let i = 0; i < post.slides.length; i++) {
      if (note) note.textContent = "Rendering page " + (i + 1) + " of " + post.slides.length + "…";
      const canvas = await captureKarimuSlide(post, i);
      if (i) pdf.addPage([sz.w, sz.h], sz.w > sz.h ? "landscape" : "portrait");
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, sz.w, sz.h);
    }
    pdf.save(slugify(post.title) + "-linkedin-" + LANGS[langOf(post)].short.toLowerCase() + ".pdf");
    if (note) note.textContent = "Saved the PDF — upload it to LinkedIn as a document.";
  } catch (e) {
    if (note) note.textContent = "Couldn't export: " + e.message;
  }
}

function captionText(post) {
  const tags = (post.hashtags || []).join(" ");
  return (post.copy || "") + (tags ? "\n\n" + tags : "");
}

async function copyCaption(id) {
  const post = postForModal(id);
  const note = document.getElementById("copy-note");
  if (!post) return;
  try {
    await navigator.clipboard.writeText(captionText(post));
    if (note) note.textContent = "Copied.";
  } catch (e) {
    if (note) note.textContent = "Couldn't copy — select the text above instead.";
  }
}

function submitRevision(id) {
  const note = document.getElementById("revision-note").value.trim();
  if (!note) {
    alert("Add a short note on what needs to change first.");
    return;
  }
  addRevisionNote(id, note);
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

function openLightbox(id, index) {
  const post = POSTS.find((p) => p.id === id);
  if (!post || !post.images || !post.images[index]) return;
  const img = post.images[index];
  const existing = document.getElementById("lightbox-root");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.id = "lightbox-root";
  el.className = "lightbox-overlay";
  el.innerHTML = `
    <div class="lightbox-inner">
      <img src="${img.full}" alt="${escapeHTML(img.caption || post.title)}" />
      <div class="lightbox-caption">${escapeHTML(img.caption || "")}</div>
      <button class="close-btn lightbox-close" aria-label="Close">✕</button>
    </div>`;
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.classList.contains("lightbox-close")) el.remove();
  });
  document.body.appendChild(el);
}

// ---- filter bar wiring ----
function initFilters() {
  const channelSel = document.getElementById("filter-channel");
  const statusSel = document.getElementById("filter-status");
  const search = document.getElementById("filter-search");

  const channels = Array.from(new Set(POSTS.flatMap((p) => p.channels))).sort();
  channelSel.innerHTML = `<option value="all">All channels</option>` +
    channels.map((c) => `<option value="${c}">${c}</option>`).join("");

  channelSel.addEventListener("change", () => { filters.channel = channelSel.value; renderPillars(); });
  statusSel.addEventListener("change", () => { filters.status = statusSel.value; renderPillars(); });
  search.addEventListener("input", () => { filters.search = search.value; renderPillars(); });
  const langSel = document.getElementById("filter-language");
  if (langSel) langSel.addEventListener("change", () => { filters.language = langSel.value; renderPillars(); sizeArtThumbs(); });
}

// ---- request new posts ----
function closeRequestModal() {
  clearInterval(reqTimer);
  document.getElementById("request-modal-root").innerHTML = "";
}

// ---------- "Generating…" screen for + Request posts ----------
// Covers the request form while the drafts are written, with the steps, a
// running clock, and a result screen at the end — so it is always clear
// whether something is happening.
let reqTimer = null;
let reqSteps = [];
function reqProgressStart(steps) {
  reqSteps = steps.map((label) => ({ label, state: "todo" }));
  const box = document.getElementById("req-progress");
  if (!box) return;
  box.hidden = false;
  const ov = document.getElementById("request-overlay");
  if (ov) ov.scrollTop = 0;
  box.scrollIntoView({ block: "start" });
  const t0 = Date.now();
  clearInterval(reqTimer);
  const tick = () => {
    const el = document.getElementById("req-elapsed");
    if (!el) { clearInterval(reqTimer); return; }
    const s = Math.floor((Date.now() - t0) / 1000);
    el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  reqTimer = setInterval(tick, 1000);
  reqRenderProgress();
  tick();
}
function reqProgressStep(i, label) {
  reqSteps.forEach((st, k) => { if (k < i && st.state !== "warn") st.state = "done"; });
  if (reqSteps[i]) { reqSteps[i].state = "active"; if (label) reqSteps[i].label = label; }
  reqRenderProgress();
}
function reqRenderProgress() {
  const list = document.getElementById("req-steps");
  if (!list) return;
  list.innerHTML = reqSteps.map((st) => `<li class="${st.state}"><span class="ic">${st.state === "done" ? "✓" : st.state === "warn" ? "!" : st.state === "active" ? '<i class="spin"></i>' : "•"}</span>${escapeHTML(st.label)}</li>`).join("");
}
function reqProgressHide() {
  clearInterval(reqTimer);
  const box = document.getElementById("req-progress");
  if (box) box.hidden = true;
}
function reqProgressDone(posts, failures, adaptFailures) {
  clearInterval(reqTimer);
  reqSteps.forEach((st) => { if (st.state !== "warn") st.state = "done"; });
  const box = document.getElementById("req-progress");
  if (!box) return;
  const ids = posts.map((p) => p.id);
  box.querySelector(".req-progress-card").innerHTML = `
    <div class="req-done-mark">✓</div>
    <h3>${posts.length} draft${posts.length > 1 ? "s" : ""} added as Pending</h3>
    <ul class="req-done-list">${posts.map((p) => `<li>${escapeHTML(p.title || p.id)}<span class="muted"> · ${escapeHTML(p.pillar || "")}</span></li>`).join("")}</ul>
    ${failures.length ? `<div class="req-error">The Português version could not be written for: ${escapeHTML(failures.join(", "))}. Open the post and use “+ Create Português version” to try again.</div>` : ""}
    ${adaptFailures && adaptFailures.length ? `<div class="req-error">These platform versions could not be written: ${escapeHTML(adaptFailures.join(", "))}. Open the post and use “+ Create … version” to try again.</div>` : ""}
    <div class="actions" style="justify-content:center;margin-top:14px;">
      <button class="primary" onclick='reqShowNew(${JSON.stringify(ids)})'>View the drafts</button>
      <button class="ghost" onclick="closeRequestModal(); openRequestModal();">Request more</button>
    </div>`;
}
// Close the modal and scroll to the new drafts, highlighted for a moment.
function reqShowNew(ids) {
  closeRequestModal();
  if (filters.status !== "all" || filters.search) {
    filters.status = "all"; filters.search = "";
    const st = document.getElementById("filter-status"), se = document.getElementById("filter-search");
    if (st) st.value = "all";
    if (se) se.value = "";
    renderAll();
  }
  const cards = ids.map((id) => document.querySelector(`.card[data-id="${id}"]`)).filter(Boolean);
  if (cards[0]) cards[0].scrollIntoView({ behavior: "smooth", block: "center" });
  cards.forEach((c) => { c.classList.add("just-added"); setTimeout(() => c.classList.remove("just-added"), 6000); });
}

function openRequestModal() {
  const channelOptions = ["Instagram", "Facebook", "LinkedIn", "YouTube", "WhatsApp"];
  const pillarOptions = Array.from(new Set(POSTS.map((p) => p.pillar)));

  document.getElementById("request-modal-root").innerHTML = `
  <div class="overlay" id="request-overlay">
    <div class="modal request-modal">
      <div class="modal-head">
        <div>
          <h2>Request new posts</h2>
          <div class="meta">Drafts are generated by the Karimu Comms Agent, grounded in the project's knowledge base. Nothing is posted — every draft lands here as "Pending" for review.</div>
        </div>
        <button class="close-btn" onclick="closeRequestModal()">✕</button>
      </div>

      <section>
        <div class="field-row">
          <label>Number of posts
            <input type="number" id="req-qty" min="1" max="10" value="3" />
          </label>
        </div>

        <div class="field-row">
          <label>Channel(s)</label>
          <label class="checkbox-pill req-all-networks"><input type="checkbox" id="req-all" checked onchange="onRequestAllNetworks()"/> Create on every network — ${PLATFORMS.join(", ")}</label>
          <div class="checkbox-group" id="req-channels" style="display:none;margin-top:6px;">
            ${channelOptions.map((c) => `
              <label class="checkbox-pill"><input type="checkbox" value="${c}" ${PLATFORMS.includes(c) ? "checked" : ""}/> ${c}</label>
            `).join("")}
          </div>
          <div class="muted" id="req-all-hint" style="font-size:12px;margin-top:4px;">Default: every post is drafted for Instagram, then gets its own Facebook, LinkedIn and YouTube version, each in its format. Untick to choose the networks.</div>
        </div>

        <div class="field-row">
          <label>Visual style
            <select id="req-style" onchange="onRequestStyleChange()">
              <option value="karimu">Karimu pinned-post carousel (Posts fixados)</option>
              <option value="kraft">Kraft / scrapbook (current feed)</option>
            </select>
          </label>
          <div class="req-hint" id="req-style-hint">Clean blue/white slides with eyebrow, headline, stats and logo footer, rendered as 1080×1350 PNGs plus a caption.</div>
        </div>

        <div class="field-row" id="req-karimu-opts">
          <label>Language
            <select id="req-language">
              <option value="both">English + Português (both)</option>
              <option value="en-US">English only</option>
              <option value="pt-BR">Português only</option>
            </select>
          </label>
          <label>Format
            <select id="req-kformat" onchange="onRequestStyleChange()">
              <option value="carousel">Carousel (4:5, 3–8 slides)</option>
              <option value="single">Single image (feed 4:5)</option>
              <option value="square">Square (1:1)</option>
              <option value="story">Story (9:16, 1–5 frames)</option>
              <option value="reel-cover">Reel cover (9:16)</option>
              <option value="landscape">LinkedIn / Facebook (1200×628)</option>
            </select>
          </label>
          <label id="req-slides-label">Slides per carousel
            <select id="req-slides">
              <option value="">Let the agent choose (5–7)</option>
              <option value="1">1 (single post)</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
            </select>
          </label>
        </div>

        <div class="field-row">
          <label>Content pillar
            <select id="req-pillar">
              <option value="">Let the agent choose</option>
              ${pillarOptions.map((p) => `<option value="${escapeHTML(p)}">${escapeHTML(p)}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="field-row" id="req-format-row" style="display:none;">
          <label>Post format
            <select id="req-format">
              <option value="">Let the agent choose (uses the decision table)</option>
              <option value="Before / After">Before / After</option>
              <option value="Data card">Data card</option>
              <option value="Announcement card">Announcement card</option>
              <option value="Quote card">Quote card</option>
              <option value="Single-stat card">Single-stat card (1:1)</option>
              <option value="Hook + payoff carousel">Hook + payoff carousel (2–3 slides)</option>
              <option value="Full carousel">Full carousel (5–6 slides)</option>
              <option value="News / milestone card">News / milestone card</option>
              <option value="CTA card">CTA card</option>
              <option value="Reel">Reel / Short (9:16)</option>
              <option value="Story">Story (9:16)</option>
            </select>
          </label>
        </div>

        <div class="field-row">
          <label>Funnel stage
            <select id="req-funnel">
              <option value="">Mixed</option>
              <option value="Attract">Attract</option>
              <option value="Trust">Trust</option>
              <option value="Act">Act</option>
            </select>
          </label>
        </div>

        <div class="field-row">
          <label>Target publish window
            <input type="text" id="req-daterange" placeholder="e.g. week of Sept 22" />
          </label>
        </div>

        <div class="field-row">
          <label>Topic, story, or campaign
            <input type="text" id="req-topic" placeholder="e.g. Dabil survey findings, Arri water expansion" />
          </label>
        </div>

        <div class="field-row">
          <label>Assets already available (optional)
            <input type="text" id="req-assets" placeholder="file names or descriptions, if any" />
          </label>
        </div>

        <div class="field-row">
          <label>Upload photos for these posts (optional)
            <input type="file" id="req-photos" accept="image/*" multiple />
          </label>
          <div class="req-hint">Dropped into the drafts' photo slots in order, one per slot. Resized and kept in this browser only. JPEG or PNG — iPhone HEIC files need converting first.</div>
        </div>

        <div class="field-row">
          <label>Anything else the team should know
            <textarea id="req-notes" rows="2"></textarea>
          </label>
        </div>

        <div id="req-error" class="req-error" style="display:none;"></div>
        <div id="req-status" class="req-status" style="display:none;"></div>

        <div class="actions" style="margin-top:12px;">
          <button class="primary" id="req-submit" onclick="submitRequest()">Generate drafts</button>
          <button class="ghost" onclick="closeRequestModal()">Cancel</button>
        </div>
      </section>

      <div id="req-progress" class="req-progress" hidden>
        <div class="req-progress-card">
          <div class="req-spinner"></div>
          <h3>Generating your drafts…</h3>
          <div class="req-elapsed-row">Elapsed <b id="req-elapsed">0:00</b> · usually 30–90 seconds. Keep this window open.</div>
          <ol id="req-steps" class="req-steps"></ol>
        </div>
      </div>
    </div>
  </div>`;

  document.getElementById("request-overlay").addEventListener("click", (e) => {
    if (e.target.id === "request-overlay") closeRequestModal();
  });
  onRequestStyleChange();
}

// The pinned-post style is always a carousel, so the kraft format picker only
// makes sense for the kraft style, and language / slide count only for Karimu.
// "Create on every network" is the default; unticking it shows the choice.
function onRequestAllNetworks() {
  const all = document.getElementById("req-all").checked;
  document.getElementById("req-channels").style.display = all ? "none" : "";
  document.getElementById("req-all-hint").textContent = all
    ? "Default: every post is drafted for Instagram, then gets its own Facebook, LinkedIn and YouTube version, each in its format. Untick to choose the networks."
    : "Choose the networks for these posts. Karimu style drafts Instagram first; each other network gets its own version.";
}

function onRequestStyleChange() {
  const style = document.getElementById("req-style").value;
  document.getElementById("req-format-row").style.display = style === "kraft" ? "" : "none";
  document.getElementById("req-karimu-opts").style.display = style === "karimu" ? "" : "none";
  // Longer formats get fewer drafts per request so the API finishes inside
  // Vercel's 60-second limit: carousels 2, stories 3, single images 4.
  const kformat = document.getElementById("req-kformat").value;
  const cap = style !== "karimu" ? 10 : kformat === "carousel" ? 2 : kformat === "story" ? 3 : 4;
  const qty = document.getElementById("req-qty");
  qty.max = String(cap);
  if (Number(qty.value) > cap) qty.value = "1";
  // Slide count applies to carousels and stories only.
  const slidesSel = document.getElementById("req-slides");
  const multi = kformat === "carousel" || kformat === "story";
  document.getElementById("req-slides-label").style.display = style === "karimu" && multi ? "" : "none";
  if (style === "karimu") {
    const opts = kformat === "story"
      ? [["", "Let the agent choose (1–3)"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]]
      : [["", "Let the agent choose (5–7)"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]];
    if (slidesSel.dataset.kind !== kformat) {
      slidesSel.innerHTML = opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
      slidesSel.dataset.kind = kformat;
    }
  }
  document.getElementById("req-style-hint").textContent = style === "karimu"
    ? "Clean Karimu style (blue, navy, yellow, Figtree) in the chosen format, exported as PNGs plus a caption."
    : "Torn kraft paper, brush banners and script notes — the format picker below chooses the card type.";
}

async function submitRequest() {
  const errBox = document.getElementById("req-error");
  const statusBox = document.getElementById("req-status");
  const submitBtn = document.getElementById("req-submit");
  errBox.style.display = "none";
  statusBox.style.display = "none";

  const qty = document.getElementById("req-qty").value;
  // Every network unless the requester unticked "Create on every network".
  const allNetworks = !document.getElementById("req-all") || document.getElementById("req-all").checked;
  const channels = allNetworks ? PLATFORMS.slice()
    : Array.from(document.querySelectorAll('#req-channels input[type="checkbox"]:checked')).map((el) => el.value);
  const pillar = document.getElementById("req-pillar").value;
  const style = document.getElementById("req-style").value;
  const format = style === "kraft" ? document.getElementById("req-format").value : "";
  const language = document.getElementById("req-language").value;
  const kformat = document.getElementById("req-kformat").value;
  const slideCount = (kformat === "carousel" || kformat === "story") ? document.getElementById("req-slides").value : "1";
  const funnelStage = document.getElementById("req-funnel").value;
  const dateRange = document.getElementById("req-daterange").value.trim();
  const topic = document.getElementById("req-topic").value.trim();
  const assetsAvailable = document.getElementById("req-assets").value.trim();
  const notes = document.getElementById("req-notes").value.trim();
  const photoFiles = Array.from(document.getElementById("req-photos").files || []);

  if (!channels.length) {
    errBox.textContent = "Choose at least one network, or tick “Create on every network”.";
    errBox.style.display = "block";
    return;
  }
  if (!qty || Number(qty) < 1) {
    errBox.textContent = "Enter a valid number of posts.";
    errBox.style.display = "block";
    return;
  }

  submitBtn.disabled = true;

  // Drafts sent back for revision: their notes go to the generator as lessons.
  const revisionNotes = POSTS.filter((p) => getEntry(p.id).status === "review")
    .map((p) => {
      const revs = getEntry(p.id).revisions || [];
      return { title: p.title, note: revs.length ? revs[revs.length - 1].note : "" };
    })
    .filter((r) => r.note).slice(0, 15);

  const translating = style === "karimu" && language === "both";
  const n = Number(qty);
  const steps = [];
  if (photoFiles.length) steps.push("Preparing " + photoFiles.length + " photo(s)");
  const draftStep = steps.length;
  steps.push("Drafting " + n + " post" + (n > 1 ? "s" : "") + (style === "karimu" ? (language === "pt-BR" ? " in Português" : " in English") : "") + " from the knowledge base" + (revisionNotes.length ? " (applying " + revisionNotes.length + " revision note" + (revisionNotes.length > 1 ? "s" : "") + ")" : ""));
  const transStep = steps.length;
  if (translating) steps.push("Writing the Português version");
  // Karimu posts: Instagram is the base; the other ticked platforms get
  // their own version (format, copy, slides) through /api/adapt-post.
  const adaptTo = style === "karimu" ? PLATFORMS.filter((p) => p !== "Instagram" && channels.includes(p)) : [];
  const adaptStep = steps.length;
  if (adaptTo.length) steps.push("Writing the " + adaptTo.join(", ") + " versions");
  const saveStep = steps.length;
  steps.push("Adding the drafts to the queue as Pending");
  reqProgressStart(steps);

  try {
    // Resize before the request so a failed photo is reported straight away
    // rather than after a minute of generation.
    let uploaded = [];
    if (photoFiles.length) {
      reqProgressStep(0);
      uploaded = await Promise.all(photoFiles.map(fileToResizedDataURL));
    }
    // The model never sees the photos, but it must know the slots will be
    // filled so it stops writing ASSET NEEDED for them.
    const assetsNote = uploaded.length
      ? (assetsAvailable ? assetsAvailable + " — " : "") +
        uploaded.length + " photo(s) supplied by the requester and attached to these drafts; do not write ASSET NEEDED for the first " + uploaded.length + " photo slot(s)."
      : assetsAvailable;

    reqProgressStep(draftStep);
    const resp = await fetch("/api/generate-posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: qty, channels: style === "karimu" ? ["Instagram"] : channels, pillar, format, funnelStage, dateRange, topic, assetsAvailable: assetsNote, notes, style, language, slideCount, kformat, revisionNotes }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      throw new Error(data.error || "The generator returned an error.");
    }
    const newPosts = data.posts || [];
    if (!newPosts.length) {
      throw new Error("No posts came back from the generator.");
    }

    // New drafts always start as pending and flagged, regardless of what the model set.
    newPosts.forEach((p) => { p.flagged = true; });

    // Both languages: the generator wrote English, now get the Portuguese
    // version of each post. A failed translation keeps the post; the
    // modal offers "+ Create Português version" to retry.
    const translateFailures = [];
    if (style === "karimu" && language === "both") {
      for (let i = 0; i < newPosts.length; i++) {
        const p = newPosts[i];
        reqProgressStep(transStep, "Writing the " + LANGS[otherLanguage(langOf(p))].name + " version" + (newPosts.length > 1 ? " — post " + (i + 1) + " of " + newPosts.length : ""));
        try {
          saveVersion(p, otherLanguage(langOf(p)), await requestTranslation(p, otherLanguage(langOf(p))));
        } catch (e) {
          translateFailures.push(p.title);
        }
      }
    }

    if (translateFailures.length && reqSteps[transStep]) reqSteps[transStep].state = "warn";

    // One call per platform, the three in parallel, post by post. A failed
    // platform keeps the post; the modal offers "+ Create <platform> version".
    const adaptFailures = [];
    if (adaptTo.length) {
      for (let i = 0; i < newPosts.length; i++) {
        const p = newPosts[i];
        p.channels = ["Instagram"];
        reqProgressStep(adaptStep, "Writing the " + adaptTo.join(", ") + " versions" + (newPosts.length > 1 ? " — post " + (i + 1) + " of " + newPosts.length : ""));
        const results = await Promise.allSettled(adaptTo.map((pl) => requestPlatformVersion(p, pl)));
        results.forEach((r, j) => {
          if (r.status === "fulfilled") savePlatformVersion(p, adaptTo[j], r.value);
          else adaptFailures.push(p.title + " (" + adaptTo[j] + ")");
        });
      }
      if (adaptFailures.length && reqSteps[adaptStep]) reqSteps[adaptStep].state = "warn";
    }
    reqProgressStep(saveStep);

    // Hand the uploads to the new drafts, one per photo slot, in order.
    if (uploaded.length) {
      let next = 0;
      for (const post of newPosts) {
        const slots = photoSlotsFor(post);
        for (const sl of slots) {
          if (next >= uploaded.length) break;
          storeAsset(post.id, sl.key, uploaded[next++]);
        }
        if (next >= uploaded.length) break;
      }
    }

    const stored = loadGenerated();
    const updated = stored.concat(newPosts);
    saveGenerated(updated);

    POSTS.push(...newPosts);
    newPosts.forEach((p) => { if (p.pillar && !PILLAR_ORDER.includes(p.pillar)) PILLAR_ORDER.push(p.pillar); });

    renderAll();
    reqProgressDone(newPosts, translateFailures, adaptFailures);
  } catch (e) {
    reqProgressHide();
    statusBox.style.display = "none";
    errBox.textContent = "Couldn't generate drafts: " + e.message;
    errBox.style.display = "block";
    errBox.scrollIntoView({ behavior: "smooth", block: "center" });
    submitBtn.disabled = false;
  }
}

// Remove a post from the queue. Works on any post — seed or AI-drafted.
// Seed posts are hidden via a deleted-ids list so they can be restored;
// AI-drafted posts are dropped from storage outright.
function deletePost(id) {
  const post = POSTS.find((p) => p.id === id);
  if (!post) return;
  const label = post.title ? `“${post.title}”` : "this post";
  if (!confirm(`Remove ${label} from the queue?\n\nYou can bring it back with "Show removed" in the header.`)) return;

  if (post.generated) {
    saveGenerated(loadGenerated().filter((p) => p.id !== id));
  }
  if (!deletedIds.includes(id)) {
    deletedIds.push(id);
    saveDeleted(deletedIds);
  }
  const idx = POSTS.findIndex((p) => p.id === id);
  if (idx !== -1) POSTS.splice(idx, 1);
  closeModal();
  renderAll();
}

// Restore everything that was removed (seed posts only — AI drafts are gone).
function restoreDeleted() {
  if (!deletedIds.length) {
    alert("Nothing has been removed.");
    return;
  }
  const restorable = deletedIds.filter((id) => SEED_POSTS.some((p) => p.id === id));
  if (!confirm(`Restore ${restorable.length} removed post${restorable.length === 1 ? "" : "s"}?\n\nAI-drafted posts that were removed can't be restored.`)) return;
  deletedIds = deletedIds.filter((id) => !restorable.includes(id));
  saveDeleted(deletedIds);
  restorable.forEach((id) => {
    const seed = SEED_POSTS.find((p) => p.id === id);
    if (seed && !POSTS.some((p) => p.id === id)) POSTS.push(seed);
  });
  renderAll();
}

document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  renderAll();
});

// "About" side panel (bottom-left button). Esc closes it.
function toggleAbout(open) {
  const el = document.getElementById("about-overlay");
  if (!el) return;
  el.hidden = !open;
  if (open) { const b = el.querySelector(".close-btn"); if (b) b.focus(); }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { const el = document.getElementById("about-overlay"); if (el && !el.hidden) toggleAbout(false); }
});
