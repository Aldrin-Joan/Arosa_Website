"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import {
  addDays,
  formatDateShort,
  getFreeSlots,
  getTodayIstIso,
  getWeekday,
  makeSeedAppointments,
  type Appointment,
  type SlotOption,
} from "@/data/booking";

export function HomeSlotStrip() {
  const [dateIso, setDateIso] = useState("");
  const [slots, setSlots] = useState<SlotOption[]>([]);

  useEffect(() => {
    const today = getTodayIstIso();
    const target = getWeekday(today) === 0 ? addDays(today, 1) : today;
    setDateIso(target);

    let appts: Appointment[] = makeSeedAppointments();
    try {
      const raw = window.localStorage.getItem(CLINIC.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) appts = parsed;
      }
    } catch {
      // ignore storage errors
    }
    const free = getFreeSlots(target, "comprehensive-checkup-scan", "any", appts)
      .filter((s) => s.available)
      .slice(0, 4);
    setSlots(free);
  }, []);

  return (
    <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Clock className="w-4 h-4 text-[#DFC184] shrink-0" aria-hidden="true" />
        <div className="text-[14px]">
          <span className="font-semibold text-[#F4EFE6]">Next available (IST)</span>
          {dateIso && (
            <span className="text-[#B8B0A2] ml-2 tabular">
              {formatDateShort(dateIso)} · 30 min check-up
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {slots.length > 0 ? (
          slots.map((slot) => (
            <Link
              key={`${slot.start}-${slot.doctorId}`}
              href={`/book/?treatment=comprehensive-checkup-scan&date=${dateIso}&slot=${slot.start}&doctor=${slot.doctorId}`}
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-full border border-[var(--gold-line-strong)] bg-[#09090B] text-[14px] font-medium text-[#DFC184] hover:bg-[#DFC184] hover:text-[#09090B] transition-colors tabular"
            >
              {slot.start}
            </Link>
          ))
        ) : (
          <span className="text-[14px] text-[#B8B0A2]">Checking open clinic slots…</span>
        )}
        <Link
          href="/book/"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-[14px] font-medium text-[#F4EFE6] hover:text-[#DFC184] transition-colors"
        >
          All times
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
