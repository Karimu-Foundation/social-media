// Cross-platform rules: every Karimu post is created for Instagram, Facebook,
// LinkedIn and YouTube, each in its own format.
//
// The Instagram post is the base (its fields are the post's own fields). The
// other platforms live in `post.platforms[<name>]`, with the same keys as a
// language version plus their format (kformat, size, format, link) and their
// own `versions` for the other language. A platform version without `slides`
// reuses the Instagram slides; a video post reuses its `videos`.
//
// This file is the single source of the format table. It is used by
// /api/adapt-post (which writes the versions) and documented in
// knowledge/06-channel-playbooks.md ("Cross-platform set") and
// routines/weekly-posts.md. Change them together.

const PLATFORMS = ["Instagram", "Facebook", "LinkedIn", "YouTube"];

const SITE = "https://karimufoundation.org";

// How each platform writes its copy.
const COPY_RULES = {
  Facebook: `Facebook: up to 140 words, the longest narrative of the four, but not an essay.
Links work here: end with the destination URL ${SITE} (never "link in bio").
2–4 hashtags, or none. One CTA: follow / share / read / watch.
Audience: older Compassionate Contributors and community builders.`,
  LinkedIn: `LinkedIn: up to 150 words. The first two lines are the whole game: lead with
the number or the counter-intuitive claim, never "We are excited to share".
Professional tone: result + method (community-led, sustainability, cost
efficiency, governance). End with one question that invites discussion, then
the CTA. Include the link ${SITE}. 3–5 professional hashtags (e.g. #SocialImpact
#Philanthropy #InternationalDevelopment #Tanzania #NonProfit).`,
  YouTube: `YouTube: write for the YouTube audience and always ask viewers to subscribe.
For a video (Short): "title" is the video title, at most 60 characters, concrete,
numbers perform, no clickbait the video doesn't pay off; "copy" is the
description: 2–3 sentences, then ${SITE}, then a subscribe ask; hashtags: 3,
including #Shorts.
For an image (Community post): "copy" is the community-post text, up to 70
words, conversational, ending with a subscribe ask; 0–3 hashtags.`,
};

function isVideo(post) {
  return !!(post && (post.videos || post.kformat === "reel-cover"));
}

// The format a post takes on each platform, derived from its Instagram format.
// reuse: the platform version uses the Instagram slides (and videos) as-is.
// newSlide: the version needs one new slide in `size`, using one of `layouts`.
function planFor(post, platform) {
  const k = (post && post.kformat) || "carousel";
  const same = { kformat: post.kformat, size: post.size, reuse: true };
  if (platform === "Instagram") {
    if (isVideo(post)) return Object.assign({}, same, { format: "Reel" });
    return Object.assign({}, same, { format: post.format || "Post" });
  }
  if (platform === "Facebook") {
    if (isVideo(post)) return Object.assign({}, same, { format: "Reel" });
    if (k === "carousel") return Object.assign({}, same, { format: "Carousel (multi-image post)" });
    if (k === "story") return Object.assign({}, same, { format: "Story" });
    return Object.assign({}, same, { format: "Single image" });
  }
  if (platform === "LinkedIn") {
    if (isVideo(post)) return Object.assign({}, same, { format: "Native video" });
    if (k === "carousel") return Object.assign({}, same, { format: "Document carousel (PDF of the slides)" });
    return { kformat: "landscape", size: "landscape", format: "Single image (1200×628)", newSlide: true, layouts: ["photo-headline", "stat-card"] };
  }
  if (platform === "YouTube") {
    if (isVideo(post)) return Object.assign({}, same, { format: "Short" });
    return { kformat: "square", size: "square", format: "Community post (image)", newSlide: true, layouts: ["photo-headline", "stat-card", "quote", "news", "event", "award"] };
  }
  return null;
}

module.exports = { PLATFORMS, SITE, COPY_RULES, isVideo, planFor };
