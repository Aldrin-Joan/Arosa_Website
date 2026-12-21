import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLINIC_FAQS } from "@/data/clinicFaqs";
import { TREATMENTS } from "@/data/treatments";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ — Clinic Logistics & Doctors",
  description:
    "Answers about Arosa Dental Clinic timings, Indiranagar location, parking, Class-B sterilization, cancellations, emergencies, and our 4 MDS specialists.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  const clinicItems = CLINIC_FAQS.filter((q) => q.scope === "clinic");
  const doctorItems = CLINIC_FAQS.filter((q) => q.scope === "doctors");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CLINIC_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-[var(--bg)] py-14 lg:py-20">
        <div className="opt-container space-y-14">
          <div className="max-w-[64ch] space-y-3">
            <h1 className="font-display font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              Clinic and doctor questions
            </h1>
            <p className="text-[17px] text-[var(--muted)] leading-relaxed">
              This page covers visiting logistics, timings, sterilization, and our four specialists. Questions about specific procedures live directly on each treatment page below.
            </p>
          </div>

          {/* Section 1: Clinic-wide Logistics */}
          <div className="space-y-4">
            <h2
              id="visiting-heading"
              className="font-display text-[24px] sm:text-[28px] font-semibold text-[var(--ink)]"
            >
              Visiting the clinic
            </h2>
            <FaqAccordion
              headingId="visiting-heading"
              showSearch
              showToggleAll
              items={clinicItems}
              searchPlaceholder="Search clinic questions (hours, parking, sterilization, UPI)..."
            />
          </div>

          {/* Section 2: About the 4 Doctors */}
          <div className="space-y-4">
            <h2
              id="doctors-heading"
              className="font-display text-[24px] sm:text-[28px] font-semibold text-[var(--ink)]"
            >
              About our four doctors
            </h2>
            <FaqAccordion
              headingId="doctors-heading"
              showSearch={false}
              showToggleAll
              items={doctorItems}
            />
          </div>

          {/* Polite Cross-Link Directory to Procedure-Scoped FAQs */}
          <div className="bg-[var(--surface-alt)] rounded-[2px] p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 max-w-[62ch]">
              <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                Looking for answers about a specific treatment?
              </h2>
              <p className="text-[15px] text-[var(--muted)]">
                Procedure FAQs (pain, visits, recovery, aligner care, and implant timelines) are kept strictly on each treatment’s own page so answers stay accurate and easy to read.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {TREATMENTS.map((tx) => (
                <Link
                  key={tx.slug}
                  href={`/treatments/${tx.slug}/#faq`}
                  className="flex items-center justify-between gap-2 min-h-[46px] px-4 rounded-[6px] bg-[var(--surface)] border border-[var(--border)] text-[14px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>{tx.shortName} FAQ</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
