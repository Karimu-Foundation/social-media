// /api/ig-cron — run by Vercel Cron (see vercel.json), production only.
// Publishes the Instagram slots whose time has come (at most 3 per run),
// and keeps the Instagram token fresh. Does nothing while
// INSTAGRAM_PUBLISHING is "off".

const { configured, notConfigured } = require("../lib/store");
const calDoc = require("../lib/calendar-doc");
const ig = require("../lib/instagram");
const { publishSlot, blockers, approvals } = require("../lib/ig-publish");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) { res.status(401).json({ error: "Unauthorized." }); return; }
  if (!configured()) { notConfigured(res); return; }
  const report = { mode: ig.mode(), token: null, ran: [] };
  try {
    report.token = await ig.refreshTokenIfDue().catch((e) => ({ error: e.message }));
    if (report.mode === "off") { res.status(200).json(report); return; }
    const [doc, appr] = await Promise.all([calDoc.read(), approvals()]);
    const now = Date.now();
    const due = (doc.slots || []).filter((s) => blockers(s, appr, { due: true, now }).length === 0)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 3);
    for (const s of due) report.ran.push(Object.assign({ slotId: s.id, title: s.title }, await publishSlot(s.id, { trigger: "cron" })));
    res.status(200).json(report);
  } catch (e) {
    res.status(500).json(Object.assign(report, { error: e.message }));
  }
};
