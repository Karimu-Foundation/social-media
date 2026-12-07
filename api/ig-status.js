// /api/ig-status — what the Post Scheduling tab shows about auto-publishing:
// for Instagram and Facebook, the publishing mode, which pieces are
// configured, the connected account / Page, Instagram's publishing quota and
// the latest activity. Never returns a token.

const { configured } = require("../lib/store");
const ig = require("../lib/instagram");
const fb = require("../lib/facebook");
const { baseUrl } = require("../lib/ig-publish");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const out = {
    mode: ig.mode(),
    configured: {
      store: configured(),
      token: !!(await ig.getToken().catch(() => null)),
      userId: !!ig.userId(),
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
  // Facebook: which env var names were found (never their values) and the Page.
  const vars = fb.configuredVars();
  out.facebook = { mode: fb.mode(), configured: { pageId: !!vars.pageId, token: !!vars.token }, vars, page: null, error: "" };
  if (vars.pageId && vars.token) {
    try { const p = await fb.page(); out.facebook.page = { id: p.id, name: p.name, link: p.link || "" }; }
    catch (e) { out.facebook.error = e.message; }
    try { out.facebook.token = await fb.tokenInfo(); } catch (e) { /* optional */ }
  }
  try { out.log = await ig.readLog(15); } catch (e) { /* optional */ }
  res.status(200).json(out);
};
