import { Link } from "react-router-dom";
import { Contrast, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, set] = useState(false);
  return (
    <header className="mast wrap">
      <Link className="monogram" to="/" aria-label="Bhargav Malluvajhula home">
        BM
      </Link>
      <nav className={open ? "expanded" : ""} onClick={() => set(false)}>
        <Link to="/creations">Work</Link>
        <Link to="/research">Research</Link>
        <Link to="/about">About</Link>
        <Link className="extra" to="/experience">
          Experience
        </Link>
        <Link className="extra" to="/honors">
          Honors
        </Link>
      </nav>
      <button
        aria-label={
          "Switch to " + (theme === "light" ? "dark" : "light") + " mode"
        }
        onClick={toggleTheme}
      >
        <Contrast size={22} />
      </button>
      <Link className="reach" to="/contact">
        Get in touch <ArrowUpRight size={21} />
      </Link>
      <button
        className="extra"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
