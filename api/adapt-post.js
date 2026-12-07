// /api/adapt-post — Vercel serverless function (Node runtime)
//
// Takes one Karimu post (the Instagram base, with its language versions) and
// returns its version for another platform: Facebook, LinkedIn or YouTube,
// in that platform's format (lib/platforms.js) and in every language the post
// already has. One platform per call so each stays well under 60s; the
// browser calls the three platforms in parallel.
//
// The format is decided here, not by the model: Facebook (and a LinkedIn
// document carousel, and every video) reuse the Instagram slides; a LinkedIn
// single image (1200×628) or a YouTube Community post (1080×1080) gets one
// new slide whose photo is copied from the Instagram post server-side. The
// model only writes words, from the facts already in the post.

const { callClaude, parseJSON } = require("../lib/anthropic");
const { overlay, textOnly } = require("../lib/post-text");
const { COPY_RULES, SITE, planFor, isVideo } = require("../lib/platforms");

const LANG_NAME = { "pt-BR": "Brazilian Portuguese", "en-US": "US English" };

// The first photo on the Instagram slides (the new slide reuses it).
function firstPhoto(slides) {
  for (const s of slides || []) {
    if (s && (s.photoFile || s.photoBrief)) {
      const out = {};
      ["photoFile", "photoBrief", "photoPosition", "photoId", "photoCredit"].forEach((k) => { if (s[k]) out[k] = s[k]; });
      return out;
    }
  }
  return null;
}

