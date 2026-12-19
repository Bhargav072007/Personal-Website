/** Update title and description for the current route (hash routing, client-side). */
export function setPageMeta(title, description) {
  if (typeof document === "undefined") return;
  document.title = title;
  if (description) {
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", description);
  }
}
