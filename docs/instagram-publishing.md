# Instagram auto-publishing — setup and validation

Posts that are **Approved** in the Content Studio and scheduled in **Post
Scheduling** with the **Instagram** channel and a **time** are published to
Karimu's Instagram automatically at that time. The approval is the OK. The
master switch `INSTAGRAM_PUBLISHING` must be on.

## What goes out, and when

A slot is published only if **all** of these are true:

1. `INSTAGRAM_PUBLISHING` = `on` (with `test`, Instagram checks the images but
   nothing is published; with `off`, nothing is sent at all).
2. Its post is **Approved** (✓ Approve in the Posts tab) — checked again at the
   moment of publishing, so a post moved back to Revise is skipped.
3. The slot's channel is **Instagram** and it has a **time**.
4. That time has come (São Paulo time) and it is less than 24 hours late.
   Vercel Cron checks every 10 minutes, on the production site only.

The images are prepared **automatically** by the Post Scheduling page (the
slides are drawn in the browser): as soon as a post is approved and on the
calendar, opening Post Scheduling turns its slides into JPEGs and its text +
hashtags into the caption, in the slot's language. If the post changes, they
are prepared again. A slot shows "⏱ Publishes Thu 4 Dec 10:00" when it is
ready; after publishing it shows "✓ Published" with a link and is marked
Posted.

Supported: single image, square, carousel (2–10 slides), Story.
Not yet: Reels / videos, kraft-style posts.

## Vercel

Project **karimu-posts-app**:

1. **Storage** — Upstash for Redis connected (already used for sharing).
2. **Settings → Environment Variables**

   | Name | Value | Environments |
   |---|---|---|
   | `INSTAGRAM_ACCESS_TOKEN` | token from the Meta app (API setup with Instagram login → Generate token) | Production, Preview |
   | `INSTAGRAM_USER_ID` | the Instagram account id shown next to the token | Production, Preview |
   | `INSTAGRAM_PUBLISHING` | `off` to start; `test` to validate; `on` to go live | **Production only** — leave it unset on Preview, so a preview can never publish |
   | `CRON_SECRET` | any long random text (Vercel sends it to the cron) | Production |

   Never paste the token in chat, email or code.
3. **Deploy to production** (merge by an account in the Vercel team). The cron
   in `vercel.json` then appears under **Settings → Cron Jobs** — keep it enabled.
4. **Redeploy** after adding or changing a variable (Deployments → ⋯ on the
   production deployment → Redeploy).
5. **Settings → Deployment Protection**: the production site must stay public
   (Instagram downloads the images from it). Protecting previews only is fine.

## Validation, step by step

1. **Preview (cannot publish).** Open the preview link → Post Scheduling. The
   "Instagram auto-publishing" bar shows the account (@…) — the token works.
   Schedule an approved post on Instagram: its images are prepared by
   themselves; open "view" to check them.
2. **Production in `test` mode.** Set `INSTAGRAM_PUBLISHING=test`, redeploy,
   and click **Test now** on one ready post: Instagram downloads and checks the
   images, nothing is published. "✓ Test passed" means the chain works.
3. **First real post.** Set `INSTAGRAM_PUBLISHING=on`, redeploy, and use
   give one post a time a few minutes ahead (there is no "Publish now": posts
   are published only at their scheduled time).
4. **From then on** approved posts on the calendar go out at their time. Set
   `INSTAGRAM_PUBLISHING=off` and redeploy at any moment to stop everything.

## Notes

- Images are prepared when someone opens Post Scheduling. Scheduling is done
  there, so this normally happens right away; if a post is approved later,
  open Post Scheduling once so its images get prepared.
- The token lasts about 60 days; the cron refreshes it weekly and keeps the
  new one in the shared store. If Instagram ever says the token is invalid,
  generate a new one in the Meta app and update `INSTAGRAM_ACCESS_TOKEN`.
- Instagram limits API posts per 24 hours; the bar shows the current usage.
- Every attempt (test, published, error) is listed under **Activity**.

## Karimu Brasil (Portuguese Instagram account)

Karimu has a second Instagram account for Brazil. An Instagram slot whose
**language is Português** goes to that account; an English one keeps going to
@karimufoundation. Same flow, same cron, same "Test now" and Activity list (the
rows say "Instagram Brasil").

**Environment variables** (Vercel → Settings → Environment Variables):

| Name | Value |
|---|---|
| `INSTAGRAM_ACCESS_TOKEN_PT` | token of the Brazil account (Meta app → API setup with Instagram login → Generate token) |
| `INSTAGRAM_USER_ID_PT` | the Brazil account id shown next to that token |
| `INSTAGRAM_PUBLISHING_PT` | `off` (default) · `test` · `on` — **Production only**, like the main switch |

