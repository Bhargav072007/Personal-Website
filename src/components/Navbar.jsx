import Signature from "./Signature";
import { useState, useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        nav.current?.querySelector("button[aria-expanded]")?.focus();
      }
    };
    const outside = (e) => {
      if (!nav.current?.contains(e.target)) setMobileOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (to) =>
    to === "/"
      ? location.pathname === "/"
      : location.pathname === to || location.pathname.startsWith(`${to}/`);

  const handleNavClick = (to, event) => {
    setMobileOpen(false);

    if (location.pathname === to) {
      event.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      ref={nav}
      aria-label="Primary"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`site-nav interlaceNav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen || location.pathname !== "/"
          ? "solid-nav"
          : "clear-nav"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            className="menuToggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? "Close" : "Menu"}
            {mobileOpen ? (
              <X size={22} />
            ) : (
              <svg width="32" height="14" aria-hidden="true">
                <path
                  stroke="currentColor"
                  strokeWidth="1.5"
                  d="M0 2h32M0 11h32"
                />
              </svg>
            )}
          </button>
          <Link
            to="/"
            onClick={(event) => handleNavClick("/", event)}
            className="font-serif text-xl font-semibold tracking-tight text-foreground"
          >
            <Signature />
            <span className="sr-only">Bhargav Malluvajhula, home</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/research"
              className="researchJump"
              onClick={(event) => handleNavClick("/research", event)}
            >
              Research
            </Link>
            <ThemeToggle
              onOpen={() => setMobileOpen(false)}
              menuOpen={mobileOpen}
            />

            <Link to="/contact" className="contactJump">
              Contact <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-menu"
            className="interlaceMenu overflow-hidden"
          >
            <div className="px-6 py-4">
              {NAV_LINKS.filter(
                (l) => location.pathname !== "/" || l.to !== "/",
              ).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={(event) => handleNavClick(link.to, event)}
                  className={`block w-full text-left text-sm font-medium py-2 transition-colors ${
                    isActive(link.to)
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
