import ReadingProgress from "./ReadingProgress";
import Flow from "@/studio/Flow";
import Navbar from "../Navbar";
import Footer from "../Footer";

/** Shared frame: skip link, primary nav, a single <main> landmark and footer. */
export default function PageShell({ children, className = "" }) {
  return (
    <div className="duskPage min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const m = document.getElementById("main");
          m?.focus();
          m?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <ReadingProgress />
      <main
        id="main"
        tabIndex={-1}
        className={`pt-16 outline-none lg:pt-20 ${className}`}
      >
        <Flow />
        {children}
      </main>
      <Footer />
    </div>
  );
}
