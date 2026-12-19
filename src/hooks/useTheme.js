import { useEffect, useState, useSyncExternalStore } from "react";

export const BRAND_THEMES = [
  { id: "light", label: "Light Mode" },
  { id: "dark", label: "Dark Mode" },
];

const KEY = "brand-theme";
const listeners = new Set();

const stored = () => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dark" || v === "light" ? v : null;
  } catch {
    return null;
  }
};
const systemTheme = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

let current =
  typeof window === "undefined" ? "light" : stored() || systemTheme();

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

function set(theme, persist) {
  current = theme;
  apply(theme);
  if (persist) {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/**
 * First visit follows the system preference; a manual choice is persisted and
 * wins afterwards. index.html applies the same rule before paint (no flash).
 */
export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    () => current,
    () => "light",
  );
  const [, force] = useState(0);

  useEffect(() => {
    apply(current);
    const m = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!stored()) set(systemTheme(), false);
    };
    m?.addEventListener?.("change", onChange);
    return () => m?.removeEventListener?.("change", onChange);
  }, []);

  const setTheme = (t) => {
    set(t === "dark" ? "dark" : "light", true);
    force((n) => n + 1);
  };
  const toggleTheme = () => setTheme(current === "dark" ? "light" : "dark");
  const activeTheme =
    BRAND_THEMES.find((item) => item.id === theme) || BRAND_THEMES[0];

  return { theme, activeTheme, setTheme, toggleTheme, themes: BRAND_THEMES };
}