// Clean a model-written slide: allowed layout, no design keys from the model,
// the Instagram photo, a highlight that really is in the title.
function buildSlide(raw, plan, photo, theme) {
  const s = Object.assign({}, raw && typeof raw === "object" ? raw : {});
  ["photoFile", "photoId", "photoCredit", "photoPosition", "size", "beforePhotoFile", "afterPhotoFile"].forEach((k) => delete s[k]);
  if (!plan.layouts.includes(s.layout)) s.layout = plan.layouts[0];
  if (s.layout === "photo-headline" || s.layout === "quote" || s.layout === "news" || s.layout === "event") {
    if (photo) Object.assign(s, photo);
  } else {
    delete s.photoBrief;
  }
  s.theme = theme || s.theme || (s.layout === "stat-card" ? "blue" : "navy");
  if (s.highlight && !(typeof s.title === "string" && s.title.includes(s.highlight))) delete s.highlight;
  return s;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Use POST." });
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  const { post, platform } = body || {};
  if (!post || !Array.isArray(post.slides) || !COPY_RULES[platform]) {
    res.status(400).json({ error: "Send { post, platform } with a Karimu post and platform = 'Facebook', 'LinkedIn' or 'YouTube'." });
    return;
  }

  const plan = planFor(post, platform);
  const base = post.language === "pt-BR" ? "pt-BR" : "en-US";
  const langs = [base].concat(Object.keys(post.versions || {}).filter((l) => LANG_NAME[l] && l !== base));

  // The source, per language, words only.
  const source = {};
  langs.forEach((l) => {
    const v = l === base ? post : Object.assign({}, post, post.versions[l]);
    source[l] = {
      title: v.title || "", copy: v.copy || "", cta: v.cta || "",
      hashtags: Array.isArray(v.hashtags) ? v.hashtags : [], altText: v.altText || "",
      slides: textOnly(v.slides || post.slides),
    };
  });

  const slideAsk = plan.newSlide ? `
Also write "slide": ONE ${plan.size === "landscape" ? "1200×628 LinkedIn image" : "1080×1080 YouTube Community image"}
that carries the post's single strongest idea, using one of these layouts:
${plan.layouts.join(", ")}.
- photo-headline: { layout, badge (≤2 words), eyebrow (≤4 words), title (≤10 words, two short sentences), highlight (exact substring of title), subtitle (≤20 words) }
- stat-card: { layout, eyebrow, value (≤8 characters, copied exactly from the post), label (≤10 words), note (≤20 words), source (short) }
${plan.layouts.includes("quote") ? "- quote: { layout, eyebrow, quote (verbatim from the post only), name, role }\n- news: { layout, tag, date, title, highlight, body (≤25 words) }\n- event: { layout, eyebrow, title, highlight, dateTop, dateMain, dateBottom, details: [{icon, text}] (≤3), cta }\n- award: { layout, eyebrow, year, title, highlight, sub }" : ""}
The photo is added automatically from the Instagram post; do not describe it.
Use the same layout and the same figures in every language.` : `
The ${platform} version reuses the Instagram ${isVideo(post) ? "video" : "slides"} as they are: write words only, no "slide".`;

  const system = `You adapt social media posts for Karimu International Help Foundation, a
community-led nonprofit in Tanzania (wards: Ayalagaya, Arri, Dabil), from
Instagram to ${platform}. The ${platform} format is: ${plan.format}.

${COPY_RULES[platform]}
${slideAsk}

Return ONLY a JSON object, one key per language (${langs.join(", ")}), each:
{ "title": string, "copy": string, "cta": string, "hashtags": string[], "altText": string${plan.newSlide ? ', "slide": object' : ""} }
No prose, no markdown fences.

Rules (non-negotiable):
- Same story, same facts. Use only facts, names, places, dates and figures that
  are in the source post. Never add a new number, name, quote or claim.
- Copy every figure exactly: same digits, decimals and qualifiers ("almost",
  "over", "~"). Never round. Portuguese changes the format only (79,59% ·
  1.058.527,97 · US$ 1), never the value.
- Never adapt by copying the Instagram caption: rewrite hook, length and CTA
  for ${platform}. Each language is a faithful version of the other.
- Dignity, never rescue: no "saved / rescued / poor helpless"; the community
  is the subject of its sentences.
- CTAs are follow / subscribe / share / read / watch, never "donate", unless
  the source post is itself a fundraising post.
- A quote is a real person's words: keep it verbatim (faithfully translated in
  Portuguese) or leave it out.
- Keep "[VERIFY: ...]" and "ASSET NEEDED" markers.
- Never combine a child's full name + school + location.
- US English for en-US; Brazilian Portuguese for pt-BR; place and school names
  stay as they are.
- "altText" describes the image(s) the ${platform} version shows.`;

  let text;
  try {
    text = await callClaude({ system, user: JSON.stringify(source), maxTokens: 8000 });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
    return;
  }
  let out;
  try {
    out = parseJSON(text);
  } catch (e) {
    res.status(502).json({ error: "Could not parse the adaptation as JSON.", raw: text });
    return;
  }

  const photo = firstPhoto(post.slides);
  // The theme of the new slide follows the first language's choice.
  let theme = null;
  const words = (l) => {
    const o = (out && out[l]) || {};
    const src = source[l];
    const v = {
      title: typeof o.title === "string" && o.title ? o.title : src.title,
      copy: typeof o.copy === "string" && o.copy ? o.copy : src.copy,
      cta: typeof o.cta === "string" && o.cta ? o.cta : src.cta,
      hashtags: Array.isArray(o.hashtags) ? o.hashtags : src.hashtags,
      altText: typeof o.altText === "string" && o.altText ? o.altText : src.altText,
    };
    if (plan.newSlide) {
      const s = buildSlide(o.slide, plan, photo, theme);
      theme = s.theme;
      v.slides = [s];
    }
    return v;
  };

  const variant = Object.assign({ kformat: plan.kformat, size: plan.size, format: plan.format, link: SITE }, words(base));
  // When the version reuses the Instagram slides, it has no `slides` of its
  // own and the app falls back to the Instagram ones (per language).
  if (!plan.newSlide) delete variant.slides;
  variant.versions = {};
  langs.filter((l) => l !== base).forEach((l) => {
    const v = words(l);
    // Same design in every language: overlay the words onto the base slide.
    if (plan.newSlide && variant.slides) v.slides = overlay(variant.slides, v.slides);
    variant.versions[l] = v;
  });
  variant.adaptedAt = new Date().toISOString();

  res.status(200).json({ platform, variant });
};
