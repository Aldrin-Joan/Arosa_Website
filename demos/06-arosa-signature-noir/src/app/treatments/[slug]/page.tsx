import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import { getDoctorsForTreatment } from "@/data/doctors";
import { NoirWipeViewer } from "@/components/NoirWipeViewer";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return TREATMENTS.map((tx) => ({ slug: tx.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tx = getTreatmentBySlug(slug);
  if (!tx) return { title: "Treatment" };
  return {
    title: tx.name,
    description: tx.summary,
    alternates: { canonical: `/treatments/${tx.slug}/` },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tx = getTreatmentBySlug(slug);
  if (!tx) notFound();

  const docs = getDoctorsForTreatment(tx.slug);
  const siblings = TREATMENTS.filter((t) => t.slug !== tx.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tx.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="bg-[#09090B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[var(--border)]">
        <div className="arosa-container space-y-8">
          <Link
            href="/treatments/"
            className="inline-flex items-center gap-2 min-h-[40px] text-[14px] text-[#DFC184] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All 8 treatments
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-display font-medium text-[clamp(2.2rem,3.6vw,3.35rem)] leading-[1.02] text-[#F4EFE6] text-balance">
                {tx.name}
              </h1>
              <p className="text-[17px] text-[#B8B0A2] leading-relaxed max-w-[54ch]">
                {tx.summary}
              </p>

              {/* Compact Spec Strip */}
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-[var(--gold-line)] py-4 text-[14px] tabular">
                <div>
                  <dt className="text-[#B8B0A2]">Slot length</dt>
                  <dd className="text-[#DFC184] font-semibold inline-flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {tx.durationMin} min
                  </dd>
                </div>
                <div>
                  <dt className="text-[#B8B0A2]">Visits</dt>
                  <dd className="text-[#F4EFE6] font-medium mt-0.5">{tx.visitCountLabel}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[#B8B0A2]">Comfort</dt>
                  <dd className="text-[#F4EFE6] font-medium mt-0.5">{tx.comfortNote}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/book/?treatment=${tx.slug}`}
                  className="btn-champagne min-h-[48px] px-7"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Book {tx.shortName}
                </Link>
                <a href="#faq" className="btn-noir-outline min-h-[48px] px-5">
                  Procedure FAQ
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="overflow-hidden rounded-[2px] border border-[var(--gold-line)] bg-[#111114] aspect-[16/10]"
                style={{ viewTransitionName: `tx-img-${tx.slug}` }}
              >
                <img
                  src={tx.image}
                  alt={tx.imageAlt}
                  width={960}
                  height={600}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sibling Switcher */}
      <section className="py-16 lg:py-24">
        <div className="arosa-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-16">
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
                Overview & who it suits
              </h2>
              <p className="text-[16px] text-[#F4EFE6] leading-relaxed max-w-[68ch]">
                {tx.overview}
              </p>
              <ul className="space-y-2.5 pt-2 text-[15px] text-[#B8B0A2] list-disc pl-5">
                {tx.whoItsFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Visit Timeline */}
            <div className="space-y-6">
              <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
                Visit steps
              </h2>
              <ol className="space-y-4 list-none p-0">
                {tx.processSteps.map((step) => (
                  <li
                    key={step.title}
                    className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="text-[17px] font-semibold text-[#F4EFE6]">
                        {step.title}
                      </h3>
                      <p className="text-[15px] text-[#B8B0A2] leading-relaxed max-w-[60ch]">
                        {step.detail}
                      </p>
                    </div>
                    <span className="text-[14px] text-[#DFC184] font-medium tabular whitespace-nowrap">
                      {step.durationNote}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Recovery Note */}
            <div className="bg-[#111114] border border-[var(--gold-line-strong)] rounded-[2px] p-6 space-y-2">
              <h2 className="font-display text-[28px] font-medium text-[#F4EFE6]">
                After your visit
              </h2>
              <p className="text-[15px] text-[#B8B0A2] leading-relaxed max-w-[66ch]">
                {tx.recoveryNote}
              </p>
            </div>

            {/* Before/After Case (where applicable) */}
            {tx.beforeAfter && (
              <div className="space-y-4">
                <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
                  Illustrative outcome preview
                </h2>
                <NoirWipeViewer {...tx.beforeAfter} />
              </div>
            )}

            {/* Specialists Offering This Treatment */}
            <div className="space-y-5">
              <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
                Specialists offering {tx.shortName}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {docs.map((d) => (
                  <div
                    key={d.id}
                    className="bg-[#111114] border border-[var(--border)] rounded-[2px] p-4 flex items-center gap-4"
                  >
                    <img
                      src={d.photo}
                      alt={`Portrait of ${d.name}`}
                      className="w-16 h-16 rounded-full object-cover object-[center_20%] border border-[var(--gold-line)] shrink-0"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <Link
                        href={`/about/#${d.slug}`}
                        className="font-semibold text-[15px] text-[#F4EFE6] hover:text-[#DFC184] block"
                      >
                        {d.name}
                      </Link>
                      <p className="text-[14px] text-[#B8B0A2] truncate">{d.role}</p>
                      <Link
                        href={`/book/?treatment=${tx.slug}&doctor=${d.id}`}
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-[#DFC184] hover:underline underline-offset-4"
                      >
                        Book slot
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strictly Procedure-Scoped FAQ */}
            <div id="faq" className="space-y-5 scroll-mt-28">
              <div className="space-y-1.5">
                <h2 className="font-display text-[34px] font-medium text-[#F4EFE6]">
                  Questions about {tx.shortName}
                </h2>
                <p className="text-[14px] text-[#B8B0A2]">
                  For clinic hours, parking, sterilization, or payments, visit the{" "}
                  <Link href="/faq/" className="text-[#DFC184] underline underline-offset-4">
                    general clinic FAQ
                  </Link>
                  .
                </p>
              </div>
              <FaqAccordion items={tx.faqs} />
            </div>
          </div>

          {/* Sticky Sibling Treatment Switcher */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-6">
            <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 space-y-4">
              <h2 className="font-display text-[24px] font-medium text-[#F4EFE6] border-b border-[var(--border)] pb-2.5">
                Other treatments
              </h2>
              <ul className="space-y-1">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/treatments/${s.slug}/`}
                      className="flex items-center justify-between gap-2 min-h-[42px] px-2 -mx-2 rounded-[2px] text-[14px] text-[#B8B0A2] hover:bg-[#19191E] hover:text-[#DFC184] transition-colors"
                    >
                      <span>{s.shortName}</span>
                      <span className="tabular text-[#B8B0A2]">{s.durationMin}m</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#141418] border border-[var(--gold-line-strong)] rounded-[2px] p-6 space-y-3">
              <h2 className="font-display text-[24px] font-medium text-[#F4EFE6]">
                Ready to schedule?
              </h2>
              <p className="text-[14px] text-[#B8B0A2] leading-relaxed">
                Pick a live IST slot matched to {tx.durationMin} minutes with any eligible specialist.
              </p>
              <Link
                href={`/book/?treatment=${tx.slug}`}
                className="btn-champagne w-full min-h-[46px]"
              >
                Book {tx.shortName}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
