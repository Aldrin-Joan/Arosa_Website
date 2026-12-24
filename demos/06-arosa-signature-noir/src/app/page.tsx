import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MessageCircle, Star } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { REVIEWS } from "@/data/reviews";
import { assetPath } from "@/lib/assetPath";
import { HomeSlotStrip } from "@/components/HomeSlotStrip";
import { NoirWipeViewer } from "@/components/NoirWipeViewer";
import {
  ParallaxHeroFrame,
  ParallaxWatermark,
  RevealBlock,
} from "@/components/MotionPrimitives";

const DIAGNOSTICS = [
  {
    title: "3D CBCT imaging",
    detail:
      "Measures bone height, sinus clearance, and nerve position in under 20 seconds inside the clinic before implant or surgical planning.",
    image: assetPath("/images/tech-cbct.webp"),
    alt: "CBCT 3D dental cone-beam imaging gantry inside a calm dark-toned radiology suite",
    href: "/gallery/?cat=equipment",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Optical intraoral scanning",
    detail:
      "Replaces putty impression moulds with fast digital 3D tooth capture reviewed chairside on screen.",
    image: assetPath("/images/tech-scanner.webp"),
    alt: "Chairside optical intraoral scanner console beside a frosted architectural partition",
    href: "/treatments/clear-aligner-consultation/",
    span: "lg:col-span-5 lg:mt-16",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Class-B vacuum sterilization",
    detail:
      "Individual sealed pouches and traceable autoclave cycles opened strictly in front of you before care begins.",
    image: assetPath("/images/tech-sterilization.webp"),
    alt: "Stainless steel Class-B vacuum autoclave with neatly sealed sterile pouches and titanium cassettes",
    href: "/gallery/?cat=sterilization",
    span: "lg:col-span-8 lg:col-start-3",
    aspect: "aspect-[16/9]",
  },
];

