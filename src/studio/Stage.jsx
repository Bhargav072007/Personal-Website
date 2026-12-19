import { lazy, Suspense, useRef, useEffect, useState } from "react";
const Viewer = lazy(() => import("./Viewer"));
export function Stage({ project }) {
  const ref = useRef(null),
    [show, set] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className={"stageShell frame-" + project.id} ref={ref}>
      <Suspense
        fallback={<img className="fallback" src={project.gallery[0]} alt="" />}
      >
        {show && <Viewer key={project.id} project={project} />}
      </Suspense>
    </div>
  );
}
