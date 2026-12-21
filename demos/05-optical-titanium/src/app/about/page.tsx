import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { getTreatmentBySlug } from "@/data/treatments";
import { REVIEWS } from "@/data/reviews";
import { CLINIC } from "@/data/clinic";

export const metadata: Metadata = {
  title: "About Us & Our 4 Doctors",
  description:
    "Meet the four MDS dental specialists at Arosa Dental Clinic in Indiranagar, Bengaluru, learn how we sterilize instruments, and read sample patient reviews.",
  alternates: { canonical: "/about/" },
};

const PROCESS_STEPS = [
  {
    title: "Scan & diagnose",
    detail: "Baseline intraoral scan and targeted low-dose imaging only where clinically needed.",
  },
  {
    title: "Written plan",
    detail: "Plain-language sequence separating urgent repairs from optional cosmetic steps.",
  },
  {
    title: "Focused treatment",
    detail: "Treated by the specialist trained for that procedure under sterile Class-B protocols.",
  },
  {
    title: "Scheduled follow-up",
    detail: "Clear aftercare notes and check-in reminders tied to your healing timeline.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro Band */}
      <section className="bg-[var(--bg)] py-14 lg:py-20">
        <div className="opt-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              Four specialists, one shared record
            </h1>
            <p className="text-[17px] text-[var(--muted)] leading-relaxed max-w-[54ch]">
              Most dental visits stall when X-rays, root canals, gums, and crowns are bounced between separate clinics. At {CLINIC.name}, all four MDS doctors review scans together in one daylight Indiranagar practice.
            </p>
            <p className="text-[16px] text-[var(--ink)] leading-relaxed max-w-[54ch]">
              We favour conservative dentistry: show you the image on screen first, keep healthy tooth structure intact, and never pressure you into unrequested procedures.
            </p>
          </div>
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[2px] bg-[var(--surface-alt)]">
              <div className="w-full aspect-[16/10] overflow-hidden">
                <img
                  src="/images/gallery-lounge.webp"
                  alt="Sunlit reception desk and quiet slate waiting area at Arosa Dental Clinic"
                  width={1120}
                  height={700}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 bg-[var(--surface)] border-t border-[var(--border)] text-[14px] text-[var(--muted)]">
                Reception &amp; daylight lounge · 12th Main Road, Indiranagar
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4-Step Process (Semantic <ol>, NO dotted circles!) */}
      <section className="bg-[var(--surface-alt)] py-16">
        <div className="opt-container space-y-8">
          <h2 className="font-display font-semibold text-[clamp(1.6rem,2.6vw,2.2rem)] text-[var(--ink)]">
            How every visit works
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((st, idx) => (
              <li key={st.title} className="space-y-2 border-t-2 border-[var(--ink)] pt-4">
                <div className="text-[14px] font-semibold text-[var(--signal)] tabular">
                  Phase {idx + 1}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-[var(--ink)]">
                  {st.title}
                </h3>
                <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                  {st.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* All 4 Full Doctor Profiles */}
      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="opt-container space-y-14">
          <div className="max-w-[60ch] space-y-2">
            <h2 className="font-display font-semibold text-[clamp(1.85rem,3vw,2.5rem)] text-[var(--ink)] leading-tight">
              Meet the four doctors
            </h2>
            <p className="text-[16px] text-[var(--muted)]">
              Each specialist manages their own schedule in real time, so you know who will treat you before you arrive.
            </p>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                id={doc.slug}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start scroll-mt-24"
              >
                <div className="lg:col-span-3">
                  <div className="w-full max-w-[280px] aspect-[3/4] overflow-hidden rounded-[2px] bg-[var(--surface-alt)]">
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

                <div className="lg:col-span-9 space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display text-[26px] font-semibold text-[var(--ink)]">
                      {doc.name}
                    </h3>
                    <p className="text-[16px] font-medium text-[var(--accent)]">
                      {doc.credentials}
                    </p>
                    <p className="text-[14px] text-[var(--muted)] tabular">
                      {doc.role} · {doc.yearsExperience} years experience · Speaks{" "}
                      {doc.languages.join(", ")}
                    </p>
                  </div>

                  <p className="text-[16px] text-[var(--ink)] leading-relaxed max-w-[66ch]">
                    {doc.bio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-[14px]">
                    <div className="bg-[var(--bg)] p-4 rounded-[2px]">
                      <div className="font-semibold text-[var(--ink)] mb-1">
                        Consultation approach
                      </div>
                      <p className="text-[var(--muted)] leading-relaxed">
                        {doc.consultationStyle}
                      </p>
                    </div>
                    <div className="bg-[var(--bg)] p-4 rounded-[2px]">
                      <div className="font-semibold text-[var(--ink)] mb-1">
                        Clinic hours (IST)
                      </div>
                      <p className="text-[var(--muted)] tabular leading-relaxed">
                        {doc.hoursSummary}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[14px] font-semibold text-[var(--ink)]">
                      Treatments offered
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {doc.treatmentSlugs.map((slug) => {
                        const tx = getTreatmentBySlug(slug);
                        if (!tx) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/treatments/${slug}/`}
                            className="inline-flex items-center min-h-[36px] px-3 rounded-[4px] bg-[var(--surface-alt)] text-[14px] text-[var(--ink)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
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
                      className="btn-primary text-[15px]"
                    >
                      Book with {doc.shortName}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Reviews */}
      <section id="reviews" className="bg-[var(--bg)] py-20 lg:py-24 scroll-mt-20">
        <div className="opt-container space-y-10">
          <div className="max-w-[60ch] space-y-2">
            <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.4rem)] text-[var(--ink)]">
              Patient reviews
            </h2>
            <p className="text-[15px] text-[var(--muted)]">
              Illustrative sample layout showing authentic review length and tone. Replace with approved verbatim Google Business Profile reviews before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS.map((r) => (
              <blockquote
                key={r.id}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-[2px] p-6 space-y-4"
              >
                <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[var(--signal)] text-[var(--signal)]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-[14px] text-[var(--muted)] tabular">
                    {r.month} · {r.source}
                  </span>
                </div>
                <p className="text-[16px] text-[var(--ink)] leading-relaxed">
                  “{r.quote}”
                </p>
                <footer className="text-[14px] text-[var(--muted)] pt-3 border-t border-[var(--border)]">
                  <strong className="text-[var(--ink)]">{r.author}</strong> — {r.treatmentContext}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
