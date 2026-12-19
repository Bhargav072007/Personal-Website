/** Editorial section with an optional eyebrow, serif heading and intro. */
export default function Section({ id = undefined, eyebrow = null, title = null, intro = null, children = null, className = "", width = "max-w-6xl", edge = false }) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`chapter ${edge ? "zari-edge " : ""}py-16 lg:py-24 ${className}`}>
      <div className={`mx-auto ${width} px-5 sm:px-6 lg:px-8`}>
        {(eyebrow || title) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && (
              <h2 id={headingId} className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
            )}
            {intro && <div className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
