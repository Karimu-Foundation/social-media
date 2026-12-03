// /api/ig-status — what the Post Scheduling tab shows about Instagram:
// the publishing mode, which pieces are configured, the connected account,
// today's publishing quota and the latest activity. Never returns the token.

const { configured } = require("../lib/store");
const ig = require("../lib/instagram");
const { baseUrl } = require("../lib/ig-publish");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const out = {
    mode: ig.mode(),
    configured: {
      store: configured(),
      token: !!(await ig.getToken().catch(() => null)),
      userId: !!ig.userId(),
      pin: !!process.env.INSTAGRAM_APPROVER_PIN,
      publicUrl: !!baseUrl(),
    },
    production: process.env.VERCEL_ENV === "production",
    account: null, quota: null, error: "", log: [],
  };
  if (out.configured.token && out.configured.userId) {
    try { const m = await ig.me(); out.account = { username: m.username, id: m.user_id }; }
    catch (e) { out.error = e.message; }
    try { const l = await ig.publishingLimit(); const d = (l.data || [])[0] || {}; out.quota = { used: d.quota_usage, total: d.config && d.config.quota_total }; }
    catch (e) { /* optional */ }
  }
  try { out.log = await ig.readLog(15); } catch (e) { /* optional */ }
  res.status(200).json(out);
};
