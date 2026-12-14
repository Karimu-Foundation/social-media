#!/usr/bin/env node
// tools/video/videos-branch.js — keep the full Reel / Short MP4s in the
// `videos` branch (served by /api/video at /videos/full/<name>.mp4), out of
// the main branch's history.
//
// Usage:  node tools/video/videos-branch.js [--days 14] [file.mp4 ...]
//
// Recreates `videos` as a single fresh commit (orphan) holding the given files
// plus the files already there whose name date (…-YYYY-MM-DD-…) is within the
// last --days days (default 14), then force-pushes it. Older videos drop out,
// so the branch never grows. The comms team authorized this branch and its
// weekly force-push (Dec 2026); never force-push any other branch.

"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const repo = path.resolve(__dirname, "..", "..");
const git = (args, opts) => execFileSync("git", args, Object.assign({ cwd: repo, encoding: "utf8" }, opts || {}));

const argv = process.argv.slice(2);
let days = 14;
const files = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--days") days = parseInt(argv[++i], 10);
  else files.push(path.resolve(argv[i]));
}
files.forEach((f) => {
  if (!/\.mp4$/.test(f) || !fs.existsSync(f)) throw new Error("Not an existing .mp4: " + f);
  if (fs.statSync(f).size > 4.4 * 1024 * 1024) throw new Error("Larger than 4.4 MB (the site cannot serve it): " + f);
});

const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
const dateOf = (name) => (/(\d{4}-\d{2}-\d{2})/.exec(name) || [])[1] || "";

// What the branch has now (if it exists).
let existing = [];
try {
  git(["fetch", "-q", "origin", "videos"]);
  existing = git(["ls-tree", "--name-only", "FETCH_HEAD"]).split("\n").filter((n) => /\.mp4$/.test(n));
} catch (e) { /* first run: no branch yet */ }

const work = fs.mkdtempSync(path.join(os.tmpdir(), "videos-branch-"));
const keep = existing.filter((n) => dateOf(n) >= cutoff && !files.some((f) => path.basename(f) === n));
keep.forEach((n) => fs.writeFileSync(path.join(work, n), execFileSync("git", ["show", "FETCH_HEAD:" + n], { cwd: repo, maxBuffer: 64 * 1024 * 1024 })));
files.forEach((f) => fs.copyFileSync(f, path.join(work, path.basename(f))));
fs.writeFileSync(path.join(work, "README.md"),
  "# videos — storage branch\n\nFull Reel / Short MP4s the Content Studio auto-publishes to Instagram and Facebook,\n" +
  "served at /videos/full/<name>.mp4 by api/video.js. Recreated weekly by\n" +
  "tools/video/videos-branch.js with only the last " + days + " days of videos. Never merge this branch.\n");

// One orphan commit, built with plumbing so the main checkout is untouched.
const env = Object.assign({}, process.env, { GIT_INDEX_FILE: path.join(work, ".index") });
const names = fs.readdirSync(work).filter((n) => n !== ".index");
names.forEach((n) => {
  const blob = git(["hash-object", "-w", path.join(work, n)]).trim();
  git(["update-index", "--add", "--cacheinfo", "100644," + blob + "," + n], { env });
});
const tree = git(["write-tree"], { env }).trim();
const commit = git(["commit-tree", tree, "-m", "videos: " + names.filter((n) => n.endsWith(".mp4")).join(", ")], { env }).trim();
git(["push", "-f", "origin", commit + ":refs/heads/videos"], { stdio: ["ignore", "inherit", "inherit"] });
fs.rmSync(work, { recursive: true, force: true });
console.log(JSON.stringify({ branch: "videos", commit, kept: keep, added: files.map((f) => path.basename(f)), dropped: existing.filter((n) => !keep.includes(n) && !files.some((f) => path.basename(f) === n)) }));
