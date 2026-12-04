/**
 * Decorative hero visual: a speedometer gauge with light trails and four
 * mini bar charts, modelled on the approved reference design.
 * Pure SVG/CSS — no image asset, no client JavaScript.
 */

const CX = 100;
const CY = 100;
const R = 80;
const CIRC = 2 * Math.PI * R;
const SEG = (CIRC * 0.75) / 4;
const GAP = CIRC - SEG;
const ARC_COLORS = ["#dc2626", "#f97316", "#eab308", "#22c55e"];

function polar(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
}

/** Gauge sweeps 270° starting at the 7:30 position, clockwise. */
function angleFor(value: number) {
  return 135 + value * 2.7;
}

const TICKS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

const NEEDLE_VALUE = 70;
const NEEDLE_ANGLE = angleFor(NEEDLE_VALUE);
const NEEDLE_TIP = polar(62, NEEDLE_ANGLE);
const NEEDLE_PERP = {
  x: -Math.sin((NEEDLE_ANGLE * Math.PI) / 180),
  y: Math.cos((NEEDLE_ANGLE * Math.PI) / 180),
};
const NEEDLE_HALF_WIDTH = 4.5;
const NEEDLE_BASE_A = {
  x: CX + NEEDLE_PERP.x * NEEDLE_HALF_WIDTH,
  y: CY + NEEDLE_PERP.y * NEEDLE_HALF_WIDTH,
};
const NEEDLE_BASE_B = {
  x: CX - NEEDLE_PERP.x * NEEDLE_HALF_WIDTH,
  y: CY - NEEDLE_PERP.y * NEEDLE_HALF_WIDTH,
};

const BAR_HEIGHTS = [8, 13, 18, 24, 32];

function MiniBars({ from, to }: { from: string; to: string }) {
  return (
    <div className="flex items-end gap-[3px]" aria-hidden>
      {BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          className="w-[5px] rounded-[2px]"
          style={{ height, background: `linear-gradient(180deg, ${to}, ${from})` }}
        />
      ))}
    </div>
  );
}

const CORNER_CARD =
  "absolute z-20 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 backdrop-blur-sm shadow-lg";

export function HeroSpeedometer() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0e1c3d] via-[#0a142e] to-[#151033] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
        {/* light trails */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute left-[-6%] top-[36%] h-24 w-[58%] rotate-[-10deg] bg-[radial-gradient(closest-side,rgba(239,68,68,0.55),transparent)] blur-md" />
          <div className="absolute right-[-6%] top-[26%] h-24 w-[52%] rotate-[8deg] bg-[radial-gradient(closest-side,rgba(34,197,94,0.45),transparent)] blur-md" />
          <div className="absolute left-[18%] bottom-[2%] h-20 w-[58%] rotate-[4deg] bg-[radial-gradient(closest-side,rgba(245,158,11,0.4),transparent)] blur-md" />
          <div className="absolute left-[1%] top-[50%] h-px w-[40%] rotate-[-12deg] bg-gradient-to-r from-transparent via-red-400/80 to-transparent" />
          <div className="absolute right-[1%] top-[38%] h-px w-[36%] rotate-[10deg] bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
          <div className="absolute left-[12%] bottom-[14%] h-px w-[46%] rotate-[3deg] bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
        </div>

        {/* corner bar charts */}
        <div className={`${CORNER_CARD} left-4 top-5`}>
          <MiniBars from="#7f1d1d" to="#fb923c" />
        </div>
        <div className={`${CORNER_CARD} right-4 top-5`}>
          <MiniBars from="#14532d" to="#4ade80" />
        </div>
        <div className={`${CORNER_CARD} bottom-5 left-4`}>
          <MiniBars from="#7f1d1d" to="#fb923c" />
        </div>
        <div className={`${CORNER_CARD} bottom-5 right-4`}>
          <MiniBars from="#14532d" to="#4ade80" />
        </div>

        {/* gauge */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="h-[82%] w-[82%]"
            role="img"
            aria-label="Illustrative website performance gauge"
            style={{ filter: "drop-shadow(0 0 18px rgba(239,68,68,0.28))" }}
          >
            {/* recessed dial */}
            <circle cx={CX} cy={CY} r={66} fill="rgba(2,6,23,0.55)" />
            <circle cx={CX} cy={CY} r={66} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />

            {/* coloured 270° arc in four segments */}
            {ARC_COLORS.map((color, index) => (
              <circle
                key={color}
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={color}
                strokeWidth={13}
                strokeDasharray={`${SEG} ${GAP}`}
                strokeDashoffset={-SEG * index}
                transform={`rotate(135 ${CX} ${CY})`}
              />
            ))}

            {/* tick marks + labels */}
            {TICKS.map((value) => {
              const angle = angleFor(value);
              const major = value % 50 === 0;
              const outer = polar(70, angle);
              const inner = polar(major ? 62 : 65, angle);
              const label = polar(53, angle);
              return (
                <g key={value}>
                  <line
                    x1={outer.x}
                    y1={outer.y}
                    x2={inner.x}
                    y2={inner.y}
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth={major ? 1.8 : 1.1}
                    strokeLinecap="round"
                  />
                  <text
                    x={label.x}
                    y={label.y}
                    fill="rgba(255,255,255,0.8)"
                    fontSize={major ? 8.5 : 7.5}
                    fontWeight={major ? 700 : 500}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {value}
                  </text>
                </g>
              );
            })}

            {/* needle */}
            <polygon
              points={`${NEEDLE_TIP.x},${NEEDLE_TIP.y} ${NEEDLE_BASE_A.x},${NEEDLE_BASE_A.y} ${NEEDLE_BASE_B.x},${NEEDLE_BASE_B.y}`}
              fill="#f43f5e"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth={0.6}
            />
            <circle cx={CX} cy={CY} r={8} fill="#0f172a" stroke="rgba(255,255,255,0.28)" strokeWidth={1.5} />
            <circle cx={CX} cy={CY} r={3} fill="#f43f5e" />
          </svg>
        </div>
      </div>
    </div>
  );
}
