// /api/ig-publish — "Publish now" for a scheduled Instagram or Facebook post.
//
//   POST { slotId } → publishes now (or only tests, in test mode)
//
// Same rules as the cron (lib/ig-publish.js): the post must be Approved,
// the slot's channel Instagram or Facebook, the images prepared, and
// that network's switch (INSTAGRAM_ / FACEBOOK_PUBLISHING) on — the time doesn't have to have come.

const { configured, notConfigured, readBody } = require("../lib/store");
const { publishSlot } = require("../lib/ig-publish");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!configured()) { notConfigured(res); return; }
  if (req.method !== "POST") { res.status(405).json({ error: "Use POST." }); return; }
  try {
    const { slotId } = readBody(req);
    if (!slotId) { res.status(400).json({ error: "Send { slotId }." }); return; }
    const r = await publishSlot(String(slotId), { trigger: "manual" });
    res.status(r.ok ? 200 : 409).json(r);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
};
