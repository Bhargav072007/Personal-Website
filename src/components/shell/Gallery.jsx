import { useState, useRef } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

/** Accessible gallery: buttons, thumbnails, counter. No drag required. */
export default function Gallery({ images, title, captions = [] }) {
  const [i, setI] = useState(0);
  const viewer = useRef(null);
  if (!images?.length) return null;
  const n = images.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  return (
    <figure
      aria-roledescription="carousel"
      aria-label={`${title} gallery`}
      className="min-w-0"
    >
      <div className="relative overflow-hidden rounded-md bg-[hsl(var(--muted))]">
        <img
          key={images[i]}
          src={images[i]}
          alt={captions[i] || `${title}, image ${i + 1} of ${n}`}
          className="mx-auto aspect-[16/10] w-full object-contain"
          loading={i === 0 ? "eager" : "lazy"}
          width="1280"
          height="800"
        />
        <button
          aria-label="Expand image"
          className="absolute top-3 right-3 rounded-full bg-background/90 p-3"
          onClick={() => viewer.current?.showModal()}
        >
          <Maximize2 size={18} />
        </button>
        <dialog
          className="galleryViewer"
          aria-label={title + " gallery"}
          ref={viewer}
          onClick={(e) => {
            if (e.target === viewer.current) viewer.current.close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <button
            aria-label="Close enlarged image"
            className="absolute right-4 top-4"
            onClick={() => viewer.current.close()}
          >
            <X />
          </button>
          <img
            key={i}
            src={images[i]}
            alt={captions[i] || title}
            loading="lazy"
          />
          <div>
            {n > 1 && (
              <button
                aria-label="Previous enlarged image"
                onClick={() => go(-1)}
              >
                <ChevronLeft />
              </button>
            )}
            <span aria-live="polite">
              {i + 1} / {n}
            </span>
            {n > 1 && (
              <button aria-label="Next enlarged image" onClick={() => go(1)}>
                <ChevronRight />
              </button>
            )}
          </div>
        </dialog>
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2 text-foreground shadow"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2 text-foreground shadow"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span aria-live="polite">
          {captions[i] || `Image ${i + 1} of ${n}`}
        </span>
        {n > 1 && (
          <span className="flex flex-wrap gap-1.5">
            {images.map((src, k) => (
              <button
                key={src}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show image ${k + 1}`}
                aria-current={k === i}
                className={`h-10 w-14 overflow-hidden rounded-sm border-2 ${k === i ? "border-[hsl(var(--saffron))]" : "border-transparent opacity-70"}`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
