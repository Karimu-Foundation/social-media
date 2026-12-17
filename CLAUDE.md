# Karimu Content Studio — working notes for Claude Code

Internal tool for the Karimu social media team: review, approve and AI-draft
posts. Every draft needs a human to approve it. The only way anything reaches a
social network is **auto-publishing to Instagram and Facebook** (below): a post
that a person **Approved** and scheduled in Post Scheduling (Instagram or
Facebook channel + time) is published at that time, while that network's
switch (`INSTAGRAM_PUBLISHING` / `FACEBOOK_PUBLISHING`) is on — the approval is
the OK. Claude sessions (including the weekly routine) never approve posts,
never schedule them for Instagram or Facebook and never turn a switch on.

## Non-negotiable content rules

These come from the Karimu Comms Agent knowledge base in `knowledge/`. Any
change to generation logic must keep them intact:

- **Never invent a statistic, name, place, date, quote or currency figure.**
  The only approved numbers live in `knowledge/07-impact-facts.md`. If a figure
  isn't there, it must be written as `[VERIFY: ...]`, never guessed.
- **Numbers exactly as the documents write them.** Same digits, decimals and
  qualifiers; never round or approximate ($1,058,527.97, not "$1.06M"; 79.59%,
  not "80%"). This applies to posts, slides, emails and summaries alike.
- **Before creating new posts, fix the ones in "Revise" first.** Posts the team
  sent back (status `review`, with a revision note) are read from `/api/state`
  and corrected per the note before any new draft is written (see
  `routines/weekly-posts.md` step 0b). The Request posts generator also gets
  the open revision notes as lessons.
- **Never claim an asset exists.** If no photo matches, the output says
  `ASSET NEEDED: <shot brief>`.
- **Dignity, never rescue.** No "we saved / rescued / poor helpless". Write
  "the community built", "families achieved", "community-led".
- **Stories carry numbers; numbers carry names.** Every story-led post needs a
  verified figure; every number-led post needs a human name or face.
- **CTAs are follow / subscribe / share / read / watch** — never "Donate now"
  unless the request is explicitly a fundraising campaign.
- **Child safety:** never combine a child's full name + school + location.
- US English spelling. USD unless quoting a Tanzanian source. Exception: the
  Karimu carousel style can be requested in Brazilian Portuguese; figures are
  translated, never changed, and use pt-BR formatting (4,9% · 3.236).
- The "Posts fixados" deck is a **layout** reference only. Its printed figures
  are not a source and several conflict with `07-impact-facts.md`.

## Architecture

Static site + one serverless function. No build step; Vercel zero-config.

- **Tabs** (always in English; the tab bar keeps its position on every tab):
  **Posts** (`#posts`, the review queue), **Weekly Calendar**
  (`#weekly-calendar`: the themes list + read-only month view) and **Post
  Scheduling** (`#post-scheduling`: the Mon–Sun grid of approved posts). Old
  `#review` / `#calendar` links still open Posts / Post Scheduling.
- `index.html` / `styles.css` / `app.js` — the review UI. State lives in
  `localStorage`; with a shared store connected, `sync.js` also shares it.
- **Shared state** (`sync.js`, `api/state.js`, `lib/store.js`). With Upstash
  Redis connected (Vercel → Storage; `KV_REST_API_URL` + `KV_REST_API_TOKEN`),
  approvals, revision notes, "Posted" and AI drafts are one field per post in
  Redis hashes (`karimu:approvals:v1`, `karimu:generated:v1`), so people
  editing different posts never clash. `sync.js` wraps `saveState` /
  `saveGenerated`, polls every 30s, and on a browser's first shared load
  uploads what only that browser had. The header badge says "Shared with the
  team" or "Saved in this browser only". Removed seed posts and uploaded
  photos stay per browser.
