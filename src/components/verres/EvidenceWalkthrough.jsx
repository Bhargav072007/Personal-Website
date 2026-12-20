import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import { VERRES_FINDINGS, VERRES_SAMPLE, VERDICT_STYLES } from "@/data/verres";

const toneClass = (key) => `tone-${(VERDICT_STYLES[key] || VERDICT_STYLES.UNKNOWN).tone}`;
const labelFor = (key) => (VERDICT_STYLES[key] || { label: key }).label;

const desktop = window.matchMedia("(min-width: 1024px)");
function listen(callback) {
  desktop.addEventListener("change", callback);
  return () => desktop.removeEventListener("change", callback);
}

function Verdict({ value }) {
  return <span className={`chip ${toneClass(value)}`}>{labelFor(value)}</span>;
}

/**
 * Evidence walkthrough over the public VerRes sample report. Static data only:
 * nothing is uploaded, no model runs. Tabs pattern: arrow keys move between
 * findings, Home/End jump, the panel updates in place.
 */
export default function EvidenceWalkthrough() {
  const [active, setActive] = useState(0);
  const vertical = useSyncExternalStore(listen, () => desktop.matches);
  const tabs = useRef([]);
  const finding = VERRES_FINDINGS[active];

  const onKeyDown = (e) => {
    const last = VERRES_FINDINGS.length - 1;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="sheet overflow-hidden">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b hairline px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="eyebrow">Saved sample report</p>
          <p className="mt-1 font-serif text-lg leading-snug break-anywhere">“{VERRES_SAMPLE.title}”</p>
          <p className="mt-1 text-sm text-muted-foreground">{VERRES_SAMPLE.note}</p>
        </div>
        <a
          href={VERRES_SAMPLE.reportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-saffron underline underline-offset-4"
        >
          Full sample on verres.app <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label="Findings in the sample report"
          aria-orientation={vertical ? "vertical" : "horizontal"}
          onKeyDown={onKeyDown}
          className="flex min-w-0 snap-x snap-mandatory gap-0 overflow-x-auto border-b hairline lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r"
        >
          {VERRES_FINDINGS.map((f, i) => {
            const selected = i === active;
            const chip = f.kind === "hidden" ? "HIDDEN_TEXT" : f.existence?.status !== "VERIFIED" ? f.existence?.status : f.verdict;
            return (
              <button
                key={f.id}
                ref={(el) => (tabs.current[i] = el)}
                role="tab"
                type="button"
                id={`finding-tab-${f.id}`}
                aria-selected={selected}
                aria-controls="finding-panel"
                tabIndex={selected ? 0 : -1}
                onClick={(event) => {
                  setActive(i);
                  if (!vertical) event.currentTarget.scrollIntoView({ inline: "start", block: "nearest" });
                }}
                className={`min-w-0 w-[min(85%,18rem)] lg:w-auto snap-start shrink-0 border-l-2 px-3 sm:px-5 py-4 text-left transition-colors ${
                  selected ? "border-l-[hsl(var(--saffron))] bg-[hsl(var(--saffron)/0.07)]" : "border-l-transparent hover:bg-foreground/[0.04]"
                }`}
              >
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {f.marker} · {f.section}
                  </span>
                  <Verdict value={chip} />
                </span>
                <span className="mt-2 block text-sm leading-snug text-foreground line-clamp-2">{f.claim}</span>
              </button>
            );
          })}
        </div>

        <div key={finding.id} id="finding-panel" role="tabpanel" aria-labelledby={`finding-tab-${finding.id}`} aria-live="polite" className="min-w-0 p-5 sm:p-6 lg:p-8">
          <div className="grid gap-6 xl:grid-cols-3">
            <div className="min-w-0">
              <h4 className="eyebrow mb-2">1 · Manuscript sentence</h4>
              <blockquote className="border-l-2 border-foreground/30 pl-4 font-serif text-lg leading-relaxed break-anywhere">
                {finding.claim}
              </blockquote>
              <p className="mt-3 text-xs text-muted-foreground">Section: {finding.section}</p>
            </div>

            <div className="min-w-0">
              <h4 className="eyebrow mb-2">2 · Cited source</h4>
              <p className="text-sm leading-relaxed break-anywhere">{finding.reference}</p>
              {finding.existence && (
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="inline font-semibold">Exists: </dt>
                    <dd className="inline">
                      <Verdict value={finding.existence.status} /> <span className="text-muted-foreground">{finding.existence.reason}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Retraction: </dt>
                    <dd className="inline">
                      <Verdict value={finding.retraction.status} /> <span className="text-muted-foreground">{finding.retraction.reason}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Evidence available: </dt>
                    <dd className="inline text-muted-foreground">{finding.evidenceLevel}</dd>
                  </div>
                </dl>
              )}
              {finding.quote ? (
                <figure className="mt-4">
                  <blockquote className="rounded-sm bg-[hsl(var(--gold)/0.12)] p-3 text-sm leading-relaxed break-anywhere">“{finding.quote}”</blockquote>
                  <figcaption className="mt-1 text-xs text-muted-foreground">
                    Supporting excerpt retrieved from the source abstract{finding.quoteNote ? `. ${finding.quoteNote}` : "."}
                  </figcaption>
                </figure>
              ) : (
                <p className="mt-4 text-sm italic text-muted-foreground">No verified excerpt. VerRes shows none rather than paraphrasing.</p>
              )}
            </div>

            <div className="min-w-0">
              <h4 className="eyebrow mb-2">3 · Verdict and reason</h4>
              <p>
                <Verdict value={finding.verdict} />
              </p>
              {finding.mismatch.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">Flags: {finding.mismatch.join(", ")}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed">{finding.reason}</p>
              {finding.sourceUrl && (
                <a
                  href={finding.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-saffron underline underline-offset-4 break-anywhere"
                >
                  Open the source <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
          <p className="mt-6 border-t hairline pt-4 text-xs text-muted-foreground">
            Finding {active + 1} of {VERRES_FINDINGS.length}. Use the arrow keys to move between findings. Data from VerRes pipeline{" "}
            {VERRES_SAMPLE.pipelineVersion} (commit {VERRES_SAMPLE.gitSha}), run on {VERRES_SAMPLE.runDate}. This page replays that saved
            result; it does not analyze anything.
          </p>
        </div>
      </div>
    </div>
  );
}
