"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CLINIC } from "@/data/clinic";

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] overflow-hidden">
      {loaded ? (
        <div className="relative aspect-[16/10] w-full bg-[#19191E]">
          <iframe
            title="Interactive map showing Arosa Dental Clinic in Indiranagar, Bengaluru"
            src={CLINIC.embedMapUrl}
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full flex flex-col items-center justify-center p-8 text-center bg-[#111114]">
          <div className="max-w-[44ch] space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full border border-[var(--gold-line-strong)] bg-[#09090B] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#DFC184]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-[26px] font-medium text-[#F4EFE6]">
                12th Main Road, Indiranagar
              </h3>
              <p className="text-[15px] text-[#B8B0A2]">
                {CLINIC.landmark}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="btn-champagne"
              >
                Load interactive map
              </button>
              <a
                href={CLINIC.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-noir-outline"
              >
                Open in Google Maps
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
