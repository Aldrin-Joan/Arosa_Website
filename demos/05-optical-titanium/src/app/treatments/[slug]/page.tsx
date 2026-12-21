import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, ChevronRight, MessageCircle } from "lucide-react";
import { TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import { getDoctorsForTreatment } from "@/data/doctors";
import { getWhatsAppUrl } from "@/data/clinic";
import { OpticalWipeViewer } from "@/components/OpticalWipeViewer";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tx = getTreatmentBySlug(slug);
  if (!tx) return { title: "Treatment not found" };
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-[var(--bg)] py-10 lg:py-16">
        <div className="opt-container space-y-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <Link href="/treatments/" className="hover:text-[var(--ink)]">Treatments</Link>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <span className="text-[var(--ink)] font-medium">{tx.shortName}</span>
          </nav>

          {/* Header & Hero Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-display font-semibold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
                {tx.name}
              </h1>
              <p className="text-[17px] text-[var(--muted)] leading-relaxed">
                {tx.summary}
              </p>

              {/* Spec Strip */}
              <dl className="grid grid-cols-2 gap-4 bg-[var(--surface-alt)] p-5 rounded-[2px] text-[14px] tabular">
                <div>
                  <dt className="text-[var(--muted)]">Typical slot</dt>
                  <dd className="font-semibold text-[var(--ink)] text-[16px] mt-0.5">
                    {tx.durationMin} minutes
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Visits needed</dt>
                  <dd className="font-semibold text-[var(--ink)] text-[16px] mt-0.5">
                    {tx.visitCountLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Comfort note</dt>
                  <dd className="font-medium text-[var(--ink)] mt-0.5">
                    {tx.comfortNote}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Specialists</dt>
                  <dd className="font-medium text-[var(--ink)] mt-0.5">
                    {docs.map((d) => d.shortName).join(", ")}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/book/?treatment=${tx.slug}`}
                  className="btn-primary min-h-[48px] px-6"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Book {tx.shortName}
                </Link>
                <a
                  href={getWhatsAppUrl(`Hi Arosa Dental Clinic, I have a question about ${tx.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary min-h-[48px] px-5"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--surface-alt)]">
                <img
                  src={tx.image}
                  alt={tx.imageAlt}
                  width={960}
                  height={720}
                  fetchPriority="high"
                  style={{ viewTransitionName: `tx-hero-${tx.slug}` }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Treatment Quick-Switch Rail */}
      <section className="bg-[var(--surface)] py-14 lg:py-20">
        <div className="opt-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-14">
            {/* Overview & Who it's for */}
            <div className="space-y-4">
              <h2 className="font-display text-[26px] font-semibold text-[var(--ink)]">
                What this treatment involves
              </h2>
              <p className="text-[16px] text-[var(--ink)] leading-relaxed max-w-[68ch]">
                {tx.overview}
              </p>

              <div className="pt-3 space-y-2.5">
                <h3 className="font-display text-[19px] font-semibold text-[var(--ink)]">
                  Who it is usually for
                </h3>
                <ul className="space-y-2 text-[16px] text-[var(--muted)] list-disc pl-5 max-w-[65ch]">
                  {tx.whoItsFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Process Steps */}
            <div className="space-y-5">
              <h2 className="font-display text-[26px] font-semibold text-[var(--ink)]">
                Step-by-step visit plan
              </h2>
              <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {tx.processSteps.map((st, idx) => (
                  <li key={st.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <div className="sm:col-span-3 text-[14px] font-semibold text-[var(--signal)] tabular">
                      Step {idx + 1} · {st.durationNote}
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <div className="font-display text-[18px] font-semibold text-[var(--ink)]">
                        {st.title}
                      </div>
                      <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Recovery Note */}
            <div className="bg-[var(--bg)] p-6 rounded-[2px] space-y-2">
              <h2 className="font-display text-[20px] font-semibold text-[var(--ink)]">
                Recovery &amp; aftercare
              </h2>
              <p className="text-[16px] text-[var(--muted)] leading-relaxed max-w-[66ch]">
                {tx.recoveryNote}
              </p>
            </div>

            {/* Matched Before / After Case (strictly inside Imaging Chamber) */}
            {tx.beforeAfter && (
              <div className="space-y-4">
                <h2 className="font-display text-[26px] font-semibold text-[var(--ink)]">
                  Before &amp; after case
                </h2>
                <OpticalWipeViewer {...tx.beforeAfter} />
              </div>
            )}

            {/* Procedure-Specific FAQ (strictly scoped to THIS treatment!) */}
            <div id="faq" className="space-y-5 scroll-mt-24">
              <div className="space-y-1.5">
                <h2 className="font-display text-[26px] font-semibold text-[var(--ink)]">
                  {tx.shortName} FAQ
                </h2>
                <p className="text-[15px] text-[var(--muted)]">
                  Questions specific to this procedure. For clinic hours, parking, sterilization, or our 4 doctors, see the{" "}
                  <Link href="/faq/" className="text-[var(--accent)] font-semibold underline underline-offset-4">
                    general clinic FAQ
                  </Link>
                  .
                </p>
              </div>
              <FaqAccordion
                headingId={`tx-faq-${tx.slug}`}
                showSearch={false}
                showToggleAll={false}
                items={tx.faqs.map((f, i) => ({
                  id: `${tx.slug}-q-${i}`,
                  question: f.question,
                  answer: f.answer,
                }))}
              />
            </div>
          </div>

          {/* Sticky Right Rail (Cross-treatment nav inspired by reference site's strength!) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[84px]">
            <div className="bg-[var(--bg)] border border-[var(--border)] rounded-[2px] p-5 space-y-3">
              <h2 className="font-display text-[17px] font-semibold text-[var(--ink)] pb-2 border-b border-[var(--border)]">
                All treatments
              </h2>
              <nav aria-label="Switch treatment">
                <ul className="space-y-1">
                  {TREATMENTS.map((other) => {
                    const active = other.slug === tx.slug;
                    return (
                      <li key={other.slug}>
                        <Link
                          href={`/treatments/${other.slug}/`}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between min-h-[42px] px-3 rounded-[4px] text-[14px] transition-colors ${
                            active
                              ? "bg-[var(--accent)] text-white font-semibold"
                              : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                          }`}
                        >
                          <span>{other.shortName}</span>
                          <span className={`tabular text-[13px] ${active ? "text-white/85" : "text-[var(--muted)]"}`}>
                            {other.durationMin}m
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[2px] p-5 space-y-4">
              <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                Ready to book {tx.shortName}?
              </h3>
              <p className="text-[14px] text-[var(--muted)] leading-relaxed">
                Eligible doctors: {docs.map((d) => d.name).join(", ")}.
              </p>
              <Link
                href={`/book/?treatment=${tx.slug}`}
                className="btn-primary w-full text-[14px]"
              >
                See free IST slots
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
