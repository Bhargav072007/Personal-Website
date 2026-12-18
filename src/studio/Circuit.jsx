export default function Circuit() {
  return (
    <figure className="circuit">
      <svg
        viewBox="0 0 640 232"
        role="img"
        aria-label="Three RY gates encode the first three hidden values. CZ connects qubits zero and one, then one and two. A final RY gate on zero encodes the teacher probability."
      >
        {[0, 1, 2].map((i) => (
          <g key={i} transform={"translate(0," + (52 + i * 64) + ")"}>
            <text x="22" y="7">
              q{i}
            </text>
            <path d="M64 0H610" stroke="currentColor" opacity=".48" />
            <rect x="98" y="-21" width="96" height="42" fill="#f6ead2" />
            <text x="146" y="7" textAnchor="middle" fill="#171411">
              Rᵧ(θ{["₀", "₁", "₂"][i]})
            </text>
          </g>
        ))}
        {[0, 1].map((i) => (
          <g
            key={i}
            transform={
              "translate(" + (264 + i * 98) + " " + (52 + i * 64) + ")"
            }
            fill="#ff792e"
          >
            <path d="M0 0V64" stroke="#ff792e" strokeWidth="2" />
            <circle r="6" />
            <circle cy="64" r="6" />
            <text x="12" y="39">
              CZ
            </text>
          </g>
        ))}
        <rect x="442" y="31" width="126" height="42" fill="#ff792e" />
        <text x="505" y="59" fill="#171411" textAnchor="middle">
          Rᵧ(πpₜ)
        </text>
      </svg>
      <figcaption>
        The fixed circuit uses three of the teacher’s eight hidden values. The
        last rotation uses the teacher’s predicted probability. The score is the
        average fraction of measured ones over 1,024 shots.
      </figcaption>
    </figure>
  );
}
