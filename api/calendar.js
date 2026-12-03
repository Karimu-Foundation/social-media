// /api/calendar — shared Weekly Calendar themes + Post Scheduling (Vercel Node function)
//
// One shared document in a Redis store (Upstash, connected from Vercel →
// Storage → Upstash for Redis, which sets KV_REST_API_URL / KV_REST_API_TOKEN
// or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN). Without a store the
// endpoint answers 503 and the browser falls back to saving the calendar locally.
//
//   GET  /api/calendar                  → the document { rev, updatedAt, weeks, slots, themes }
//   PUT  /api/calendar { baseRev, doc } → { rev } — or 409 { doc } when someone
//        else saved first; the browser re-applies its change on top and retries.
//
// Instagram fields on a slot (ig.ok, ig.status, …) are owned by the server:
// a browser save can't set them, and changing what was OK'd drops the OK
// (see lib/calendar-doc.js).

const { configured, notConfigured, readBody } = require("../lib/store");
const calDoc = require("../lib/calendar-doc");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!configured()) { notConfigured(res); return; }
  try {
    if (req.method === "GET") {
      res.status(200).json(await calDoc.read());
      return;
    }
    if (req.method !== "PUT") {
      res.status(405).json({ error: "Use GET or PUT." });
      return;
    }
    const body = readBody(req);
    const baseRev = Number(body && body.baseRev);
    if (!Number.isInteger(baseRev) || baseRev < 0 || !body.doc) {
      res.status(400).json({ error: "Send { baseRev, doc }." });
      return;
    }
    const current = await calDoc.read();
    if ((current.rev || 0) !== baseRev) {
      res.status(409).json({ doc: current });
      return;
    }
    const next = calDoc.protectServerFields(calDoc.clean(body.doc), current);
    const out = await calDoc.write(next, baseRev);
    if (out.ok) {
      res.status(200).json({ rev: out.rev, updatedAt: out.updatedAt });
      return;
    }
    res.status(409).json({ doc: out.current });
  } catch (e) {
    res.status(e.status || 502).json({ error: (e.status ? "" : "Shared store error: ") + e.message });
  }
};
