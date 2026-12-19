import { Moon, Sun, Palette, Check } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme";
const options = { turquoise: "#23c6ba", saffron: "#ff9237", cobalt: "#537aff" };
const html = document.documentElement;
try {
  const saved = localStorage.getItem("palette");
  html.dataset.palette = Object.hasOwn(options, saved) ? saved : "turquoise";
} catch {
  html.dataset.palette = "turquoise";
}
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [palette, set] = useState(html.dataset.palette);
  const [open, toggle] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (!box.current.contains(e.target)) toggle(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        toggle(false);
        box.current.querySelector("button").focus();
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  function choose(name) {
    html.dataset.palette = name;
    set(name);
    toggle(false);
    box.current.querySelector("button").focus();
    try {
      localStorage.setItem("palette", name);
    } catch {
      /* Storage can be disabled. */
    }
  }
  return (
    <>
      <div ref={box} className="palette">
        <button
          aria-label={"Color palette, " + palette}
          title="Color palette"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <Palette size={21} />
        </button>
        {open && (
          <div role="group" aria-label="Color palette">
            {Object.entries(options).map(([name, color]) => (
              <button
                key={name}
                aria-pressed={palette === name}
                onClick={() => choose(name)}
              >
                <i style={{ background: color }} />
                {name[0].toUpperCase() + name.slice(1)}
                {palette === name && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="glass glass-interactive p-2 rounded-full text-muted-foreground hover:text-foreground transition-colors duration-200"
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </>
  );
}
