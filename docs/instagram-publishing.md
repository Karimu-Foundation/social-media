# Instagram auto-publishing — setup and validation

Approved posts in the Content Studio can be published to Karimu's Instagram
automatically, at the time set in **Post Scheduling** — but only after a
person gives each one the **OK to publish** with the approver PIN, and only
while the switch `INSTAGRAM_PUBLISHING` is on.

## What goes out, and when

A slot is published only if **all** of these are true:

1. `INSTAGRAM_PUBLISHING` = `on` (with `test`, Instagram checks the images but
   nothing is published; with `off`, nothing is sent at all).
2. The slot's channel is **Instagram** and its post is **Approved** (✓ Approve
   in the Posts tab).
3. The slot was **Prepared for Instagram** (images + caption) and has the
   **OK to publish** (PIN).
4. The slot has a **time**, that time has come (São Paulo time), and it is less
   than 24 hours late. Vercel Cron checks every 10 minutes, on the production
   site only.

Changing the slot after the OK (post, day, time, language, images, caption)
cancels the OK. Published slots show "✓ Published" with a link and are marked
Posted. Supported: single image, square, carousel (2–10 slides), Story.
Not yet: Reels / videos, kraft-style posts.

## Vercel environment variables

Project **karimu-posts-app** → Settings → Environment Variables.

| Name | Value | Environments |
|---|---|---|
| `INSTAGRAM_ACCESS_TOKEN` | token from the Meta app (API setup with Instagram login → Generate token) | Production, Preview |
| `INSTAGRAM_USER_ID` | the Instagram account id shown next to the token | Production, Preview |
| `INSTAGRAM_APPROVER_PIN` | a PIN only the approver knows (6+ digits) | Production, Preview |
| `INSTAGRAM_PUBLISHING` | `off` to start; `test` to validate; `on` to go live | **Production only** — leave it unset on Preview, so a preview can never publish |
| `CRON_SECRET` | any long random text (Vercel sends it to the cron) | Production |

Never paste the token in chat, email or code. Redeploy after changing a
variable (Deployments → ⋯ → Redeploy) so the functions see it.

## Validation, step by step

1. **Preview (no publishing possible).** Open the preview link → Post
   Scheduling. The "Instagram auto-publishing" bar should show the account
   (@…) — that proves the token works. Schedule an approved post, set the
   channel to Instagram, click **Prepare for Instagram**, open "view" to check
   the image, give the **OK** with the PIN, then **take it back**.
2. **Production in `test` mode.** Merge, set `INSTAGRAM_PUBLISHING=test`,
   redeploy. On one prepared, OK'd post click **Test now**: Instagram fetches
   the images and checks them, and nothing is published. "✓ Test passed" means
   the whole chain works.
3. **First real post.** Set `INSTAGRAM_PUBLISHING=on`, redeploy, and use
   **Publish now** on one post. Check it on Instagram.
4. **Automatic schedule.** From then on, OK'd posts go out at their time.
   Set `INSTAGRAM_PUBLISHING=off` and redeploy at any moment to stop
   everything.

## Notes

- The token lasts about 60 days; the cron refreshes it weekly and keeps the
  new one in the shared store. If Instagram ever says the token is invalid,
  generate a new one in the Meta app and update `INSTAGRAM_ACCESS_TOKEN`.
- Instagram allows a limited number of API posts per 24 hours; the bar shows
  the current usage.
- Prepared images live in the shared store for 45 days; prepare again if a
  slot is older than that.
- Every attempt (test, published, error) is listed under **Activity**.
