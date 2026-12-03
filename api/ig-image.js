// /api/ig-image — the JPEGs Instagram fetches when a post is published.
//
// Slides are drawn in the browser, so "Prepare for Instagram" in Post
// Scheduling renders each slide to a JPEG and uploads it here. Instagram
// needs a public URL, so each image is served from this site:
//   POST /api/ig-image { dataUrl: "data:image/jpeg;base64,…" } → { id, url }
//   GET  /ig/<id>.jpg   (rewrite to /api/ig-image?id=<id>)       → the JPEG
// Stored in Redis for 45 days (karimu:ig:img:<id>).

const crypto = require("crypto");
const { configured, redis, notConfigured, readBody } = require("../lib/store");

const MAX_JPEG = 900 * 1024; // Upstash request limit is ~1 MB with base64 overhead
const TTL = 45 * 24 * 3600;
const ID = /^[a-z0-9]{8,40}$/;

module.exports = async (req, res) => {
  if (!configured()) { notConfigured(res); return; }
  try {
    if (req.method === "GET") {
      const id = String((req.query && req.query.id) || "").replace(/\.jpe?g$/i, "");
      if (!ID.test(id)) { res.status(400).send("Bad id"); return; }
      const b64 = await redis(["GET", "karimu:ig:img:" + id]);
      if (!b64) { res.status(404).send("Not found"); return; }
      const buf = Buffer.from(b64, "base64");
      res.setHeader("Content-Type", "image/jpeg");
      res.setHeader("Content-Length", String(buf.length));
      res.setHeader("Cache-Control", "public, max-age=86400, immutable");
      res.status(200).send(buf);
      return;
    }
    if (req.method !== "POST") { res.status(405).json({ error: "Use GET or POST." }); return; }
    const body = readBody(req);
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(body.dataUrl || ""));
    if (!m) { res.status(400).json({ error: "Send { dataUrl } with a JPEG data URL." }); return; }
    const buf = Buffer.from(m[1], "base64");
    if (buf.length > MAX_JPEG) { res.status(413).json({ error: "Image too large (max 900 KB)." }); return; }
    if (buf[0] !== 0xff || buf[1] !== 0xd8) { res.status(400).json({ error: "Not a JPEG." }); return; }
    const id = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 24);
    await redis(["SET", "karimu:ig:img:" + id, m[1], "EX", String(TTL)]);
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    res.status(200).json({ id, url: `https://${host}/ig/${id}.jpg`, bytes: buf.length });
  } catch (e) {
    res.status(502).json({ error: "Shared store error: " + e.message });
  }
};
