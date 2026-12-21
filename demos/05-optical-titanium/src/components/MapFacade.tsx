"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CLINIC } from "@/data/clinic";

/**
 * Lightweight static map facade protecting mobile bandwidth & preventing scroll-trapping.
 * Interactive map loads strictly on user tap.
 */
export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="rounded-[2px] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
      <div className="relative w-full aspect-[4/3] bg-[var(--surface-alt)]">
        {loaded ? (
          <iframe
            title={`Interactive map showing ${CLINIC.name} in Indiranagar`}
            src={CLINIC.embedMapUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="w-full h-full relative flex flex-col justify-between p-5 sm:p-6">
            {/* Minimal clean architectural street grid SVG (zero copyrighted map tiles) */}
            <svg
              viewBox="0 0 600 450"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="600" height="450" fill="#E7ECF0" />
              <rect x="340" y="60" width="160" height="110" fill="#D9E6DF" />
              <rect x="40" y="290" width="180" height="100" fill="#D9E6DF" />
              <path d="M0 155H600M0 245H600M0 355H600" stroke="#FFFFFF" strokeWidth="14" />
              <path d="M120 0V450M275 0V450M425 0V450" stroke="#FFFFFF" strokeWidth="12" />
              <path d="M0 245H600" stroke="#C9D4DD" strokeWidth="2" strokeDasharray="6 6" />
              <path d="M275 0V450" stroke="#0A565C" strokeWidth="4" strokeOpacity="0.22" />
              <circle cx="275" cy="245" r="24" fill="#0A565C" fillOpacity="0.14" />
              <circle cx="275" cy="245" r="10" fill="#0A565C" stroke="#FFFFFF" strokeWidth="3" />
              <text x="292" y="236" fill="#0F171E" fontSize="14" fontWeight="600" fontFamily="sans-serif">
                12th Main Road
              </text>
              <text x="292" y="255" fill="#485663" fontSize="12" fontFamily="sans-serif">
                Indiranagar · 400 m to Metro
              </text>
              <text x="355" y="118" fill="#355243" fontSize="12" fontWeight="500" fontFamily="sans-serif">
                Club Grounds
              </text>
            </svg>

            <div className="relative z-10 inline-flex items-center gap-2 self-start bg-[var(--surface)] border border-[var(--border)] rounded-[6px] px-3.5 py-2 text-[14px] font-medium text-[var(--ink)]">
              <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Indiranagar, Bengaluru 560038</span>
            </div>

            <div className="relative z-10 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-display font-semibold text-[16px] text-[var(--ink)]">
                  {CLINIC.name}
                </div>
                <div className="text-[14px] text-[var(--muted)] tabular">
                  {CLINIC.landmark}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="btn-secondary text-[14px] shrink-0"
              >
                Load interactive map
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-3.5 bg-[var(--surface)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-[14px]">
        <span className="text-[var(--muted)] tabular">
          Sample rating: <strong className="text-[var(--ink)]">{CLINIC.sampleRating} / 5</strong> ({CLINIC.sampleReviewCount} reviews placeholder)
        </span>
        <a
          href={CLINIC.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] font-semibold text-[var(--accent)] hover:underline underline-offset-4"
        >
          Open in Google Maps
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
