// /api/video — serves a Reel / Short MP4 at /videos/full/<name>.mp4 (rewrite in
// vercel.json) so Instagram and Facebook can fetch it when they auto-publish.
//
// The files are not in the main branch (they would bloat its history): they
// live in the `videos` branch of this public repo, which the weekly routine
// recreates with only the recent videos (tools/video/videos-branch.js). This
// function fetches the file from there and sends it with the right headers
// (video/mp4, byte ranges). Vercel caps a function response at 4.5 MB; the
// videos are ~2.7 MB.
//
// Optional env: VIDEO_REPO (default Karimu-Foundation/social-media),
// VIDEO_BRANCH (default videos).

const NAME = /^[A-Za-z0-9._-]+\.mp4$/;
const MAX_BYTES = 4.4 * 1024 * 1024;

module.exports = async (req, res) => {
  const name = String((req.query && req.query.name) || "");
  if (!NAME.test(name)) { res.status(400).json({ error: "Bad video name." }); return; }
  const repo = process.env.VIDEO_REPO || "Karimu-Foundation/social-media";
  const branch = process.env.VIDEO_BRANCH || "videos";
  let buf;
  try {
    const r = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${name}`);
    if (!r.ok) { res.status(r.status === 404 ? 404 : 502).json({ error: r.status === 404 ? "Video not found (it may have been pruned from the videos branch)." : `Storage answered ${r.status}.` }); return; }
    buf = Buffer.from(await r.arrayBuffer());
  } catch (e) {
    res.status(502).json({ error: "Could not fetch the video: " + e.message });
    return;
  }
  if (buf.length > MAX_BYTES) { res.status(413).json({ error: "Video too large to serve (max 4.4 MB)." }); return; }

  res.setHeader("Content-Type", "video/mp4");
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
  // Byte ranges (some fetchers ask for them).
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ""));
  if (m && (m[1] || m[2])) {
    let start = m[1] ? parseInt(m[1], 10) : buf.length - parseInt(m[2], 10);
    let end = m[1] && m[2] ? parseInt(m[2], 10) : buf.length - 1;
    start = Math.max(0, start); end = Math.min(end, buf.length - 1);
    if (start > end) { res.setHeader("Content-Range", `bytes */${buf.length}`); res.status(416).end(); return; }
    res.setHeader("Content-Range", `bytes ${start}-${end}/${buf.length}`);
    res.setHeader("Content-Length", String(end - start + 1));
    res.status(206);
    if (req.method === "HEAD") { res.end(); return; }
    res.end(buf.subarray(start, end + 1));
    return;
  }
  res.setHeader("Content-Length", String(buf.length));
  res.status(200);
  if (req.method === "HEAD") { res.end(); return; }
  res.end(buf);
};
