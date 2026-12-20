import Section from "../shell/Section";
import VideoEmbed from "../shell/VideoEmbed";

const STEPS = [
  ["Prompt", "You", "Describe the graphic you want in plain words."],
  ["Generate and clean", "CriShirt", "An image model produces the design; background removal and cleanup make it print-ready."],
  ["Choose", "You", "Pick the design you like and the garment: T-shirt, hoodie, sweatshirt, crop top or long-sleeve tee."],
  ["Style suggestions", "CriShirt", "Recommendations for garment color, print contrast and fit of the design on the garment."],
  ["Preview and adjust", "You", "See the design on each garment and change color or garment before committing."],
  ["Cart", "You", "Add the finished piece to a cart-ready checkout flow."],
];

export default function CrishirtCaseStudy() {
  return (
    <>
      <Section id="flow" eyebrow="How it works" title="From a sentence to a garment" width="max-w-5xl"
        intro="CriShirt keeps the creative decisions with the person and automates the tedious parts: generation, cleanup and preview.">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map(([t, who, d], i) => (
            <li key={t} className="sheet p-5">
              <p className="flex items-baseline justify-between">
                <span className="font-serif text-2xl text-saffron">{i + 1}</span>
                <span className={`chip ${who === "You" ? "tone-warn" : "tone-neutral"}`}>{who === "You" ? "You decide" : "Automated"}</span>
              </p>
              <p className="mt-2 font-semibold">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="demo" eyebrow="Demo" title="See it end to end" edge width="max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <VideoEmbed id="aKtH_DBFaYA" title="CriShirt demo" poster="/assets/projects/crishirt.png" />
          <div className="prose-editorial">
            <p>The demo shows a prompt becoming a design and previewed across garments. My résumé lists YouCam APIs for design generation, virtual try-on and styling.</p>
            <p>CriShirt won at <strong>Summer Hackathon 2026</strong>.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
