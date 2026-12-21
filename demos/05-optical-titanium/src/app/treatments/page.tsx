import type { Metadata } from "next";
import Link from "next/link";
import { TREATMENTS } from "@/data/treatments";
import { TreatmentsHubClient } from "@/components/TreatmentsHubClient";

export const metadata: Metadata = {
  title: "Treatments & Procedures",
  description:
    "Explore all 8 dental treatments at Arosa Dental Clinic with realistic durations, step-by-step visit guides, before/after cases, and treatment-specific FAQs.",
  alternates: { canonical: "/treatments/" },
};

export default function TreatmentsPage() {
  return (
    <section className="bg-[var(--bg)] py-14 lg:py-20">
      <div className="opt-container space-y-10">
        <div className="max-w-[64ch] space-y-3">
          <h1 className="font-display font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
            Treatments and procedures
          </h1>
          <p className="text-[17px] text-[var(--muted)] leading-relaxed">
            Every procedure below opens its own dedicated page with plain-language steps, recovery expectations, matched before/after outcomes where available, and procedure-specific FAQs.
          </p>
        </div>

        <TreatmentsHubClient />

        <div className="bg-[var(--surface-alt)] rounded-[2px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-[20px] font-semibold text-[var(--ink)]">
              Not sure which treatment fits your concern?
            </h2>
            <p className="text-[15px] text-[var(--muted)]">
              Start with a 30-minute {TREATMENTS[0].name} for a clear written plan.
            </p>
          </div>
          <Link href={`/book/?treatment=${TREATMENTS[0].slug}`} className="btn-primary shrink-0">
            Book a check-up
          </Link>
        </div>
      </div>
    </section>
  );
}
