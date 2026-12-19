import Signature from "./Signature";
import { Link } from "react-router-dom";
import { NAV_LINKS, PERSON } from "@/data/site";

export default function Footer() {
  return (
    <footer className="zari-edge border-t hairline bg-[hsl(var(--card))] pt-10 pb-8">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p className="font-serif text-2xl">
            <Signature />
            <span className="ml-3 text-base text-muted-foreground">
              {PERSON.name}
            </span>
          </p>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            {PERSON.intro}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a
              href={`mailto:${PERSON.email}`}
              className="underline underline-offset-4"
            >
              {PERSON.email}
            </a>
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={PERSON.resume}
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4"
            >
              Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
        © 2026 {PERSON.name} · A350 3D model by{" "}
        <a
          href="https://github.com/amvlab/aircraft-models"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          amvlab
        </a>
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          CC BY 4.0
        </a>{" "}
        (scaled and rendered as a pencil study). The illustration of Old Main at
        dusk was generated with AI from my campus photographs.
      </p>
    </footer>
  );
}
