// Random endings avoid 0/o and 1/l so they can be read aloud.
const ALPHABET = "abcdefghijkmnpqrstuvwxyz23456789";
const RESERVED = ["auth", "dashboard", "link", "assets"];

export function randomSlug(length = 7) {
  const limit = 256 - (256 % ALPHABET.length);
  let slug = "";
  while (slug.length < length) {
    for (const byte of crypto.getRandomValues(new Uint8Array(length))) {
      if (byte < limit && slug.length < length) slug += ALPHABET[byte % ALPHABET.length];
    }
  }
  return slug;
}

// Returns a web address with its scheme, or null when it isn't one.
export function normaliseUrl(input) {
  const text = String(input ?? "").trim();
  if (!text) return null;
  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(text) && !/^[^/:]+:\d+(\/|$)/.test(text);
  try {
    const url = new URL(hasScheme ? text : `https://${text}`);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (!url.hostname.includes(".")) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function customSlugError(slug) {
  if (!slug) return null;
  if (!/^[A-Za-z0-9_-]{3,32}$/.test(slug)) return "Use 3 to 32 letters, numbers, - or _";
  if (RESERVED.includes(slug.toLowerCase())) return "That ending is reserved";
  return null;
}

export const slugOf = (link) => link?.custom_url || link?.short_url || "";
export const shortLink = (link, origin = window.location.origin) => `${origin}/${slugOf(link)}`;
export const withoutScheme = (url) => url.replace(/^https?:\/\//, "");

// [{city: "Delhi"}, ...] -> [["Delhi", 2], ...], most first
export function countBy(rows, key) {
  const counts = new Map();
  for (const row of rows ?? []) {
    const name = row[key] || "Unknown";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
}
