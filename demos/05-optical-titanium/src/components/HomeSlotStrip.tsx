"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import {
  formatDateShort,
  getFreeSlots,
  getTodayIstIso,
  addDays,
  getWeekday,
  makeSeedAppointments,
} from "@/data/booking";

export function HomeSlotStrip() {
  const { targetDate, nextSlots } = useMemo(() => {
    const today = getTodayIstIso();
    const date = getWeekday(today) === 0 ? addDays(today, 1) : today;
    const slots = getFreeSlots(date, "comprehensive-checkup-scan", "any", makeSeedAppointments());
    return {
      targetDate: date,
      nextSlots: slots.filter((s) => s.available).slice(0, 3),
    };
  }, []);

  return (
    <div className="pt-5 border-t border-[var(--border)] space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[14px]">
        <span className="font-semibold text-[var(--ink)]">
          Next check-up openings · <span className="tabular">{formatDateShort(targetDate)}</span>
        </span>
        <span className="text-[var(--muted)] tabular">Asia/Kolkata (IST)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {nextSlots.map((slot) => (
          <Link
            key={slot.start}
            href={`/book/?treatment=comprehensive-checkup-scan&date=${targetDate}&slot=${slot.start}`}
            className="flex items-center justify-between min-h-[46px] px-3.5 rounded-[6px] bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors tabular text-[14px]"
          >
            <span className="font-semibold text-[var(--ink)]">{slot.start} IST</span>
            <ArrowRight className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
