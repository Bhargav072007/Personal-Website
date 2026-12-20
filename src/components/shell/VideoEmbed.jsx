import { useState } from "react";
import { Play } from "lucide-react";

/** Click-to-load YouTube embed: no third-party request until the visitor asks. */
export default function VideoEmbed({ id, title, poster = "" }) {
  const [on, setOn] = useState(false);
  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-black">
        {on ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${title}`}
          >
            <img
              src={poster || `https://img.youtube.com/vi/${id}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover opacity-80"
              loading="lazy"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-lg group-hover:scale-105 transition-transform">
                <Play aria-hidden="true" className="h-4 w-4 fill-black" /> Play
              </span>
            </span>
          </button>
        )}
      </div>
      {on && (
        <div className="flex justify-between gap-3 mt-3 text-sm underline">
          <button type="button" onClick={() => setOn(false)}>
            Close video
          </button>
          <a
            href={`https://youtu.be/${id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch on YouTube ↗
          </a>
        </div>
      )}
    </div>
  );
}