- **Every post on four platforms** (`lib/platforms.js`, `api/adapt-post.js`;
  table in `knowledge/06-channel-playbooks.md` → "Cross-platform set"). A
  Karimu post's own fields are its Instagram version (`channels[0]`); Facebook,
  LinkedIn and YouTube live in `post.platforms[<name>]` with their own
  `kformat`/`size`/`format`/`link`, copy, `versions` and — only when the
  format needs a new slide (LinkedIn 1200×628, YouTube Community 1080×1080) —
  `slides`; otherwise the Instagram slides/video are reused. In the app,
  `inPlatform(post, platform)` gives that view (then `inLanguage`); the modal
  has platform tabs, cards follow the channel filter, LinkedIn carousels
  download as a PDF. The Request posts generator drafts Instagram, then calls
  `/api/adapt-post` once per platform (in parallel). One approval covers all
  four; Post Scheduling uses the slot channel's version, so Instagram and
  Facebook publishing use `inPlatform(post, "Instagram" | "Facebook")`.
  Request posts creates every network by default; unticking "Create on every
  network" lets the requester choose, and an AI draft's platform tab has × to
  drop a network.
- `posts-data.js` — the seed post queue.
- `posts-karimu.js` — Karimu-style artwork for the seed queue: per post id,
  its format, English slides and a Portuguese version. Loaded right after
  `posts-data.js`. Figures come from the posts themselves; change a number in
  `posts-data.js` (and `07-impact-facts.md`) first, then here.
- `posts-batch-2026-11.js` — 14 Instagram drafts (two per pillar) written
  directly in the Karimu templates, English + Portuguese, inserted after the
  last post of their pillar. Figures carry source tags in `notes`.
- **Reels & Shorts.** `tools/video/build-video.js` turns Drive clips into a
  1080×1920 Reel / YouTube Short (Karimu logo on every clip, hook, captions, end card; ~2.9 MB so
  it fits one Drive connector upload) plus a 480×854 preview and a cover.
  Full files live in the Drive folder "Content Studio – Reels e Shorts" and,
  for auto-publishing, in the **`videos` branch** (never merged; recreated
  weekly with the last 14 days of videos by `tools/video/videos-branch.js`,
  force-push authorized for that branch only). `api/video.js` serves them at
  `/videos/full/<name>.mp4` (rewrite in `vercel.json`), so they never enter
  main's history. The preview + cover are committed in `videos/previews/`. A video post
  (`posts-videos-*.js`) carries `videos: { "en-US": {platform, preview, cover,
  driveId, duration}, "pt-BR": {...} }`; the app shows the cover on the card
  and a `<video>` preview + Drive download link in the modal.
  Clips can also be photos (slow zoom, `focus`/`zoom` per clip): until smaller
  exports of the Drive footage exist, the older Reel/Short posts use photo
  videos, attached in `posts-videos-existing.js`.
- **Weekly Calendar + Post Scheduling tabs** (`calendar.js`,
  `api/calendar.js`). Weekly Calendar: a form (theme name, theme from the
  content pillars / program themes, week, comments) that adds to a list in
  week order, each with Edit / Delete, and below it a read-only month view
  that shows each week's themes as full-width bars coloured by category over calendar squares (built from the list, not editable). Stored as
  `themes: [{ id, name, category, week, comment, createdAt }]`; the old
  per-week themes are migrated on first load. Post Scheduling: a one-line, read-only summary
  of the week's themes and collapsible week notes, and a Mon–Sun grid where approved posts
  are dragged (or "+ Add"-ed) onto days, with time, channel, language,
  "Posted", plus free-text note slots. Both are **shared**: one document in Upstash Redis via
  `/api/calendar` (compare-and-set on `rev`; on 409 the browser re-applies its
  change and retries; polls every 30s). Needs `KV_REST_API_URL` +
  `KV_REST_API_TOKEN` (or the `UPSTASH_REDIS_REST_*` pair), set by connecting
  Upstash for Redis in Vercel → Storage. Without them it answers 503 and the
  calendar is saved in the browser; the first shared load carries that copy
  over. Slots keep a snapshot of the post (title, pillar, format, channels).
