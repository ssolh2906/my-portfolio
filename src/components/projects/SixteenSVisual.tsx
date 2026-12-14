// Schematic, not real output: a 16S read is classified rank by rank.
// Branch width = how likely that branch is. On card hover the chosen
// lineage (the path with the best summed log probability) is drawn in coral.
const RANKS = ["Phylum", "Class", "Order", "Family", "Genus"];
const RANK_X = [60, 115, 170, 225, 280];
const TOP = 45;
const BOTTOM = 90;
const ROOT = { x: 12, y: 68 };

// Row of the chosen node at each rank (true = top row).
const CHOSEN_TOP = [true, true, false, true, true];
// Width of the branch not taken at each rank (wider = closer call).
const OTHER_WIDTH = [0.6, 0.8, 1, 1.3, 1.6];

const rowY = (top: boolean) => (top ? TOP : BOTTOM);

function curve(x1: number, y1: number, x2: number, y2: number) {
  const mid = (x1 + x2) / 2;
  return y1 === y2 ? `L${x2} ${y2}` : `C${mid} ${y1},${mid} ${y2},${x2} ${y2}`;
}

const chosen = RANK_X.map((x, i) => ({ x, y: rowY(CHOSEN_TOP[i]) }));
const others = RANK_X.map((x, i) => ({ x, y: rowY(!CHOSEN_TOP[i]) }));
const parents = [ROOT, ...chosen.slice(0, -1)];

const CHOSEN_PATH =
  `M${ROOT.x} ${ROOT.y} ` +
  chosen.map((n, i) => curve(parents[i].x, parents[i].y, n.x, n.y)).join(" ");

export default function SixteenSVisual() {
  return (
    <svg
      viewBox="0 0 300 120"
      className="w-full"
      role="img"
      aria-label="A 16S read is classified from phylum to genus. Branch width shows how likely each branch is, and the most likely full path is chosen."
    >
      {RANKS.map((rank, i) => (
        <text
          key={rank}
          x={RANK_X[i]}
          y="14"
          textAnchor="middle"
          fontSize="11"
          className="fill-slate-500"
        >
          {rank}
        </text>
      ))}

      <path
        d={CHOSEN_PATH}
        fill="none"
        strokeWidth="1.6"
        className="stroke-slate-400 opacity-70"
      />
      {others.map((n, i) => (
        <path
          key={`other-${i}`}
          d={`M${parents[i].x} ${parents[i].y} ${curve(parents[i].x, parents[i].y, n.x, n.y)}`}
          fill="none"
          strokeWidth={OTHER_WIDTH[i]}
          className="stroke-slate-400 opacity-70"
        />
      ))}

      <path
        d={CHOSEN_PATH}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-coral-500 [stroke-dasharray:420] [stroke-dashoffset:420] transition-[stroke-dashoffset] duration-[1200ms] ease-out group-hover:[stroke-dashoffset:0] motion-reduce:transition-none"
      />

      <circle cx={ROOT.x} cy={ROOT.y} r="4.5" className="fill-denim-500" />
      {others.map((n, i) => (
        <circle key={`o-${i}`} cx={n.x} cy={n.y} r="3" className="fill-slate-400" />
      ))}
      {chosen.map((n, i) => (
        <circle
          key={`c-${i}`}
          cx={n.x}
          cy={n.y}
          r="3.5"
          className="fill-slate-400 transition-colors duration-300 group-hover:fill-coral-500"
          style={{ transitionDelay: `${200 + i * 200}ms` }}
        />
      ))}

      <text
        x="296"
        y="114"
        textAnchor="end"
        fontSize="11"
        className="fill-coral-600 opacity-0 transition-opacity delay-1000 duration-300 group-hover:opacity-100 motion-reduce:delay-0"
      >
        Most likely full path → genus
      </text>
    </svg>
  );
}
