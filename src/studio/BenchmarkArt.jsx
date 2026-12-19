import { grid } from "@/lib/research/encounter";

// Preserve the explorer's row/column ordering, projected into an isometric view.
export default function BenchmarkArt() {
  return (
    <div className="benchmarkArt">
      <svg
        viewBox="0 0 480 320"
        role="img"
        aria-label="256 aircraft encounters. Thirteen near misses in amber and five separation losses in red."
      >
        {grid.map(({ level }, i) => {
          const row = i >> 4,
            col = i % 16,
            x = 240 + (col - row) * 13.7,
            y = 30 + (col + row) * 7.4;
          const height = [3, 20, 39][level];
          const face = ["#544937", "#ffc362", "#ff6a2b"][level];
          return (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <g
                className={level ? "raised" : ""}
                style={{ animationDelay: (row + col) * 0.027 + "s" }}
              >
                <path
                  d={
                    "M-12 0L0 6.5L12 0V-" +
                    height +
                    "L0 " +
                    (6.5 - height) +
                    "L-12 -" +
                    height +
                    "Z"
                  }
                  fill={["#372e23", "#b86810", "#bc3610"][level]}
                />
                <path
                  d={"M0 6.5L12 0V-" + height + "L0 " + (6.5 - height) + "Z"}
                  fill="#000"
                  opacity=".32"
                />
                <path
                  d="M-12 0L0 -6.5L12 0L0 6.5Z"
                  transform={"translate(0 -" + height + ")"}
                  fill={face}
                />
              </g>
            </g>
          );
        })}
        <g fontSize="14" fill="#ffdd99">
          <text x="20" y="297">
            256 encounters
          </text>
          <text x="460" textAnchor="end" y="297">
            13 near misses · 5 separation losses
          </text>
        </g>
      </svg>
    </div>
  );
}
