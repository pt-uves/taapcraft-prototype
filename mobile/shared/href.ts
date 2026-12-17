const dec = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } }; // "10% off" is not valid encoding
const enc = (s: string) => encodeURIComponent(dec(s));
/** Makes a readable link safe. "&" only starts a new parameter when "name=" follows, so "Events & catering" stays whole. */
export function safeHref(href: string) {
  const at = href.indexOf("?"), path = (at < 0 ? href : href.slice(0, at)).split("/").map(enc).join("/");
  if (at < 0) return path;
  return path + "?" + href.slice(at + 1).split(/&(?=\w+=)/).map((kv) => { const i = kv.indexOf("="); return i < 0 ? kv : `${kv.slice(0, i)}=${enc(kv.slice(i + 1))}`; }).join("&");
}