- **Instagram auto-publishing** (`lib/instagram.js`, `lib/ig-publish.js`,
  `lib/calendar-doc.js`, `api/ig-image.js`, `api/ig-publish.js`,
  `api/ig-status.js`, `api/ig-cron.js`; guide in
  `docs/instagram-publishing.md`). A Post Scheduling slot with the Instagram
  channel whose post is **Approved** is published at its time — the approval is
  the OK, and it is checked again at publishing time (a post moved back to
  Revise is skipped). Instagram needs public JPEGs and slides are drawn in the
  browser, so the Post Scheduling page **prepares them automatically**: each
  slide → JPEG ≤850 KB → `/api/ig-image` (Redis, 45 days, public at
  `/ig/<id>.jpg`), caption = copy + hashtags in the slot's language, plus a
  fingerprint (`ig.src`) of the post content so a changed post is re-prepared
  (uploaded photos are per browser and left out of the fingerprint). Vercel
  Cron (`vercel.json`, every 10 min, production only) publishes approved,
  prepared slots whose time (São Paulo, `-03:00`) has come and is < 24h late,
  max 3 per run. There is no "Publish now": only the cron publishes, at the
  slot's time; `/api/ig-publish` is "Test now" and works in test mode only. Feed
  single/square → IMAGE, carousel → CAROUSEL (2–10), story → STORIES,
  video post → REELS (two steps: the container is created, Meta processes the
  video, a later cron run publishes it once FINISHED — `ig.container`,
  status `processing`); kraft posts are not auto-published. A Reel needs its
  full MP4 in the `videos` branch: `videos[lang].file` = `videos/full/<name>.mp4`. Results (`ig.status`,
  `ig.permalink`, …) are owned by the server: `/api/calendar` ignores them from
  browsers. `INSTAGRAM_PUBLISHING`: `off` (default, nothing sent) | `test`
  (containers created and checked, never published) | `on`. Token:
  `INSTAGRAM_ACCESS_TOKEN` + `INSTAGRAM_USER_ID` (Instagram API with Instagram
  Login); the cron refreshes it weekly and keeps the fresh one in Redis. Every
  attempt is logged (`karimu:ig:log`, shown as "Activity").
- **Instagram Brasil** (second Instagram account, Portuguese). `lib/instagram.js`
  builds one publisher per account (`account("")` = @karimufoundation,
  `account("_PT")` = Karimu Brasil); `accountFor(slot.lang)` sends a `pt-BR`
  Instagram slot to Brasil once `INSTAGRAM_USER_ID_PT` is set. Own vars and
  switch: `INSTAGRAM_ACCESS_TOKEN_PT`, `INSTAGRAM_USER_ID_PT`,
  `INSTAGRAM_PUBLISHING_PT`. `calendar.js` mirrors the rule (`igToBrasil`) from
  `/api/ig-status` → `brasil`. Guide: `docs/instagram-publishing.md`.
- **Facebook auto-publishing** (`lib/facebook.js`; guide in
  `docs/instagram-publishing.md` → "Facebook Page"). Same flow as Instagram,
  routed by the slot's channel in `lib/ig-publish.js` (the prepared images,
  caption and result live in `slot.ig` for both networks). Post Scheduling
  prepares a Facebook slot from the post's Facebook version
  (`inPlatform(post, "Facebook")`). Single → photo post, carousel →
  multi-photo post, story → Page story, video → Facebook Reel (Page Reels
  API, same MP4 from the `videos` branch).
  `FACEBOOK_PUBLISHING`: `off` (default) | `test` (Page, token and images
  checked, nothing posted) | `on`. `FB_PAGE_ID` +
  `FB_PAGE_TOKEN` (set in Vercel; aliases listed in `lib/facebook.js`).
- `api/generate-posts.js` — calls the Anthropic API to draft new posts. Reads
  every file in `knowledge/` at request time and the photo library index.
  Needs `ANTHROPIC_API_KEY`; add `ANTHROPIC_WORKSPACE_ID` too if the key is
  org-scoped rather than workspace-scoped.
- `kraft-kit.js` — browser port of `templates/kraft_kit.py` from the design
  package. Renders the kraft/scrapbook artwork as HTML+CSS at 1080×1350,
  1080×1080 and 1080×1920. **If the Python original changes, this must be
  updated to match** — they are two copies of the same layout.
- `kraft-render.js` — maps a post's `artwork` spec to a component recipe per
  format, mirroring `examples/format-gallery/build.py`.
