function requiresDusk(hash) {
  return /^#\/(research(?:[/?#]|$)|creations\/.)/.test(hash);
}
const url = new URL(location.href);
export const dusk =
  requiresDusk(url.hash) || url.searchParams.get("mode") === "dusk";
export function switchEdition() {
  const next = new URL(location.href);
  next.searchParams.set("mode", dusk ? "classic" : "dusk");
  if (dusk && requiresDusk(next.hash))
    next.hash = next.hash.startsWith("#/creations/") ? "/creations" : "/";
  return next.href;
}

if (dusk) document.documentElement.dataset.palette = "dusk";
