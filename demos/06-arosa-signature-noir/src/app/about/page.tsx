import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Languages, Star } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { getTreatmentBySlug } from "@/data/treatments";
import { REVIEWS } from "@/data/reviews";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "About & Doctors",
  description:
    "Meet the four MDS dental specialists at Arosa Dental Clinic, Indiranagar — credentials, languages spoken, weekly IST schedules, and clinic care standards.",
  alternates: { canonical: "/about/" },
};

const CARE_STEPS = [
  {
    title: "Baseline digital scan",
    detail:
      "Optical surface capture replaces putty impressions and shows wear, crowding, and gum health clearly on screen.",
  },
  {
    title: "Plain written plan",
    detail:
      "Urgent repairs are separated from elective work with expected visit counts and transparent estimates before starting.",
  },
  {
    title: "Class-B sterilization",
    detail:
      "Every handpiece and surgical kit runs through sealed pouching and traceable vacuum autoclave cycles opened at chairside.",
  },
  {
    title: "Shared specialist record",
    detail:
      "If your care spans root canal therapy, gum stability, and crown fitting, notes move directly between our four doctors.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#09090B]">
      {/* Page Hero */}
      <section className="py-16 lg:py-24 border-b border-[var(--border)]">
        <div className="arosa-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display font-medium text-[clamp(2.8rem,5vw,4.5rem)] leading-[0.98] text-[#F4EFE6]">
              Four specialists, one shared record
            </h1>
            <p className="text-[17px] text-[#B8B0A2] leading-relaxed max-w-[54ch]">
              Arosa Dental Clinic brings prosthodontics, orthodontics, endodontics, and periodontics together on 12th Main Road, Indiranagar. You leave every consultation with honest priorities rather than rushed pressure.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/book/" className="btn-champagne min-h-[48px] px-7">
                Book a consultation
              </Link>
              <Link href="/gallery/" className="btn-noir-outline min-h-[48px] px-5">
                View clinic spaces
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2px] border border-[var(--gold-line)] bg-[#111114] aspect-[16/10]">
              <img
                src={assetPath("/images/gallery-lounge.webp")}
                alt="Arosa Dental Clinic architectural reception desk with warm timber louvers and natural daylight"
                width={960}
                height={600}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Care Sequence */}
      <section className="py-16 lg:py-24 bg-[#0E0E11] border-b border-[var(--border)]">
        <div className="arosa-container space-y-10">
          <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#F4EFE6]">
            How every visit runs
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 list-none p-0">
            {CARE_STEPS.map((s) => (
              <li
                key={s.title}
                className="border-t border-[var(--gold-line-strong)] pt-5 space-y-2.5"
              >
                <h3 className="font-display text-[25px] font-medium text-[#F4EFE6]">
                  {s.title}
                </h3>
                <p className="text-[15px] text-[#B8B0A2] leading-relaxed">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dedicated Profiles for All 4 Doctors */}
      <section className="py-16 lg:py-24 border-b border-[var(--border)]">
        <div className="arosa-container space-y-14">
          <div className="max-w-[58ch] space-y-2">
            <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.4rem)] leading-tight text-[#F4EFE6]">
              Meet our dental team
            </h2>
            <p className="text-[16px] text-[#B8B0A2]">
              Illustrative demo profiles — replaced with verified clinician portraits, registration numbers, and bios before launch.
            </p>
          </div>

          <div className="space-y-12">
            {DOCTORS.map((doc, idx) => (
              <article
                key={doc.id}
                id={doc.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8"
              >
                <div
                  className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-[2px] bg-[#19191E] border border-[var(--border)]">
                    <img
                      src={doc.photo}
                      alt={`Portrait of ${doc.name}, ${doc.credentials}`}
                      width={660}
                      height={880}
                      loading="lazy"
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-8 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="space-y-1.5 border-b border-[var(--border)] pb-4">
                    <h3 className="font-display text-[34px] font-medium text-[#F4EFE6] leading-tight">
                      {doc.name}
                    </h3>
                    <p className="text-[15px] font-medium text-[#DFC184]">
                      {doc.credentials}
                    </p>
                    <p className="text-[14px] text-[#B8B0A2] tabular">
                      {doc.role} · {doc.yearsExperience} years experience
                    </p>
                  </div>

                  <p className="text-[16px] text-[#F4EFE6] leading-relaxed max-w-[65ch]">
                    {doc.bio}
                  </p>
                  <p className="text-[15px] text-[#B8B0A2] leading-relaxed max-w-[65ch]">
                    {doc.consultationStyle}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] pt-1">
                    <div className="flex items-start gap-2.5">
                      <Languages className="w-4 h-4 text-[#DFC184] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-[#B8B0A2]">Languages</dt>
                        <dd className="text-[#F4EFE6] font-medium">{doc.languages.join(", ")}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#DFC184] mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-[#B8B0A2]">Weekly hours (IST)</dt>
                        <dd className="text-[#F4EFE6] font-medium tabular">{doc.hoursSummary}</dd>
                      </div>
                    </div>
                  </dl>

                  <div className="space-y-2">
                    <p className="text-[14px] text-[#B8B0A2]">Treatments performed</p>
                    <div className="flex flex-wrap gap-2">
                      {doc.treatmentSlugs.map((slug) => {
                        const tx = getTreatmentBySlug(slug);
                        if (!tx) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/treatments/${slug}/`}
                            className="inline-flex items-center min-h-[38px] px-3.5 rounded-full border border-[var(--border-strong)] bg-[#09090B] text-[14px] text-[#F4EFE6] hover:border-[#DFC184] hover:text-[#DFC184] transition-colors"
                          >
                            {tx.shortName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/book/?doctor=${doc.id}`}
                      className="btn-champagne min-h-[46px] px-6"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      Book with {doc.shortName}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 lg:py-24 bg-[#0E0E11]">
        <div className="arosa-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-[58ch]">
              <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#F4EFE6]">
                Patient reviews
              </h2>
              <p className="text-[15px] text-[#B8B0A2]">
                Sample entries for layout review — replaced with approved Google reviews prior to launch.
              </p>
            </div>
            <Link href="/book/" className="btn-noir-outline">
              Book a visit
              <ArrowRight className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS.map((r) => (
              <blockquote
                key={r.id}
                className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 space-y-4"
              >
                <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#DFC184] text-[#DFC184]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-[14px] text-[#B8B0A2] tabular">
                    {r.month} · {r.treatmentContext}
                  </span>
                </div>
                <p className="text-[15px] text-[#F4EFE6] leading-relaxed">
                  “{r.quote}”
                </p>
                <footer className="text-[14px] text-[#B8B0A2]">
                  <span className="text-[#F4EFE6] font-semibold">{r.author}</span> · {r.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
