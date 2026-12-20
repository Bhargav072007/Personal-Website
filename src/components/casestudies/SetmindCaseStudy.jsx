import Section from "../shell/Section";
import SetmindTransition from "./SetmindTransition";
import VideoEmbed from "../shell/VideoEmbed";

const FLOW = [
  ["Before the gig: Set Plan", "Generates a five-phase energy arc with BPM ranges, energy targets, example tracks and emergency pivots for when the room doesn't cooperate."],
  ["Load: Library", "Searches the iTunes catalog and loads preview-ready tracks onto Deck A or B."],
  ["Perform: Decks", "Dual decks with waveforms, BPM sync, pitch and key control, 3-band EQ, effects, hot cues, loops, tap tempo and a 16-bar phrase indicator."],
  ["Read the room: Crowd AI", "The DJ describes the floor in words. SETMIND returns a crowd read, a momentum score, a directive (push, hold, pivot or pull back), the next three tracks with BPM and key, and a transition cue."],
  ["Transition: AI Mixer", "When armed, it waits until tempo, key and phrase timing line up, then executes the blend. A local fallback planner keeps the mix running if the AI service drops."],
];

export default function SetmindCaseStudy() {
  return (
    <>
      <Section id="problem" eyebrow="Who needed it" title="The decisions that matter happen in seconds" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            A DJ reads the floor, picks a harmonically compatible next track and lands the blend on a downbeat, often in under a minute and
            under pressure. SETMIND is a browser DJ workstation with an AI co-pilot for those calls. It is built to assist the DJ's taste,
            not replace it.
          </p>
          <p>
            One distinction matters for accuracy: crowd input today is the DJ's own description of the room, typed into Crowd AI. SETMIND
            does not watch the crowd through a camera or microphone.
          </p>
        </div>
      </Section>
      <Section id="flow" eyebrow="Workflow" title="From set preparation to the hand-off" edge width="max-w-5xl">
        <ol className="space-y-5">
          {FLOW.map(([t, d], i) => (
            <li key={t} className="grid gap-2 border-t hairline pt-4 sm:grid-cols-[3rem_14rem_1fr]">
              <span className="font-serif text-2xl text-saffron" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-semibold">{t}</span>
              <span className="text-[15px] leading-relaxed text-muted-foreground">{d}</span>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="transition" eyebrow="A transition, step by step" title="Tempo, key and phrase timing" width="max-w-5xl">
        <SetmindTransition />
      </Section>
      <Section id="build" eyebrow="How it was built" title="Stack, demo and recognition" edge width="max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="prose-editorial">
            <p>React and Vite frontend with the Web Audio API; Node.js and Express backend. The repository contains model adapters for both Google Gemini and NVIDIA Nemotron (served through Crusoe Cloud for the hackathon build).</p>
            <p>SETMIND won at <strong>Hoobit Hacks 2026</strong>.</p>
            <p>Built by Bhargav Malluvajhula under the karaoke.vision banner.</p>
          </div>
          <div>
            <VideoEmbed id="v4fAETmxMKs" title="SETMIND demo" poster="/assets/projects/setmind.png" />
            <p className="mt-2 text-sm text-muted-foreground">Hackathon demo.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
