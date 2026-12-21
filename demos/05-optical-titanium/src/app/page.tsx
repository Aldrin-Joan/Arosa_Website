import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MessageCircle, Star } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { REVIEWS } from "@/data/reviews";
import { HomeSlotStrip } from "@/components/HomeSlotStrip";
import { OpticalWipeViewer } from "@/components/OpticalWipeViewer";

const HARDWARE_ITEMS = [
  {
    title: "In-house 3D CBCT imaging",
    detail:
      "Captures bone depth, sinus position, and nerve pathways in under 20 seconds so implant and wisdom-tooth surgeries are planned digitally first.",
    image: "/images/tech-cbct.webp",
    alt: "White CBCT 3D dental imaging scanner in a pale-grey radiology suite",
    href: "/gallery/?cat=equipment",
  },
  {
    title: "Optical intraoral scanning",
    detail:
      "Handheld digital capture replaces messy putty impressions for crowns, clear aligners, and check-up baselines with instant screen review.",
    image: "/images/tech-scanner.webp",
    alt: "Chairside digital scan cart beside a frosted glass clinic door",
    href: "/treatments/clear-aligner-consultation/",
  },
  {
    title: "Class-B vacuum sterilization",
    detail:
      "Every handpiece and surgical kit runs through sealed pouching and tracked autoclave cycles, opened only at chairside before your visit.",
    image: "/images/tech-sterilization.webp",
    alt: "Stainless steel Class-B autoclave with sealed blue-and-white sterilization pouches",
    href: "/gallery/?cat=sterilization",
  },
];

