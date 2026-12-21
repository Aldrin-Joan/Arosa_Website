"use client";

import { useState, useId } from "react";
import { ZoomIn } from "lucide-react";

interface OpticalWipeViewerProps {
  title: string;
  summary: string;
  visitSpan: string;
  doctorName: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export function OpticalWipeViewer({
  title,
  summary,
  visitSpan,
  doctorName,
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: OpticalWipeViewerProps) {
  const [pos, setPos] = useState(50);
  const [loupe, setLoupe] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const sliderId = useId();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!loupe) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y });
  };

  const activeMode = pos <= 5 ? "before" : pos >= 95 ? "after" : "split";

  return (
    <div className="bg-[var(--chamber-bg)] text-[var(--chamber-ink)] rounded-[2px] p-5 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div className="space-y-1.5">
          <h3 className="font-display text-[22px] sm:text-[26px] font-medium leading-tight text-[var(--chamber-ink)]">
            {title}
          </h3>
          <p className="text-[14px] text-[var(--chamber-muted)] tabular">
            {visitSpan} · {doctorName}
          </p>
        </div>

        {/* Accessible single-pointer / keyboard alternative to dragging (WCAG 2.5.7) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[6px] border border-white/25 overflow-hidden" role="group" aria-label="Comparison view mode">
            {[
              { id: "before", label: "Before", value: 0 },
              { id: "split", label: "Split", value: 50 },
              { id: "after", label: "After", value: 100 },
            ].map((btn) => {
              const pressed = activeMode === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setPos(btn.value)}
                  className={`min-h-[40px] px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                    pressed
                      ? "bg-[var(--chamber-signal)] text-[#0F171E] font-semibold"
                      : "bg-transparent text-[var(--chamber-ink)] hover:bg-white/10"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={loupe}
            onClick={() => setLoupe((v) => !v)}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[6px] border text-[14px] font-medium cursor-pointer transition-colors ${
              loupe
                ? "border-[var(--chamber-signal)] bg-white/10 text-[var(--chamber-signal)]"
                : "border-white/25 text-[var(--chamber-ink)] hover:bg-white/10"
            }`}
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
            2× loupe
          </button>
        </div>
      </div>

      {/* Optical Comparison Frame */}
      <div
        className="relative w-full aspect-[4/3] overflow-hidden rounded-[2px] bg-[#0B1217] select-none"
        onPointerMove={handleMove}
      >
        {/* Base After Image */}
        <img
          src={afterImage}
          alt={afterAlt}
          width={800}
          height={600}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-150"
          style={
            loupe
              ? { transform: "scale(1.85)", transformOrigin: `${pointer.x}% ${pointer.y}%` }
              : undefined
          }
        />

        {/* Clipped Before Image */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            width={800}
            height={600}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-150"
            style={
              loupe
                ? { transform: "scale(1.85)", transformOrigin: `${pointer.x}% ${pointer.y}%` }
                : undefined
            }
          />
        </div>

        {/* Calibrated amber wipe hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-[2px] bg-[var(--chamber-signal)] pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-[4px] bg-[var(--chamber-signal)] text-[#0F171E] font-semibold text-[13px] tabular shadow-md">
            ↔
          </span>
        </div>

        {/* Quiet corner labels */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#0F171E]/80 text-[var(--chamber-ink)] text-[14px] font-medium"
        >
          Before
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 px-2.5 py-1 rounded-[4px] bg-[#0F171E]/80 text-[var(--chamber-ink)] text-[14px] font-medium"
        >
          After
        </span>
      </div>

      {/* Native range slider below image for clean keyboard + pointer control */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor={sliderId} className="text-[14px] font-medium text-[var(--chamber-muted)] whitespace-nowrap tabular">
          Wipe position: <span className="text-[var(--chamber-ink)]">{pos}%</span>
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Adjust before and after comparison wipe"
          className="w-full h-2 accent-[#F4A236] cursor-pointer"
        />
      </div>

      <div className="mt-4 pt-4 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-2 text-[14px] text-[var(--chamber-muted)]">
        <p className="max-w-[66ch]">{summary}</p>
        <p className="shrink-0 text-[var(--chamber-ink)] font-medium">
          Illustrative case · individual results vary
        </p>
      </div>
    </div>
  );
}
