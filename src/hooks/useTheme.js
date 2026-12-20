import { dusk } from "../edition";
import { useEffect, useSyncExternalStore } from "react";

export const BRAND_THEMES = dusk ? [{ id: "dark", label: "Dark Mode" }] : [
  { id: "light", label: "Light Mode" },
  { id: "dark", label: "Dark Mode" },
];

const KEY = "brand-theme-classic";
const listeners = new Set();

const stored = () => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dark" || v === "light" ? v : null;
  } catch {
    return null;
  }
};
// Match the inline bootstrap in index.html, including direct research links.
let current = dusk ? "dark" : stored() || "light";

function apply(theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.brandTheme = theme;
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta)
    meta.setAttribute(
      "content",
      getComputedStyle(document.body).backgroundColor,
    );
}

function set(theme) {
  if (dusk) return;
  current = theme;
  apply(theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* Storage may be disabled. */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    () => current,
    () => current,
  );
  useEffect(() => apply(current), []);
  const setTheme = (t) => set(t === "dark" ? "dark" : "light");
  const toggleTheme = () => setTheme(current === "dark" ? "light" : "dark");
  const activeTheme =
    BRAND_THEMES.find((item) => item.id === theme) || BRAND_THEMES[0];

  return { theme, activeTheme, setTheme, toggleTheme, themes: BRAND_THEMES };
}
