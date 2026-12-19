import {MotionConfig} from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { Suspense, lazy, useEffect, useLayoutEffect } from "react";
import { HashRouter as Router, Link, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects'; // Creations
import Honors from './pages/Honors';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import ScrollToTopButton from './components/ScrollToTopButton';
import { useTheme } from './hooks/useTheme';

// Deep pages are split so the first screen does not wait for them.
const Research = lazy(() => import('./pages/Research'));
function LegacyStudyLink() {
  const { search } = useLocation();
  const hash = new URLSearchParams(search).has("state") ? "#encounter" : "#study";
  return <Navigate replace to={{ pathname: "/research", search, hash }} />;
}
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

const NotFound = () => (
  <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
    <div className="sheet max-w-md px-8 py-10 text-center">
      <p className="text-sm font-medium text-muted-foreground mb-3">404</p>
      <h1 className="font-serif text-4xl font-semibold mb-4">Page not found</h1>
      <p className="text-muted-foreground mb-8">That page is not part of this portfolio.</p>
      <Link to="/" className="btn btn-solid">Back to home</Link>
    </div>
  </div>
);

const RouteFallback = () => (
  <div className="min-h-screen bg-background" aria-busy="true">
    <p className="sr-only">Loading page</p>
  </div>
);

const PortfolioRoutes = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/research" element={<Research />} />
      <Route path="/research/rare-event-ranking" element={<LegacyStudyLink />} />
      <Route path="/research/photonic-flood-prediction" element={<Navigate replace to="/research#photonics" />} />
      <Route path="/research/quantum-assisted-assurance" element={<Navigate replace to="/research#proposal" />} />
      <Route path="/creations" element={<Projects />} />
      <Route path="/creations/:slug" element={<ProjectDetail />} />
      <Route path="/honors" element={<Honors />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

const SCROLL_KEY = "bm-scroll-positions";
const readPositions = () => {
  try { return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "{}"); } catch { return {}; }
};

/**
 * New navigation → top of page. Back/forward (POP) → restore the position the
 * visitor left, retrying briefly while lazy content lays out.
 */
const ScrollManager = () => {
  const location = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const key = `${location.key}:${location.pathname}`;
    const save = () => {
      const all = readPositions();
      all[key] = y;
      try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify(all)); } catch { /* storage unavailable */ }
    };
    let y=window.scrollY
    const capture=()=>{y=window.scrollY}
    window.addEventListener("scroll",capture,{passive:true})
    window.addEventListener("pagehide",save)
    return ()=>{save();window.removeEventListener("scroll",capture);window.removeEventListener("pagehide",save)}
  }, [location.key, location.pathname]);

  useLayoutEffect(() => {
    if (navType !== "POP") {
      window.scrollTo(0, 0);
      return undefined;
    }
    const target = readPositions()[`${location.key}:${location.pathname}`];
    if (target == null) { window.scrollTo(0, 0); return undefined; }
    let tries = 0;
    let id = 0;
    let cancelled = false;
    const stop = () => { cancelled = true; };
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    const attempt = () => {
      if (cancelled) return;
      window.scrollTo(0, target);
      if (Math.abs(window.scrollY - target) > 2 && tries++ < 30) id = window.setTimeout(attempt, 50);
    };
    attempt();
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [location.key, location.pathname, navType]);

  return null;
};

function ThemeSync() {
  useTheme();
  return null;
}

function App() {
  return (
    <MotionConfig reducedMotion="user"><Router>
      <ThemeSync />
      <ScrollManager />
      <PortfolioRoutes />
      <ScrollToTopButton />
      <Toaster />
    </Router></MotionConfig>
  )
}

export default App
