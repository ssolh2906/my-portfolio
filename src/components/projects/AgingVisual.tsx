// Schematic: old cells, a transcription factor change, young-like cells.
// On card hover the young-like cluster brightens and the dashed arrow flows.
const OLD = [
  [34, 42, 5], [50, 58, 4.5], [26, 62, 4.5], [62, 38, 3.5], [42, 76, 4.5], [66, 66, 3.5],
];
const YOUNG = OLD.map(([x, y, r]) => [x + 208, y, r]);

export default function AgingVisual() {
  return (
    <svg
      viewBox="0 0 300 110"
      className="w-full"
      role="img"
      aria-label="Old cells, a transcription factor knockout or overexpression, and cells shifted to a young-like state"
    >
      <defs>
        <marker
          id="aging-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path
            d="M2 1L8 5L2 9"
            fill="none"
            stroke="context-stroke"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {OLD.map(([cx, cy, r]) => (
        <circle key={`old-${cx}-${cy}`} cx={cx} cy={cy} r={r} className="fill-coral-500 opacity-75" />
      ))}
      {YOUNG.map(([cx, cy, r], i) => (
        <circle
          key={`young-${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          className="fill-teal-300 opacity-75 transition-colors duration-500 group-hover:fill-teal-500"
          style={{ transitionDelay: `${300 + i * 80}ms` }}
        />
      ))}

      <path
        d="M80 58 L114 58"
        fill="none"
        strokeWidth="1.2"
        markerEnd="url(#aging-arrow)"
        className="stroke-slate-400"
      />
      <path
        d="M186 58 L222 58"
        fill="none"
        strokeWidth="1.6"
        strokeDasharray="4 3"
        markerEnd="url(#aging-arrow)"
        className="stroke-denim-500 group-hover:animate-[aging-flow_0.8s_linear_infinite] motion-reduce:animate-none"
      />
      <rect x="120" y="42" width="60" height="32" rx="6" fill="none" className="stroke-denim-500" />
      <text x="150" y="62" textAnchor="middle" fontSize="12" fontWeight="500" className="fill-denim-500">
        TF ±
      </text>

      <g fontSize="11" textAnchor="middle" className="fill-slate-500">
        <text x="46" y="100">Old cells</text>
        <text x="150" y="92">knockout / overexpress</text>
        <text x="254" y="100">Young-like</text>
      </g>

      <style>{`@keyframes aging-flow { to { stroke-dashoffset: -14; } }`}</style>
    </svg>
  );
}
