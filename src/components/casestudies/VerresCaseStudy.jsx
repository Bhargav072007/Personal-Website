import Section from "../shell/Section";
import EvidenceWalkthrough from "../verres/EvidenceWalkthrough";
import VerresArchitecture from "../verres/VerresArchitecture";
import VideoEmbed from "../shell/VideoEmbed";
import { VERRES_CHECKS } from "@/data/verres";
import { LINKS } from "@/data/site";

export default function VerresCaseStudy() {
  return (
    <>
      <Section id="question" eyebrow="The question" title="A citation can exist and still say something else" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            Most reference checkers stop at “does this paper exist?”. The harder question sits one level down: does the cited source
            actually support the sentence that cites it? A real paper can be cited for a claim it never makes. A DOI can point to a
            different article. A retracted study can keep collecting citations. AI writing tools can produce references that look
            plausible and lead nowhere.
          </p>
          <p>
            We built VerRes for the person about to submit: a student, an author or a lab checking a draft. It reads the paper the way a
            strict reviewer would and hands back findings that each link to the passage, record or notice behind them. When the evidence
            is not good enough to decide, it says <em>needs review</em> instead of guessing.
          </p>
        </div>
      </Section>

      <Section id="walkthrough" eyebrow="Try the evidence" title="Walk through the public sample" edge
        intro={
          <>
            Pick a finding to see the sentence from the draft, the source it cites, the excerpt VerRes retrieved, and the verdict with its
            reason. The draft is a test paper with problems planted on purpose. To review a new paper, use{" "}
            <a className="text-saffron underline underline-offset-4" href={LINKS.verresApp} target="_blank" rel="noopener noreferrer">verres.app</a>.
          </>
        }
      >
        <EvidenceWalkthrough />
      </Section>

      <Section id="how" eyebrow="How it works" title="From PDF to receipts" width="max-w-6xl">
        <div className="prose-editorial mb-10">
          <p>
            A paper enters as a PDF, a DOI or an arXiv ID. GROBID turns it into structured text with sentences, sections and a reference
            list, and each citation marker is tied to the sentence it supports. Every reference is then resolved against Crossref, OpenAlex
            and arXiv, and the metadata that comes back is compared with what the author wrote. That comparison is how the sample catches
            reference [5]: its DOI is real, but it resolves to a 2015 review titled “Deep learning”, not the cited paper.
          </p>
          <p>
            For references whose identity checks out, VerRes retrieves the best passage it can reach and asks a model to judge the
            citing sentence against it. The model's answer is only accepted if its quoted evidence matches the retrieved passage word for
            word. Abstract-only evidence can support a sentence, but it is never allowed to establish a severe finding. That rule is why
            the overstated Vaswani sentence in the sample comes back as needs review rather than not supported.
          </p>
        </div>
        <VerresArchitecture />
      </Section>

      <Section id="checks" eyebrow="What it checks" title="Six checks, one report" width="max-w-5xl">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {VERRES_CHECKS.map((c) => (
            <div key={c.name} className="border-t hairline pt-4">
              <dt className="font-semibold">{c.name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
          Checks as listed on Devpost and confirmed against the report schema in the repository (commit 76ca9c1).
        </p>
      </Section>

      <Section id="decisions" eyebrow="A decision that mattered" title="When VerRes asks for a human review" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            Early builds fell back silently: if a model call or a provider failed, a finding could quietly disappear or default to a
            comfortable label. The team replaced those fallbacks with diagnostics that name the reason for each needs-review outcome:
            reference identity not verified, abstract only, quote could not be matched, provider incomplete.
          </p>
          <p>The tradeoff is a report that is honest about its limits rather than one that looks complete:</p>
          <ul>
            <li><strong>Paywalled sources</strong> are often abstract-only, so claims about results deep in a paper usually need a person.</li>
            <li><strong>Sentences that cite several sources at once</strong> go to needs review, because the claim has not yet been split per citation.</li>
            <li><strong>Scanned PDFs</strong> are not OCR'd, so their text cannot be checked.</li>
            <li><strong>Accuracy:</strong> the team makes no accuracy claims yet. A human-labelled evaluation and a cross-vendor model comparison are next.</li>
          </ul>
        </div>
      </Section>

      <Section id="role" eyebrow="Who did what" title="Team and my role" width="max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="prose-editorial">
            <p>
              VerRes was built at HackPSU Fall 2026 for the Research Track by <strong>Bhargav Malluvajhula</strong> and{" "}
              <strong>Sachkirat Singh Pardesi</strong>.
            </p>
            <p>
              The repository's integration notes credit my partner with the ingestion, reference-resolution, source, verification and
              claim-graph implementations. I owned the backend core and integration (the API, job orchestration, streaming events,
              persistence and deployment) and the frontend report.
            </p>
            <p>
              No prize is listed on the Devpost page, so none is claimed here. Devpost records that the team reports about 850 automated
              tests; the public repository's Python suite alone contains 405 test functions at commit 76ca9c1.
            </p>
          </div>
          <div>
            <h3 className="eyebrow mb-3">Demo video</h3>
            <VideoEmbed id={LINKS.verresVideoId} title="VerRes demo" />
            <p className="mt-2 text-sm text-muted-foreground">The HackPSU demo, as embedded on Devpost.</p>
          </div>
        </div>
      </Section>

      <Section id="stack" eyebrow="Built with" title="Stack" width="max-w-5xl">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            ["Frontend", "Next.js, TypeScript, Tailwind, shadcn/ui, Motion, React Flow"],
            ["Backend", "Python, FastAPI, Pydantic v2, PostgreSQL 17, server-sent events"],
            ["Parsing", "GROBID, pdfplumber, pypdf"],
            ["Scholarly sources", "Crossref, OpenAlex, arXiv, PubMed, retraction notices"],
            ["Models", "OpenAI GPT-4.1-mini and GPT-4.1, Google Gemini"],
            ["Testing", "pytest, Playwright, axe, GitHub Actions"],
          ].map(([k, v]) => (
            <div key={k} className="border-t hairline pt-3">
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-1 text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
