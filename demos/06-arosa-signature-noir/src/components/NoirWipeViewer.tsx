"use client";

import { useId, useState } from "react";
import { ZoomIn } from "lucide-react";

interface NoirWipeViewerProps {
  title: string;
  summary: string;
  visitSpan: string;
  doctorName: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export function NoirWipeViewer({
  title,
  summary,
  visitSpan,
  doctorName,
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: NoirWipeViewerProps) {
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
    <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-5 sm:p-8 text-[#F4EFE6]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="space-y-1.5">
          <h3 className="font-display text-[26px] sm:text-[32px] font-medium leading-tight text-[#F4EFE6]">
            {title}
          </h3>
          <p className="text-[14px] text-[#B8B0A2] tabular">
            {visitSpan} · {doctorName} · Individual results vary
          </p>
        </div>

        {/* Accessible discrete single-pointer & keyboard controls (WCAG 2.5.7) */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex rounded-full border border-[var(--gold-line-strong)] overflow-hidden bg-[#09090B]"
            role="group"
            aria-label="Before and after view mode"
          >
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
                  className={`min-h-[42px] px-4 text-[14px] font-medium transition-colors cursor-pointer ${
                    pressed
                      ? "bg-[#DFC184] text-[#09090B] font-semibold"
                      : "bg-transparent text-[#F4EFE6] hover:bg-white/5"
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
            className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full border text-[14px] font-medium cursor-pointer transition-colors ${
              loupe
                ? "border-[#DFC184] bg-[#DFC184]/12 text-[#DFC184]"
                : "border-[var(--border-strong)] text-[#F4EFE6] hover:border-[var(--gold-line-strong)]"
            }`}
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
            2× loupe
          </button>
        </div>
      </div>

      {/* Comparison Stage */}
      <div
        className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-[2px] bg-[#060608] select-none"
        onPointerMove={handleMove}
      >
        <img
          src={afterImage}
          alt={afterAlt}
          width={960}
          height={600}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-150"
          style={
            loupe
              ? { transform: "scale(1.85)", transformOrigin: `${pointer.x}% ${pointer.y}%` }
              : undefined
          }
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            width={960}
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

        {/* Fine Champagne Calibration Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#DFC184]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DFC184] bg-[#09090B]/92 text-[14px] font-semibold text-[#DFC184]">
            ↔
          </span>
        </div>

        {/* Corner Labels (subtle scrim for legibility) */}
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#09090B]/88 px-3 py-1 text-[14px] font-medium text-[#F4EFE6]">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#09090B]/88 px-3 py-1 text-[14px] font-medium text-[#DFC184]">
          After
        </span>

        {/* Accessible Range Overlay */}
        <label htmlFor={sliderId} className="sr-only">
          Adjust before and after reveal position
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[15px] text-[#B8B0A2]">
        <p className="max-w-[68ch]">{summary}</p>
        <p className="text-[14px] text-[#DFC184] tabular whitespace-nowrap">
          Illustrative case — results vary
        </p>
      </div>
    </div>
  );
}