- `karimu-kit.js` — the second visual style, "Posts fixados" (clean Karimu
  carousel, Figtree, white/blue/navy/green/purple slides, 1080×1350). A post
  with `style: "karimu"` carries `slides: [{layout, theme, ...}]` instead of
  `artwork`; 16 layouts, documented in `knowledge/10-karimu-carousel-style.md`.
  Photos are CSS background-images (html2canvas has no object-fit). Upload
  slots are keyed `s<slide>.<path>`, e.g. `s3.rows.1.beforePhotoFile`.
  Logos: `images/logo-h.png` (light slides) and `images/logo-h-white.png`
  (dark slides), cut from the approved deck.
- **Karimu formats.** Besides the carousel, the Karimu style has single-image
  layouts (`photo-headline`, `stat-card`, `quote`, `news`, `event`, `award`,
  `reel-cover`, `story-cta`, `story-poll`) in four sizes: feed 1080×1350,
  square 1080×1080, story 1080×1920, landscape 1200×628. A post carries
  `kformat` (`carousel` | `single` | `square` | `story` | `reel-cover` |
  `landscape`) and `size`. The format → size → allowed layouts table exists
  twice, `FORMATS` in `karimu-kit.js` and `KARIMU_FORMATS` in
  `api/generate-posts.js`: **change both together.** Story layouts keep text
  out of the top 250px / bottom 300px; the Reel cover keeps its headline
  inside the 4:5 grid crop.
- The generator takes `style` (`kraft` | `karimu`), `kformat`, `language`
  (`both` | `pt-BR` | `en-US`), `slideCount` and `revisionNotes` (the team's
  notes on posts in "Revise", applied as lessons). While it runs, the Request
  posts window shows a "Generating your drafts…" screen with the steps and a
  clock, then a result screen with "View the drafts". Posts per request are capped
  per format (carousel 2, story 3, others 4) so the 60-second limit holds.
- **Bilingual carousels.** A Karimu post has `language` (the version it was
  drafted in) and `versions: { "en-US": { title, copy, cta, hashtags,
  altText, slides } }` for the other one. English is the primary
  language: with `language: "both"` (the default) the generator drafts English
  and the browser then calls `api/translate-post.js` for Portuguese (a second
  call, so each stays under 60s). English always comes first in tabs, badges
  and zip folders; the app UI is English. The translator only replaces strings: layouts, themes, colours, icons
  and photos are copied from the source server-side. Photos, uploads and
  approval state are shared by both versions. `lib/anthropic.js` holds the
  shared API call. The header's language filter shows each card in that
  language; kraft and seed posts count as English.
- `photo-index.json` + `images/library/` — curated photos pulled from the
  Karimu shared Drive, resized. Committed to the repo on purpose: rendering
  from Drive URLs would break the PNG export (tainted canvas / CORS).
- `knowledge/` — copies of the agent's guardrails, voice, pillars, channel
  playbooks, format catalogue and approved facts.

## Weekly routine

A scheduled session runs every Monday ~7:00 (São Paulo) and follows
`routines/weekly-posts.md`: reads the newest report, updates
`07-impact-facts.md` if it is newer, writes 5 posts (rotating pillars via
`routines/rotation.json`, never Fundraising) plus 1 Instagram Reel and 1
YouTube Short from Drive videos ≤10 MB, each on Instagram, Facebook, LinkedIn
and YouTube in its own format, picks Drive photos, merges to
production as Pending and emails Edu for approval. Change the procedure in that
file, not in the scheduled task.

## Known gaps

- The photo library is a seeded subset (18 photos: sanitation, water before
  and the 2026 Arri expansion, education, health, the 2026 Dabil survey, a 2025
  volunteer trip). Savings groups and entrepreneurship are not covered yet, so
  posts on those correctly fall back to `ASSET NEEDED`.
- The library is a snapshot. New photos on the Drive do not appear
  automatically. A durable fix is a Google service account + an `/api/photo`
  proxy endpoint so the app can query Drive at runtime.
- Sharing needs the Upstash store connected in Vercel; until then approvals,
  drafts and the calendar are per browser. Uploaded photos are always per
  browser.

## When updating knowledge

Update `knowledge/07-impact-facts.md` first, then redeploy — the generator
reads the files bundled in the deployment, so a stale file means stale drafts.
Retired figures (e.g. "$124,252 in loans", "98% of donations") must not come
back; check the "Retired figures" section before adding any number.
