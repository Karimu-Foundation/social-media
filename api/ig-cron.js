// /api/ig-cron — run by Vercel Cron (see vercel.json), production only.
// Publishes the Instagram and Facebook slots whose time has come (at most 3
// per run), and keeps the Instagram token fresh. A network whose switch
// (INSTAGRAM_PUBLISHING / FACEBOOK_PUBLISHING) is "off" is skipped.

const { configured, notConfigured } = require("../lib/store");
const calDoc = require("../lib/calendar-doc");
const ig = require("../lib/instagram");
const fb = require("../lib/facebook");
const { publishSlot, blockers, approvals, publisherFor } = require("../lib/ig-publish");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) { res.status(401).json({ error: "Unauthorized." }); return; }
  if (!configured()) { notConfigured(res); return; }
  const report = { mode: ig.mode(), facebookMode: fb.mode(), token: null, ran: [] };
  try {
    report.token = await ig.refreshTokenIfDue().catch((e) => ({ error: e.message }));
    if (report.mode === "off" && report.facebookMode === "off") { res.status(200).json(report); return; }
    const [doc, appr] = await Promise.all([calDoc.read(), approvals()]);
    const now = Date.now();
    const due = (doc.slots || [])
      .filter((s) => publisherFor(s.channel) && publisherFor(s.channel).mode() !== "off")
      .filter((s) => blockers(s, appr, { due: true, now }).length === 0)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 3);
    for (const s of due) report.ran.push(Object.assign({ slotId: s.id, title: s.title }, await publishSlot(s.id, { trigger: "cron" })));
    res.status(200).json(report);
  } catch (e) {
    res.status(500).json(Object.assign(report, { error: e.message }));
  }
};
