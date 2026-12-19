// Compact pipeline diagram, written as an ordered list so it reads correctly
// without CSS. Dependencies verified in VerRes-HackPSU at 76ca9c1
// (api/app/ingest, resolve, sources, verify, review; providers.yaml).

const STAGES = [
  {
    n: "01",
    name: "Intake",
    what: "A PDF upload, a DOI or an arXiv ID. Identifiers are fetched as PDFs with a bounded download, then validated like uploads.",
    deps: "FastAPI · PostgreSQL job record",
    boundary: "server",
  },
  {
    n: "02",
    name: "Parse",
    what: "Sentences, sections, references and citation markers. The text layer is also scanned for tiny or white instruction-like text.",
    deps: "GROBID (TEI) · pdfplumber · pypdf",
    boundary: "server",
  },
  {
    n: "03",
    name: "Resolve references",
    what: "Each reference is looked up by DOI, arXiv ID or title, and the returned title and authors are compared with what the paper wrote.",
    deps: "Crossref · OpenAlex · arXiv · retraction notices",
    boundary: "public",
  },
  {
    n: "04",
    name: "Retrieve evidence",
    what: "The best available passage: full text where open, otherwise the abstract. Coverage is recorded on every passage.",
    deps: "arXiv · PubMed fallback for abstracts",
    boundary: "public",
  },
  {
    n: "05",
    name: "Check",
    what: "Existence, DOI match, retraction, claim support and hidden prompts. A model may only cite quotes that match the retrieved passage word for word.",
    deps: "OpenAI GPT-4.1 family · optional Gemini adjudicator",
    boundary: "model",
  },
  {
    n: "06",
    name: "Human review",
    what: "Every finding carries its receipt. Anything the evidence cannot settle is reported as needs review for a person to decide.",
    deps: "Next.js report · JSON / Markdown export",
    boundary: "person",
  },
];

const BOUNDARIES = {
  server: { label: "Stays on the VerRes server", cls: "border-foreground/40" },
  public: { label: "Reference metadata sent to public scholarly APIs", cls: "border-[hsl(var(--chart-2))]" },
  model: { label: "Claim sentences and source passages sent to the model provider", cls: "border-[hsl(var(--saffron))]" },
  person: { label: "Decided by a person", cls: "border-[hsl(var(--gold))] border-dashed" },
};

export default function VerresArchitecture() {
  return (
    <figure>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="VerRes pipeline, in order">
        {STAGES.map((s) => (
          <li key={s.n} className={`sheet border-l-4 p-5 ${BOUNDARIES[s.boundary].cls}`}>
            <p className="flex items-baseline gap-3">
              <span className="font-serif text-2xl text-saffron" aria-hidden="true">{s.n}</span>
              <span className="text-base font-semibold">{s.name}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">{s.what}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              <span className="font-semibold">Uses:</span> {s.deps}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              <span className="font-semibold">Data boundary:</span> {BOUNDARIES[s.boundary].label}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 max-w-3xl text-sm text-muted-foreground">
        Pipeline as implemented in the public repository. Provider calls have deadlines and circuit breakers. If a provider is down or
        a source is paywalled, that check returns check-incomplete or needs review with a named reason, and the rest of the job
        continues.
      </figcaption>
    </figure>
  );
}
