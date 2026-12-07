// Helpers shared by /api/translate-post and /api/adapt-post: separate a
// Karimu post's words from its design and photos.

// Keys whose values are design or asset data, never words.
const FIXED_KEYS = new Set([
  "layout", "theme", "size", "color", "icon", "badgeIcon", "highlightColor", "calloutColor", "valueColor", "footerIcon",
  "photoId", "photoFile", "photoCredit", "photoPosition",
  "beforePhotoId", "beforePhotoFile", "beforePhotoCredit",
  "afterPhotoId", "afterPhotoFile", "afterPhotoCredit",
]);

// Overlay translated strings onto the source structure. Only strings that
// exist in the source, at the same path, are taken from the translation.
function overlay(src, tr) {
  if (Array.isArray(src)) {
    return src.map((v, i) => overlay(v, Array.isArray(tr) ? tr[i] : undefined));
  }
  if (src && typeof src === "object") {
    const out = {};
    Object.keys(src).forEach((k) => {
      out[k] = FIXED_KEYS.has(k) ? src[k] : overlay(src[k], tr && typeof tr === "object" ? tr[k] : undefined);
    });
    return out;
  }
  if (typeof src === "string") {
    return typeof tr === "string" && tr.trim() ? tr : src;
  }
  return src;
}

// Strip photo files (data URLs can be huge) and fixed keys before sending.
function textOnly(v) {
  if (Array.isArray(v)) return v.map(textOnly);
  if (v && typeof v === "object") {
    const out = {};
    Object.keys(v).forEach((k) => { if (!FIXED_KEYS.has(k) || k === "layout") out[k] = textOnly(v[k]); });
    return out;
  }
  return v;
}

module.exports = { FIXED_KEYS, overlay, textOnly };