- Until `INSTAGRAM_USER_ID_PT` is set, nothing changes: Portuguese slots go to
  the main account, as before.
- Once it is set, Portuguese slots follow **only** `INSTAGRAM_PUBLISHING_PT`.
  With it `off`, they are not published anywhere (they never fall back to the
  main account).
- The Brazil account must be a professional account and an **Instagram
  Tester** of the Meta app (it accepts the invite in Instagram → Settings →
  Apps and websites → Tester invites).
- Its token is refreshed weekly by the cron, like the main one (kept in Redis
  as `karimu:ig:token:pt`).

**Validation:** Post Scheduling shows an "Instagram Brasil" line with the @ of
the account. Set `INSTAGRAM_PUBLISHING_PT=test`, redeploy, **Test now** on a
Portuguese Instagram slot; then `on` and give one post a time a few minutes
ahead.

## Facebook Page (same flow)

A post scheduled in Post Scheduling with the **Facebook** channel works exactly
like Instagram: it is published at its time once the post is **Approved**. The
images and caption come from the post's **Facebook version** (its copy, with the
website link). Same cron, same "Test now" button (test mode only), same Activity
list (each row says Instagram or Facebook). Code: `lib/facebook.js`, routed by
channel in `lib/ig-publish.js`.

| Instagram post | On Facebook |
|---|---|
| Single image / square | Photo post (`/{page}/photos`) |
| Carousel (2–10) | Multi-photo post (`/{page}/feed` with the photos attached) |
| Story | Page story (`/{page}/photo_stories`) |
| Reel / video | Facebook Reel (`/{page}/video_reels`: start → Facebook fetches the video from its URL → finish as PUBLISHED; it can take a few minutes to appear) |

**Environment variables** (Vercel → Settings → Environment Variables):

| Name | Value |
|---|---|
| `FB_PAGE_ID` | the Page's numeric id (also accepted: `FACEBOOK_PAGE_ID`, `META_PAGE_ID`) |
| `FB_PAGE_TOKEN` | the Page access token, or a long-lived user token with access to the Page (also accepted: `FACEBOOK_PAGE_ACCESS_TOKEN`, `FACEBOOK_ACCESS_TOKEN`, `FB_PAGE_ACCESS_TOKEN`, `FB_ACCESS_TOKEN`, `META_PAGE_ACCESS_TOKEN`, `META_ACCESS_TOKEN`) |
| `FACEBOOK_PUBLISHING` | `off` (default) · `test` (checks the Page, the token and the images; posts nothing) · `on` |
| `FACEBOOK_API_VERSION` | optional, default `v22.0` |

The Meta app needs **pages_manage_posts** and **pages_read_engagement** (plus
**pages_show_list** when the token is a user token). A Page token made from a
long-lived user token does not expire.

**Validation:** open Post Scheduling — the bar's "Facebook auto-publishing"
line shows the Page name when the id and token work (or which variable is
missing). Set `FACEBOOK_PUBLISHING=test`, redeploy, **Test now** on a Facebook
slot; then `on` and give one post a time a few minutes ahead. `off` + redeploy stops it.

## Reels (Instagram and Facebook)

A video post (Reel / Short) scheduled on Instagram or Facebook is auto-published
too, with the same rules (Approved, a time, the network's switch on).

- **The video must be on the site.** Meta downloads it from a public URL, and
  the Drive is not one. The full 1080×1920 MP4s (built by
  `tools/video/build-video.js`, ~2.7 MB, H.264/AAC, faststart) live in the
  **`videos` branch** of this public repo — never merged, so main's history
  doesn't grow. `api/video.js` serves them at `/videos/full/<name>.mp4`.
  The weekly routine adds the new videos and drops those older than 14 days
  with `node tools/video/videos-branch.js <files…>` (it recreates the branch as
  one commit and force-pushes it — authorized for that branch only). Each video
  post's `videos[lang].file` = `videos/full/<name>.mp4`; the cover is the
  `videos/previews/…-cover.jpg`. A video without `file` shows "the full video
  isn't in the repo yet" in its slot and is not published.
- **Instagram:** a REELS container is created with the video, the cover and the
  caption; Meta processes the video, which often takes longer than one function
  run. The slot then shows "processing" and the cron publishes it on a later run
  (every 10 min) once Instagram says FINISHED — so a Reel can go out up to ~10
  minutes after its time. Still processing after 1 hour → error.
  `test` mode creates the container and waits for FINISHED, never publishes.
- **Facebook:** published in one go through the Page Reels API; `test` mode
  checks the Page, the token and that the video URL answers.
- YouTube Shorts are not auto-published (a different API).
