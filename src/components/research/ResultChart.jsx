/**
 * Dot-and-interval chart with an adjacent data table. One protocol per chart,
 * one scale per chart. Intervals are ± population SD as reported.
 */
export default function ResultChart({ block, max, zeroLine = false, decimals = 1 }) {
  const rows = block.rows;
  const lo = Math.min(0, ...rows.map((r) => r.mean - r.sd));
  const hi = max ?? Math.max(...rows.map((r) => r.mean + r.sd));
  const W = 100;
  const x = (v) => ((v - lo) / (hi - lo)) * W;
  const fmt = (v) => (v > 0 && zeroLine ? "+" : "") + v.toFixed(decimals);
  return (
    <figure className="intervals sheet min-w-0 p-5 sm:p-6">
      <figcaption>
        <p className="eyebrow break-anywhere">{block.section}</p>
        <h3 className="mt-1 font-serif text-2xl leading-snug">{block.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{block.metric} · {block.seeds}</p>
      </figcaption>
      <div className="mt-5 space-y-3" aria-hidden="true">
        {rows.map((r, i) => (
          <div key={r.label} className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(0,13rem)_1fr]">
            <span className="text-xs leading-tight sm:text-sm">{r.label}</span>
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="h-6 w-full overflow-visible">
              {zeroLine && <line x1={x(0)} x2={x(0)} y1="0" y2="10" stroke="hsl(var(--foreground) / .4)" strokeWidth=".3" />}
              <line x1={x(Math.max(lo, r.mean - r.sd))} x2={x(Math.min(hi, r.mean + r.sd))} y1="5" y2="5" stroke={i === 0 ? "hsl(var(--saffron))" : "hsl(var(--foreground) / .55)"} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <circle cx={x(r.mean)} cy="5" r="1.8" fill={i === 0 ? "hsl(var(--saffron))" : "hsl(var(--foreground))"} />
            </svg>
          </div>
        ))}
        <div className="grid grid-cols-[minmax(0,9rem)_1fr] gap-3 text-[11px] text-muted-foreground sm:grid-cols-[minmax(0,13rem)_1fr]">
          <span />
          <span className="flex justify-between"><span>{lo.toFixed(0)}</span><span>{hi.toFixed(0)}</span></span>
        </div>
      </div>
      <table className="data-table mt-5">
        <caption className="sr-only">{block.title}: {block.metric}</caption>
        <thead>
          <tr><th scope="col">Arm</th><th scope="col" className="num">Mean ± SD</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className="!normal-case !tracking-normal !text-sm !font-normal !text-foreground">{r.label}{r.submitted && <span className="block text-xs text-muted-foreground">Submitted version: {r.submitted}</span>}</th>
              <td className="num">{fmt(r.mean)} ± {r.sd.toFixed(decimals)}</td>
            </tr>
          ))}
          {block.paired && (
            <tr>
              <th scope="row" className="!normal-case !tracking-normal !text-sm !font-normal !text-foreground">{block.paired.label}<span className="block text-xs text-muted-foreground">Paired difference, separate scale · positive on {block.paired.positive}{block.paired.p ? ` · ${block.paired.p}` : ""}</span></th>
              <td className="num">{block.paired.mean > 0 ? "+" : "−"}{Math.abs(block.paired.mean).toFixed(1)} ± {block.paired.sd.toFixed(1)}</td>
            </tr>
          )}
        </tbody>
      </table>
      <p className="mt-4 text-sm"><span className="font-semibold">Budget: </span><span className="text-muted-foreground">{block.budget}</span></p>
      <p className="mt-2 text-sm leading-relaxed">{block.takeaway}</p>
    </figure>
  );
}