export default function HomePage() {
  const flagshipTx = TREATMENTS.find((t) => t.slug === "clear-aligner-consultation");

  return (
    <>
      {/* 1. Split-Stage Hero (Taste Skill dealt direction) */}
      <section className="bg-[var(--bg)]">
        <div className="opt-container py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Scrolling Stage */}
            <div className="lg:col-span-7 flex flex-col justify-center lg:py-8 space-y-6">
              <h1 className="font-display font-semibold text-[clamp(2.35rem,4.9vw,4.25rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink)] max-w-[16ch]">
                Precision dental care in Indiranagar.
              </h1>

              <p className="text-[17px] sm:text-[18px] text-[var(--muted)] max-w-[54ch] leading-relaxed">
                Four MDS specialists working from one shared digital record—with on-site CBCT imaging, optical scanning, and real-time online slot booking.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/book/" className="btn-primary text-[15px] px-6 min-h-[48px]">
                  Book an appointment
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-[15px] px-5 min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  WhatsApp clinic
                </a>
              </div>

              <HomeSlotStrip />

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-3 text-[14px] tabular">
                <div>
                  <dt className="text-[var(--muted)]">Specialists</dt>
                  <dd className="font-display text-[22px] font-semibold text-[var(--ink)]">4 MDS doctors</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Weekdays (IST)</dt>
                  <dd className="font-medium text-[var(--ink)] leading-snug mt-0.5">
                    10:00–13:00
                    <br />
                    17:00–20:00
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[var(--muted)]">Saturday (IST)</dt>
                  <dd className="font-medium text-[var(--ink)] leading-snug mt-0.5">
                    10:00–14:00
                    <br />
                    Sunday closed
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Sticky Visual Stage (Single LCP image: fetchpriority="high") */}
            <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
              <figure className="overflow-hidden rounded-[2px] bg-[var(--surface-alt)]">
                <div className="w-full aspect-[4/3] lg:aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/hero-operatory.webp"
                    alt="Daylight dental operatory suite with matte slate chair and overhead surgical microscope"
                    width={900}
                    height={1200}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between gap-3 text-[14px]">
                  <span className="text-[var(--ink)] font-medium">
                    Operatory 01 · Surgical microscope suite
                  </span>
                  <Link
                    href="/gallery/"
                    className="text-[var(--accent)] font-semibold whitespace-nowrap hover:underline underline-offset-4"
                  >
                    Tour clinic
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Diagnostic Hardware Proof (NO icon-card soup) */}
      <section className="bg-[var(--surface-alt)] py-20 lg:py-24">
        <div className="opt-container space-y-12">
          <div className="max-w-[60ch] space-y-3">
            <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
              Diagnostics inside the clinic
            </h2>
            <p className="text-[16px] text-[var(--muted)] leading-relaxed">
              We invest in imaging and sterilization hardware that reduces extra trips across town and cuts guesswork out of treatment plans.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {HARDWARE_ITEMS.map((hw) => (
              <article key={hw.title} className="flex flex-col gap-4">
                <Link
                  href={hw.href}
                  className="block w-full aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--surface)]"
                >
                  <img
                    src={hw.image}
                    alt={hw.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
                <div className="space-y-2">
                  <h3 className="font-display text-[20px] font-semibold text-[var(--ink)]">
                    {hw.title}
                  </h3>
                  <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                    {hw.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Treatments Index (Open editorial rows, each links to dedicated /treatments/[slug]) */}
      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="opt-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[56ch] space-y-2">
              <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                Treatments and durations
              </h2>
              <p className="text-[16px] text-[var(--muted)]">
                Every treatment has its own page with step-by-step visits, recovery notes, and procedure-specific FAQs.
              </p>
            </div>
            <Link
              href="/treatments/"
              className="btn-secondary text-[14px] self-start md:self-auto"
            >
              View all 8 treatments
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {TREATMENTS.map((tx) => (
              <Link
                key={tx.slug}
                href={`/treatments/${tx.slug}/`}
                className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-[var(--bg)] px-2 -mx-2 transition-colors"
              >
                <div className="md:col-span-4 font-display text-[19px] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {tx.name}
                </div>
                <div className="md:col-span-5 text-[15px] text-[var(--muted)] leading-relaxed">
                  {tx.summary}
                </div>
                <div className="md:col-span-2 flex items-center gap-1.5 text-[14px] text-[var(--ink)] font-medium tabular">
                  <Clock className="w-4 h-4 text-[var(--signal)] shrink-0" aria-hidden="true" />
                  {tx.durationMin} min
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowRight className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Four Specialists Teaser */}
      <section className="bg-[var(--bg)] py-20 lg:py-24">
        <div className="opt-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[54ch] space-y-2">
              <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                Four specialists under one roof
              </h2>
              <p className="text-[16px] text-[var(--muted)]">
                Choose the doctor whose specialty fits your visit, or pick “Any available doctor” for the earliest slot.
              </p>
            </div>
            <Link href="/about/" className="btn-secondary text-[14px] self-start md:self-auto">
              Full profiles &amp; story
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS.map((d) => (
              <article key={d.id} className="flex flex-col gap-3">
                <Link
                  href={`/about/#${d.slug}`}
                  className="block w-full aspect-[3/4] overflow-hidden rounded-[2px] bg-[var(--surface-alt)]"
                >
                  <img
                    src={d.photo}
                    alt={`Portrait of ${d.name}, ${d.credentials}`}
                    width={660}
                    height={880}
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </Link>
                <div className="space-y-1">
                  <h3 className="font-display text-[19px] font-semibold text-[var(--ink)]">
                    {d.name}
                  </h3>
                  <p className="text-[14px] font-medium text-[var(--accent)]">
                    {d.credentials}
                  </p>
                  <p className="text-[14px] text-[var(--muted)] tabular">
                    {d.role} · {d.yearsExperience} yrs
                  </p>
                </div>
                <Link
                  href={`/book/?doctor=${d.id}`}
                  className="mt-auto pt-2 inline-flex items-center gap-1.5 min-h-[40px] text-[14px] font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                >
                  Book with {d.shortName}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Imaging Chamber — Flagship Before / After Optical Wipe Viewer */}
      {flagshipTx?.beforeAfter && (
        <section className="bg-[var(--chamber-bg)] py-20 lg:py-24">
          <div className="opt-container space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-[58ch] space-y-2">
                <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--chamber-ink)]">
                  Compare clinical outcomes clearly
                </h2>
                <p className="text-[16px] text-[var(--chamber-muted)]">
                  Use the buttons, slider, or 2× optical loupe below to inspect tooth edges and natural enamel shading.
                </p>
              </div>
              <Link
                href={`/treatments/${flagshipTx.slug}/`}
                className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-semibold text-[var(--chamber-signal)] hover:underline underline-offset-4"
              >
                Read full treatment guide
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <OpticalWipeViewer {...flagshipTx.beforeAfter} />
          </div>
        </section>
      )}

      {/* 6. Patient Reviews (Grounded sample copy, clear disclosure) */}
      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="opt-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[58ch] space-y-2">
              <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                What patients say
              </h2>
              <p className="text-[15px] text-[var(--muted)]">
                Placeholder layout samples below — replaced verbatim with verified Google Business Profile reviews at launch.
              </p>
            </div>
            <Link href="/about/#reviews" className="btn-secondary text-[14px] self-start md:self-auto">
              All reviews
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((r) => (
              <blockquote
                key={r.id}
                className="bg-[var(--bg)] rounded-[2px] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[var(--signal)] text-[var(--signal)]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-2 text-[14px] text-[var(--muted)] tabular">{r.month}</span>
                  </div>
                  <p className="text-[15px] text-[var(--ink)] leading-relaxed">
                    “{r.quote}”
                  </p>
                </div>
                <footer className="text-[14px] text-[var(--muted)] pt-3 border-t border-[var(--border)]">
                  <div className="font-semibold text-[var(--ink)]">{r.author}</div>
                  <div>
                    {r.treatmentContext} · {r.source}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Visit & Hours Band */}
      <section className="bg-[var(--surface-alt)] py-16 lg:py-20">
        <div className="opt-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display font-semibold text-[clamp(1.65rem,2.6vw,2.25rem)] text-[var(--ink)] leading-tight">
              Visit Arosa Dental Clinic
            </h2>
            <p className="text-[16px] text-[var(--ink)]">{CLINIC.address}</p>
            <p className="text-[15px] text-[var(--muted)]">
              {CLINIC.landmark} · {CLINIC.parkingNote}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link href="/book/" className="btn-primary min-h-[48px] px-6">
              Choose a time slot
            </Link>
            <a
              href={CLINIC.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary min-h-[48px] px-5"
            >
              Directions
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
