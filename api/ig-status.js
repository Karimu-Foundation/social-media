// /api/ig-status — what the Post Scheduling tab shows about auto-publishing:
// for Instagram (@karimufoundation and Karimu Brasil) and Facebook, the publishing mode, which pieces are
// configured, the connected account / Page, Instagram's publishing quota and
// the latest activity. Never returns a token.
//
// The page polls this every 30s per open browser, and Meta limits how many API
// calls the app may make per hour (Facebook error "#4 Application request
// limit reached"). So the account / Page / token checks are cached in Redis:
// Instagram for 10 minutes, Facebook for 30 (5 after an error); a new token
// in Vercel gets a fresh check right away (the cache key includes it).

const crypto = require("crypto");
const { configured, redis } = require("../lib/store");

// Run fn() at most once per ttl seconds (per key), sharing the result through Redis.
async function cachedCheck(key, ttl, errTtl, fn) {
  if (configured()) {
    try { const raw = await redis(["GET", key]); if (raw) return JSON.parse(raw); } catch (e) { /* run it */ }
  }
  const value = await fn();
  value.checkedAt = new Date().toISOString();
  if (configured()) { try { await redis(["SET", key, JSON.stringify(value), "EX", String(value.error ? errTtl : ttl)]); } catch (e) { /* fine */ } }
  return value;
}
const hash = (s) => crypto.createHash("sha256").update(String(s)).digest("hex").slice(0, 12);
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
    const t = await ig.getToken().catch(() => null);
    const c = await cachedCheck("karimu:status:ig:" + hash((t && t.token) + ig.userId()), 600, 300, async () => {
      const v = { account: null, quota: null, error: "" };
      try { const m = await ig.me(); v.account = { username: m.username, id: m.user_id }; }
      catch (e) { v.error = e.message; }
      try { const l = await ig.publishingLimit(); const d = (l.data || [])[0] || {}; v.quota = { used: d.quota_usage, total: d.config && d.config.quota_total }; }
      catch (e) { /* optional */ }
      return v;
    });
    Object.assign(out, { account: c.account, quota: c.quota, error: c.error || "" });
  }
  // Karimu Brasil (Portuguese Instagram account): same checks, own vars and switch.
  const pt = ig.pt;
  const ptToken = await pt.getToken().catch(() => null);
  out.brasil = { mode: pt.mode(), configured: { token: !!ptToken, userId: !!pt.userId() }, account: null, quota: null, error: "" };
  if (ptToken && pt.userId()) {
    const c = await cachedCheck("karimu:status:igpt:" + hash(ptToken.token + pt.userId()), 600, 300, async () => {
      const v = { account: null, quota: null, error: "" };
      try { const m = await pt.me(); v.account = { username: m.username, id: m.user_id }; }
      catch (e) { v.error = e.message; }
      try { const l = await pt.publishingLimit(); const d = (l.data || [])[0] || {}; v.quota = { used: d.quota_usage, total: d.config && d.config.quota_total }; }
      catch (e) { /* optional */ }
      return v;
    });
    Object.assign(out.brasil, { account: c.account, quota: c.quota, error: c.error || "" });
  }
  // Facebook: which env var names were found (never their values) and the Page.
  const vars = fb.configuredVars();
  out.facebook = { mode: fb.mode(), configured: { pageId: !!vars.pageId, token: !!vars.token }, vars, page: null, error: "" };
  if (vars.pageId && vars.token) {
    const c = await cachedCheck("karimu:status:fb:" + fb.envKey(), 1800, 300, async () => {
      const v = { page: null, token: null, error: "" };
      try { const p = await fb.page(); v.page = { id: p.id, name: p.name, link: p.link || "" }; }
      catch (e) { v.error = e.message; }
      // The token details only when the Page answered (no point spending calls otherwise).
      if (!v.error) { try { v.token = await fb.tokenInfo(); } catch (e) { /* optional */ } }
      return v;
    });
    Object.assign(out.facebook, { page: c.page, token: c.token, error: c.error || "", checkedAt: c.checkedAt });
  }
  try { out.log = await ig.readLog(15); } catch (e) { /* optional */ }
  res.status(200).json(out);
};
