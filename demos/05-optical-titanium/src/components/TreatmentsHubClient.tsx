"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import {
  TREATMENTS,
  TREATMENT_CATEGORIES,
  type TreatmentCategory,
} from "@/data/treatments";
import { getDoctorsForTreatment } from "@/data/doctors";

export function TreatmentsHubClient() {
  const [cat, setCat] = useState<"All" | TreatmentCategory>("All");

  const items =
    cat === "All"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === cat);

  return (
    <div className="space-y-8">
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="group"
        aria-label="Filter treatments by category"
      >
        {TREATMENT_CATEGORIES.map((c) => {
          const pressed = cat === c;
          const count =
            c === "All"
              ? TREATMENTS.length
              : TREATMENTS.filter((t) => t.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={pressed}
              onClick={() => setCat(c)}
              className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[6px] text-[14px] font-semibold border transition-colors cursor-pointer ${
                pressed
                  ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                  : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              <span>{c}</span>
              <span
                className={`tabular text-[13px] ${
                  pressed ? "text-white/80" : "text-[var(--muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((tx, idx) => {
          const docs = getDoctorsForTreatment(tx.slug);
          return (
            <article
              key={tx.slug}
              className="group flex flex-col bg-[var(--surface)] rounded-[2px] overflow-hidden border border-[var(--border)]"
            >
              <Link
                href={`/treatments/${tx.slug}/`}
                className="block w-full aspect-[4/3] overflow-hidden bg-[var(--surface-alt)]"
              >
                <img
                  src={tx.image}
                  alt={tx.imageAlt}
                  width={960}
                  height={720}
                  loading={idx < 2 ? "eager" : "lazy"}
                  style={{ viewTransitionName: `tx-hero-${tx.slug}` }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="p-6 flex flex-col flex-1 gap-3">
                <div className="flex items-center justify-between gap-3 text-[14px] text-[var(--muted)] tabular">
                  <span className="font-medium text-[var(--ink)]">{tx.category}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[var(--signal)]" aria-hidden="true" />
                    {tx.durationMin} min · {tx.visitCountLabel}
                  </span>
                </div>

                <h2 className="font-display text-[22px] font-semibold leading-snug text-[var(--ink)]">
                  <Link
                    href={`/treatments/${tx.slug}/`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {tx.name}
                  </Link>
                </h2>

                <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                  {tx.summary}
                </p>

                <div className="mt-auto pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[14px] text-[var(--muted)] tabular">
                    {docs.length} specialist{docs.length > 1 ? "s" : ""}
                    {tx.beforeAfter ? " · Before/after case" : ""}
                  </span>
                  <Link
                    href={`/treatments/${tx.slug}/`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-semibold text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    View guide &amp; FAQ
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
