import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLINIC_FAQS } from "@/data/clinicFaqs";
import { TREATMENTS } from "@/data/treatments";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Clinic & Doctor FAQ",
  description:
    "Answers covering clinic hours, parking, Class-B sterilization, payments, emergencies, and our four MDS specialists in Indiranagar.",
  alternates: { canonical: "/faq/" },
};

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

export default function FaqPage() {
  const clinicItems = CLINIC_FAQS.filter((f) => f.scope === "clinic");
  const doctorItems = CLINIC_FAQS.filter((f) => f.scope === "doctors");

  return (
    <div className="bg-[#09090B] py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="arosa-container space-y-16">
        <div className="max-w-[62ch] space-y-4">
          <h1 className="font-display font-medium text-[clamp(2.8rem,5vw,4.5rem)] leading-[0.98] text-[#F4EFE6]">
            Clinic & doctor FAQ
          </h1>
          <p className="text-[17px] text-[#B8B0A2] leading-relaxed">
            General visiting information and specialist guidance live here. Questions about specific dental procedures live strictly on each treatment guide page below.
          </p>
        </div>

        {/* Section 1: Visiting the Clinic */}
        <section className="space-y-6">
          <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
            Visiting the clinic
          </h2>
          <FaqAccordion items={clinicItems} searchable showControls />
        </section>

        {/* Section 2: About Our 4 Doctors */}
        <section className="space-y-6">
          <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
            About our 4 doctors
          </h2>
          <FaqAccordion items={doctorItems} showControls />
        </section>

        {/* Smart Jump Directory to Procedure-Scoped FAQs */}
        <section className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-10 space-y-6">
          <div className="space-y-1.5 max-w-[60ch]">
            <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
              Looking for procedure questions?
            </h2>
            <p className="text-[15px] text-[#B8B0A2]">
              Each treatment carries its own FAQ accordion covering recovery, pain control, and timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TREATMENTS.map((tx) => (
              <Link
                key={tx.slug}
                href={`/treatments/${tx.slug}/#faq`}
                className="group flex items-center justify-between gap-2 min-h-[48px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[14px] font-medium text-[#F4EFE6] hover:border-[#DFC184] hover:text-[#DFC184] transition-colors"
              >
                <span>{tx.shortName}</span>
                <ArrowRight className="w-4 h-4 text-[#DFC184] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
