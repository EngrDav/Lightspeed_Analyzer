"use client";

import { useEffect, useState } from "react";

function colorFor(score: number) {
  if (score >= 80) return { stroke: "#10B981", text: "text-emerald-800", bg: "bg-emerald-500/15", label: "Excellent" };
  if (score >= 60) return { stroke: "#C98A2B", text: "text-amber-900", bg: "bg-amber-500/20", label: "Needs Work" };
  return { stroke: "#C0392B", text: "text-crimson-700", bg: "bg-crimson-500/15", label: "Critical" };
}

export function ScoreGauge({
  score,
  label,
  hint,
  size = 152,
}: {
  score: number;
  label: string;
  hint?: string;
  size?: number;
}) {
  const [value, setValue] = useState(0);
  const stroke = 11;
  const radius = (size - stroke) / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const tone = colorFor(score);

  useEffect(() => {
    const id = window.setTimeout(() => setValue(score), 120);
    return () => window.clearTimeout(id);
  }, [score]);

  const offset = circumference * (1 - value / 100);

  return (
    <div className="flex flex-col items-center justify-between text-center min-w-0 w-full h-full p-2">
      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 block mx-auto">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(11,26,58,0.08)"
            strokeWidth={stroke}
          />
          <circle
            className="gauge-ring"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={tone.stroke}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-display text-4xl font-black text-navy-950 leading-none tracking-tight">
            {Math.round(value)}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-500 mt-1">
            / 100
          </span>
        </div>
      </div>
      
      <div className="mt-4 flex flex-col items-center">
        <p className="text-sm font-extrabold text-navy-950 leading-snug">{label}</p>
        <span className={`inline-block px-3 py-0.5 mt-1.5 rounded-full text-xs font-black ${tone.bg} ${tone.text}`}>
          {tone.label}
        </span>
        {hint ? (
          <p className="mt-2 text-xs leading-relaxed text-ink-500 font-medium max-w-[210px] mx-auto text-balance">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function LinearScore({ score, label, note, unavailableReason }: { score: number | null; label: string; note?: string; unavailableReason?: string }) {
  if (score == null) {
    return (
      <div className="rounded-xl border border-dashed border-amber-400/70 bg-amber-50/60 p-3.5 shadow-sm">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-xs font-extrabold text-navy-950 uppercase tracking-wider">{label}</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-800">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm3 8H9V6a3 3 0 016 0v3zm-4 5h2v3h-2v-3z" />
            </svg>
            Unavailable
          </span>
        </div>
        <p className="mt-1.5 text-[11px] font-semibold text-amber-800 leading-snug">
          {unavailableReason ?? "Data unavailable — please configure the Moz or Ahrefs API key."}
        </p>
      </div>
    );
  }
  const tone = colorFor(score);
  return (
    <div className="bg-cream-50 rounded-xl p-3.5 border border-navy-900/10 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-extrabold text-navy-950 uppercase tracking-wider">{label}</span>
        <span className={`text-sm font-black ${tone.text}`}>{score}<span className="text-[11px] font-bold text-ink-500">/100</span></span>
      </div>
      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-navy-900/10">
        <div
          className="h-full rounded-full transition-[width] duration-1000 ease-out"
          style={{ width: `${score}%`, backgroundColor: tone.stroke }}
        />
      </div>
      {note ? <p className="mt-1.5 text-xs text-ink-500 font-medium leading-tight truncate" title={note}>{note}</p> : null}
    </div>
  );
}
