import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
export default function ReadingProgress() {
  const { pathname } = useLocation();
  const rail = useRef(null);
  const [chapters, load] = useState([]);
  const [current, mark] = useState("");
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const seen = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("entered");
          observer.unobserve(e.target);
        }),
      { rootMargin: "0px 0px 4% 0px" },
    );
    let parts = [],
      frame = 0;
    const update = () => {
      frame = 0;
      if (rail.current)
        rail.current.style.transform =
          "scaleX(" +
          Math.min(
            1,
            scrollY /
              Math.max(1, document.documentElement.scrollHeight - innerHeight),
          ) +
          ")";
      const focused = parts
        .filter((p) => p.getBoundingClientRect().top < innerHeight * 0.38)
        .at(-1);
      mark(focused?.id || "");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const scan = () => {
      main
        .querySelectorAll("section>div>header,.intervals,article .sheet,.trace")
        .forEach((el) => {
          if (seen.has(el)) return;
          seen.add(el);
          if (el.tagName === "HEADER") el.classList.add("reveal");
          observer.observe(el);
        });
      const next = Array.from(
        main.querySelectorAll("article section[id]"),
      ).filter((el) => el.querySelector("h2"));
      if (parts.length !== next.length || parts[0] !== next[0]) {
        parts = next;
        load(
          parts.map((el) => ({
            id: el.id,
            title: el.querySelector("h2").textContent,
          })),
        );
      }
      schedule();
    };
    const mutation = new MutationObserver((changes) => {
      if (
        changes.some((change) =>
          Array.from(change.addedNodes).some((node) => node.nodeType === 1),
        )
      )
        scan();
    });
    mutation.observe(main, { childList: true, subtree: true });
    scan();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      mutation.disconnect();
      observer.disconnect();
      removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return (
    <>
      <div ref={rail} className="reading-line" aria-hidden="true" />
      {chapters.length > 1 && (
        <nav aria-label="Article sections" className="chapterNav">
          {chapters.map(({ id, title }) => (
            <button
              key={id}
              aria-label={title}
              aria-current={id === current ? "location" : undefined}
              onClick={() =>
                document
                  .getElementById(id)
                  ?.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  })
              }
            >
              <span>{title}</span>
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