export default function HomePage() {
  const flagshipTx = TREATMENTS.find(
    (t) => t.slug === "clear-aligner-consultation"
  );

  return (
    <>
      {/* 1. Celestia-Inspired Triptych Architectural Hero (NOT a boxy 55/45 split) */}
      <section className="relative bg-[#09090B] overflow-hidden pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="arosa-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Statement Zone */}
            <div className="lg:col-span-4 space-y-5 order-1">
              <h1 className="font-display font-medium text-[clamp(2.85rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.02em] text-[#F4EFE6]">
                Specialist dental care
              </h1>
              <p className="text-[16px] text-[#B8B0A2] leading-relaxed max-w-[38ch]">
                Four MDS specialists in Indiranagar with on-site 3D imaging, digital scans, and transparent online scheduling.
              </p>
              <div className="flex flex-wrap items-center gap-3 lg:hidden pt-1">
                <Link href="/book/" className="btn-champagne min-h-[48px] px-6">
                  Book an appointment
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-noir-outline min-h-[48px] px-5"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Center Sculptural Focal Frame (Single LCP image per route: fetchPriority="high") */}
            <div className="lg:col-span-4 order-2 flex justify-center">
              <ParallaxHeroFrame className="w-full max-w-[390px]">
                <figure className="relative overflow-hidden rounded-t-full rounded-b-[2px] border border-[var(--gold-line-strong)] bg-[#111114] p-2">
                  <div className="w-full aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2px] bg-[#060608]">
                    <img
                      src={assetPath("/images/hero-operatory.webp")}
                      alt="Arosa Dental Clinic operatory suite with matte slate dental chair and surgical microscope"
                      width={780}
                      height={1040}
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </figure>
              </ParallaxHeroFrame>
            </div>

            {/* Right Counter-Statement & Action Zone */}
            <div className="lg:col-span-4 order-3 space-y-5 lg:pl-8">
              <p className="font-display text-[clamp(2rem,3.3vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.015em] text-[#DFC184]">
                Clear plans in Indiranagar
              </p>
              <div className="hidden lg:flex flex-wrap items-center gap-3">
                <Link href="/book/" className="btn-champagne min-h-[48px] px-7">
                  Book an appointment
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-noir-outline min-h-[48px] px-5"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <dl className="grid grid-cols-2 gap-4 pt-3 border-t border-[var(--border)] text-[14px] tabular">
                <div>
                  <dt className="text-[#B8B0A2]">Weekdays (IST)</dt>
                  <dd className="text-[#F4EFE6] font-medium mt-0.5 leading-snug">
                    10:00–13:00
                    <br />
                    17:00–20:00
                  </dd>
                </div>
                <div>
                  <dt className="text-[#B8B0A2]">Saturday (IST)</dt>
                  <dd className="text-[#F4EFE6] font-medium mt-0.5 leading-snug">
                    10:00–14:00
                    <br />
                    Sunday closed
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Live Next Available Today Quick-Jump Bar */}
          <div className="mt-10 lg:mt-14 relative z-20">
            <HomeSlotStrip />
          </div>
        </div>

        {/* Monumental Architectural Watermark (Celestia lower-stage echo) */}
        <ParallaxWatermark
          text="AROSA DENTAL"
          className="mt-4 lg:mt-2 text-center font-display font-medium text-[clamp(2.8rem,10.5vw,9.2rem)] leading-[0.9] tracking-[0.14em] text-[#F4EFE6]/[0.04] whitespace-nowrap"
        />
      </section>

      {/* 2. Uneven-Photographs Diagnostic Hardware Showcase */}
      <section className="bg-[#0E0E11] py-20 lg:py-28 border-t border-[var(--border)]">
        <div className="arosa-container space-y-14">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-[56ch]">
              <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] text-[#F4EFE6]">
                Diagnostics inside the clinic
              </h2>
              <p className="text-[16px] text-[#B8B0A2] leading-relaxed">
                Imaging and sterilization sit on the same floor so treatment planning happens with real measurements rather than outside referrals.
              </p>
            </div>
            <Link href="/gallery/" className="btn-noir-outline self-start md:self-auto">
              Tour the clinic
              <ArrowRight className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14 items-start">
            {DIAGNOSTICS.map((hw) => (
              <RevealBlock key={hw.title} className={`${hw.span} flex flex-col gap-4`}>
                <Link
                  href={hw.href}
                  className={`group block w-full ${hw.aspect} overflow-hidden rounded-[2px] border border-[var(--gold-line)] bg-[#111114]`}
                >
                  <img
                    src={hw.image}
                    alt={hw.alt}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </Link>
                <div className="space-y-1.5">
                  <h3 className="font-display text-[28px] font-medium text-[#F4EFE6]">
                    {hw.title}
                  </h3>
                  <p className="text-[15px] text-[#B8B0A2] leading-relaxed max-w-[56ch]">
                    {hw.detail}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Treatments Editorial Directory */}
      <section className="bg-[#09090B] py-20 lg:py-28 border-t border-[var(--border)]">
        <div className="arosa-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-[56ch]">
              <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] text-[#F4EFE6]">
                Eight focused treatments
              </h2>
              <p className="text-[16px] text-[#B8B0A2]">
                Each procedure has its own guide covering visit stages, recovery time, and treatment-specific FAQs.
              </p>
            </div>
            <Link href="/treatments/" className="btn-champagne self-start md:self-auto">
              Explore all 8
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-[var(--gold-line)] divide-y divide-[var(--border)]">
            {TREATMENTS.map((tx) => (
              <Link
                key={tx.slug}
                href={`/treatments/${tx.slug}/`}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-[#111114] px-3 -mx-3 transition-colors"
              >
                <div className="md:col-span-4 font-display text-[26px] font-medium text-[#F4EFE6] group-hover:text-[#DFC184] transition-colors leading-tight">
                  {tx.name}
                </div>
                <div className="md:col-span-5 text-[15px] text-[#B8B0A2] leading-relaxed">
                  {tx.summary}
                </div>
                <div className="md:col-span-2 inline-flex items-center gap-1.5 text-[14px] text-[#DFC184] font-medium tabular">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {tx.durationMin} min
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowRight
                    className="w-5 h-5 text-[#B8B0A2] group-hover:text-[#DFC184] group-hover:translate-x-1 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Four Specialists Gallery */}
      <section className="bg-[#0E0E11] py-20 lg:py-28 border-t border-[var(--border)]">
        <div className="arosa-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-[54ch]">
              <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] text-[#F4EFE6]">
                Four MDS specialists
              </h2>
              <p className="text-[16px] text-[#B8B0A2]">
                Select the doctor matched to your concern, or choose “Any available doctor” for the earliest IST time.
              </p>
            </div>
            <Link href="/about/" className="btn-noir-outline self-start md:self-auto">
              Full profiles & hours
              <ArrowRight className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {DOCTORS.map((d) => (
              <article key={d.id} className="group flex flex-col gap-4">
                <Link
                  href={`/about/#${d.slug}`}
                  className="block w-full aspect-[3/4] overflow-hidden rounded-[2px] border border-[var(--gold-line)] bg-[#141418]"
                >
                  <img
                    src={d.photo}
                    alt={`Portrait of ${d.name}, ${d.credentials}`}
                    width={660}
                    height={880}
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </Link>
                <div className="space-y-1">
                  <h3 className="font-display text-[26px] font-medium text-[#F4EFE6] leading-tight">
                    {d.name}
                  </h3>
                  <p className="text-[14px] font-medium text-[#DFC184]">
                    {d.credentials}
                  </p>
                  <p className="text-[14px] text-[#B8B0A2] tabular">
                    {d.role} · {d.yearsExperience} yrs
                  </p>
                </div>
                <Link
                  href={`/book/?doctor=${d.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 min-h-[42px] text-[14px] font-semibold text-[#F4EFE6] underline decoration-[#DFC184]/70 underline-offset-4 hover:text-[#DFC184]"
                >
                  Book with {d.shortName}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dark-Chamber Before / After Reveal */}
      {flagshipTx?.beforeAfter && (
        <section className="bg-[#09090B] py-20 lg:py-28 border-t border-[var(--border)]">
          <div className="arosa-container space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2.5 max-w-[58ch]">
                <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] text-[#F4EFE6]">
                  Compare outcomes clearly
                </h2>
                <p className="text-[16px] text-[#B8B0A2]">
                  Use the discrete buttons, hairline slider, or 2× loupe to inspect tooth alignment and enamel shade.
                </p>
              </div>
              <Link
                href={`/treatments/${flagshipTx.slug}/`}
                className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-medium text-[#DFC184] hover:underline underline-offset-4"
              >
                Read clear aligner guide
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <NoirWipeViewer {...flagshipTx.beforeAfter} />
          </div>
        </section>
      )}

      {/* 6. Grounded Reviews & Visit Summary */}
      <section className="bg-[#0E0E11] py-20 lg:py-28 border-t border-[var(--border)]">
        <div className="arosa-container space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-[58ch]">
              <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] text-[#F4EFE6]">
                Patient notes
              </h2>
              <p className="text-[15px] text-[#B8B0A2]">
                Sample layout entries below — replaced verbatim with verified Google Business Profile reviews before launch.
              </p>
            </div>
            <Link href="/about/#reviews" className="btn-noir-outline self-start md:self-auto">
              Read all reviews
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((r) => (
              <blockquote
                key={r.id}
                className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#DFC184] text-[#DFC184]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-2 text-[14px] text-[#B8B0A2] tabular">
                      {r.month}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#F4EFE6] leading-relaxed">
                    “{r.quote}”
                  </p>
                </div>
                <footer className="text-[14px] text-[#B8B0A2] pt-4 border-t border-[var(--border)]">
                  <div className="font-semibold text-[#F4EFE6]">{r.author}</div>
                  <div>
                    {r.treatmentContext} · {r.source}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Grounded Visit Callout */}
          <div className="bg-[#141418] border border-[var(--gold-line-strong)] rounded-[2px] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="font-display font-medium text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.06] text-[#F4EFE6]">
                Visit Arosa Dental Clinic
              </h2>
              <p className="text-[16px] text-[#F4EFE6]">{CLINIC.address}</p>
              <p className="text-[15px] text-[#B8B0A2]">
                {CLINIC.landmark} · {CLINIC.parkingNote}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link href="/book/" className="btn-champagne min-h-[48px] px-7">
                Pick an IST time slot
              </Link>
              <a
                href={CLINIC.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-noir-outline min-h-[48px] px-5"
              >
                Directions
                <ArrowUpRight className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
