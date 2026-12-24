"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import {
  TREATMENTS,
  TREATMENT_CATEGORIES,
  type TreatmentCategory,
} from "@/data/treatments";
import { getDoctorsForTreatment } from "@/data/doctors";

export function TreatmentsHubClient() {
  const [active, setActive] = useState<"All" | TreatmentCategory>("All");

  const visible =
    active === "All"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === active);

  return (
    <div className="space-y-12">
      {/* Animated Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter treatments by category"
        className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
      >
        {TREATMENT_CATEGORIES.map((cat) => {
          const isSelected = active === cat;
          const count =
            cat === "All"
              ? TREATMENTS.length
              : TREATMENTS.filter((t) => t.category === cat).length;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActive(cat)}
              className={`relative inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "text-[#09090B]"
                  : "text-[#B8B0A2] hover:text-[#F4EFE6] border border-[var(--border)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="arosa-tx-filter"
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#DFC184]"
                />
              )}
              <span className="relative z-10">{cat}</span>
              <span
                className={`relative z-10 tabular text-[14px] ${
                  isSelected ? "text-[#09090B]/80" : "text-[#B8B0A2]"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Asymmetric Grid (2 columns desktop, zero orphaned 3-up holes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        {visible.map((tx) => {
          const docs = getDoctorsForTreatment(tx.slug);
          return (
            <article
              key={tx.slug}
              className="group flex flex-col border-b border-[var(--border)] pb-8"
            >
              <Link
                href={`/treatments/${tx.slug}/`}
                className="block w-full aspect-[16/10] overflow-hidden rounded-[2px] bg-[#111114] border border-[var(--gold-line)]"
                style={{ viewTransitionName: `tx-img-${tx.slug}` }}
              >
                <img
                  src={tx.image}
                  alt={tx.imageAlt}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-500 ease-out"
                />
              </Link>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#B8B0A2] tabular">
                <span className="text-[#DFC184] font-medium">{tx.category}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  {tx.durationMin} min · {tx.visitCountLabel}
                </span>
              </div>

              <h2 className="mt-2 font-display text-[30px] sm:text-[34px] font-medium leading-[1.08] text-[#F4EFE6] group-hover:text-[#DFC184] transition-colors">
                <Link href={`/treatments/${tx.slug}/`}>{tx.name}</Link>
              </h2>

              <p className="mt-2.5 text-[15px] text-[#B8B0A2] leading-relaxed max-w-[58ch]">
                {tx.summary}
              </p>

              <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[14px] text-[#B8B0A2]">
                  {docs.map((d) => d.shortName).join(" · ")}
                </span>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/treatments/${tx.slug}/`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold text-[#F4EFE6] hover:text-[#DFC184] transition-colors"
                  >
                    Read guide
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/book/?treatment=${tx.slug}`}
                    className="btn-noir-outline min-h-[40px] px-4 text-[14px]"
                  >
                    Book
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
