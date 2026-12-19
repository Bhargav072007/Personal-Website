import { useState, useEffect } from "react";

// Labeled example of the AI Mixer's three checks (BPM gap, Camelot key
// compatibility, phrase timing). Values are illustrative, not captured from a set.
const A = { name: "Deck A", bpm: 124, key: "8A" };
const B = { name: "Deck B", bpm: 126, key: "9A" };

export default function SetmindTransition() {
  const [beat, setBeat] = useState(8); // position in a 32-beat window, 1–32
  const [playing,play]=useState(false);
  const start = 17; // next phrase downbeat (16 beats per phrase)
  const len = 15; // 16 beat markers, 15 intervals between first and last
  const progress = Math.min(1, Math.max(0, (beat - start) / len));
  const fader = Math.round(progress * 100);
  const tempo = (A.bpm + (B.bpm - A.bpm) * progress).toFixed(1);
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>{if(beat===32)play(false);else setBeat(beat+1)},60000/Number(tempo))
    return ()=>clearTimeout(timer)
  },[playing,beat,tempo])
  const phase = beat < start ? `Waiting for the downbeat at beat ${start} (bar 1 of the next 16-beat phrase)` : progress < 1 ? "Ramping the crossfader and nudging pitch" : "Hand-off complete: Deck B carries the room";

  return (
    <figure className="sheet p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border-t hairline pt-3"><p className="eyebrow">BPM gap</p><p className="mt-1 text-lg font-semibold">{A.bpm} → {B.bpm} (+{B.bpm - A.bpm})</p><p className="text-xs text-muted-foreground">Small enough to beatmatch with a pitch nudge.</p></div>
        <div className="border-t hairline pt-3"><p className="eyebrow">Key</p><p className="mt-1 text-lg font-semibold">{A.key} → {B.key}</p><p className="text-xs text-muted-foreground">Adjacent on the Camelot wheel, so the blend stays harmonic.</p></div>
        <div className="border-t hairline pt-3"><p className="eyebrow">Phrase</p><p className="mt-1 text-lg font-semibold">Beat {beat} of 32</p><p className="text-xs text-muted-foreground">Transitions start on a phrase downbeat, not mid-phrase.</p></div>
      </div>

      <svg viewBox="0 0 320 70" className="mt-6 h-auto w-full" aria-hidden="true">
        {Array.from({ length: 32 }, (_, i) => (
          <rect key={i} x={i * 10} y={i % 16 === 0 ? 0 : i % 4 === 0 ? 8 : 14} width="8" height={i % 16 === 0 ? 30 : i % 4 === 0 ? 22 : 16}
            fill={i + 1 <= beat ? "hsl(var(--saffron))" : "hsl(var(--border))"} />
        ))}
        <rect x="0" y="44" width="320" height="6" fill="hsl(var(--border))" />
        <rect x={(start - 1) * 10} y="44" width={(len+1) * 10} height="6" fill="hsl(var(--gold) / .5)" />
        <text x={(start - 1) * 10} y="64" fontSize="8" fill="hsl(var(--muted-foreground))">planned 16-beat crossfade</text>
      </svg>

      <button className="btn btn-line mt-2" onClick={()=>{if(beat===32)setBeat(1);play(!playing)}}>{playing?"Pause transition":beat===32?"Replay transition":"Play transition"}</button>
      <label className="mt-4 flex items-center gap-3 text-sm">
        <span className="whitespace-nowrap font-semibold">Scrub beats</span>
        <input type="range" min="1" max="32" value={beat} onChange={(e) => {play(false);setBeat(Number(e.target.value))}} className="w-full accent-[hsl(var(--saffron))]" aria-valuetext={`Beat ${beat} of 32`} />
      </label>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3" aria-live={playing?"off":"polite"}>
        <div><dt className="text-muted-foreground">Crossfader</dt><dd className="font-semibold">{100 - fader}% A · {fader}% B</dd></div>
        <div><dt className="text-muted-foreground">Master tempo</dt><dd className="font-semibold">{tempo} BPM</dd></div>
        <div className="col-span-2 sm:col-span-1"><dt className="text-muted-foreground">AI Mixer</dt><dd className="font-semibold">{phase}</dd></div>
      </dl>
      <figcaption className="mt-4 text-xs text-muted-foreground">
        Labeled example of the AI Mixer's logic as documented in the SETMIND repository: check BPM gap, key and phrase position; pre-plan
        the trigger point and fade length; ramp the crossfader; nudge pitch; hand off on the downbeat. Track values are illustrative.
      </figcaption>
    </figure>
  );
}
