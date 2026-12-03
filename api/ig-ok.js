// /api/ig-ok — the "OK to publish" for a scheduled Instagram post, and "Publish now".
//
//   POST { slotId, action: "ok", pin }      → gives the OK (needs INSTAGRAM_APPROVER_PIN)
//   POST { slotId, action: "revoke" }       → takes the OK back (no PIN needed)
//   POST { slotId, action: "publish", pin } → publishes now (or tests, in test mode)
//
// The OK is stored on the slot by the server; browsers can't set it through
// /api/calendar. Too many wrong PINs lock the PIN for 15 minutes.

const crypto = require("crypto");
const { configured, redis, notConfigured, readBody } = require("../lib/store");
const calDoc = require("../lib/calendar-doc");
const { publishSlot, blockers, approvals } = require("../lib/ig-publish");

const FAILS = "karimu:ig:pinfails";

async function checkPin(pin) {
  const want = String(process.env.INSTAGRAM_APPROVER_PIN || "");
  if (!want) return "INSTAGRAM_APPROVER_PIN is not set in Vercel — no one can give the OK yet.";
  const fails = parseInt(await redis(["GET", FAILS]), 10) || 0;
  if (fails >= 10) return "Too many wrong PINs. Try again in 15 minutes.";
  const a = crypto.createHash("sha256").update(String(pin || "")).digest();
  const b = crypto.createHash("sha256").update(want).digest();
  if (crypto.timingSafeEqual(a, b)) return "";
  await redis(["INCR", FAILS]);
  await redis(["EXPIRE", FAILS, "900"]);
  return "Wrong PIN.";
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!configured()) { notConfigured(res); return; }
  if (req.method !== "POST") { res.status(405).json({ error: "Use POST." }); return; }
  try {
    const { slotId, action, pin } = readBody(req);
    if (!slotId || !["ok", "revoke", "publish"].includes(action)) { res.status(400).json({ error: "Send { slotId, action }." }); return; }

    if (action === "revoke") {
      await calDoc.mutate((doc) => {
        const s = (doc.slots || []).find((x) => x.id === slotId);
        if (!s) return false;
        s.ig = calDoc.cleanIg(s.ig);
        if (s.ig.status === "published") return false;
        s.ig.ok = false; s.ig.okAt = "";
      });
      res.status(200).json({ ok: true });
      return;
    }

    const pinErr = await checkPin(pin);
    if (pinErr) { res.status(403).json({ error: pinErr }); return; }

    if (action === "ok") {
      const appr = await approvals();
      let why = [];
      const out = await calDoc.mutate((doc) => {
        const s = (doc.slots || []).find((x) => x.id === slotId);
        if (!s) { why = ["slot not found"]; return false; }
        s.ig = calDoc.cleanIg(s.ig);
        // Everything except the OK itself must already be in place.
        why = blockers(s, appr).filter((w) => w !== "no OK to publish");
        if (why.length) return false;
        s.ig.ok = true; s.ig.okAt = new Date().toISOString();
        if (s.ig.status === "error" || s.ig.status === "missed") { s.ig.status = ""; s.ig.error = ""; s.ig.attempts = 0; }
      });
      if (!out.ok) { res.status(409).json({ error: "Can't give the OK: " + why.join("; ") + "." }); return; }
      res.status(200).json({ ok: true });
      return;
    }

    const r = await publishSlot(slotId, { trigger: "manual" });
    res.status(r.ok ? 200 : 409).json(r);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
};
