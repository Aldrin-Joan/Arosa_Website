import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { MapFacade } from "@/components/MapFacade";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Reach Arosa Dental Clinic in Indiranagar, Bengaluru — split IST timings, phone, landline, WhatsApp, landmarks, parking, and directions.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <section className="bg-[var(--bg)] py-14 lg:py-20">
      <div className="opt-container space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[60ch] space-y-3">
            <h1 className="font-display font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              Visit or reach the clinic
            </h1>
            <p className="text-[17px] text-[var(--muted)] leading-relaxed">
              Call, WhatsApp the front desk, or reserve a confirmed slot online directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={CLINIC.phoneHref} className="btn-secondary tabular">
              <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              {CLINIC.phone}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              WhatsApp
            </a>
            <Link href="/book/" className="btn-primary">
              Book a slot
            </Link>
          </div>
        </div>

        {/* Address / Hours + Lite Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-6 space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display text-[19px] font-semibold text-[var(--ink)] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  Address &amp; landmark
                </h2>
                <p className="text-[15px] text-[var(--ink)] leading-relaxed">
                  {CLINIC.addressLine1}
                  <br />
                  {CLINIC.addressLine2}
                </p>
                <p className="text-[14px] text-[var(--muted)] leading-relaxed">
                  {CLINIC.landmark}
                  <br />
                  {CLINIC.parkingNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-2.5 text-[15px] tabular">
                <h2 className="font-display text-[19px] font-semibold text-[var(--ink)]">
                  Clinic hours (IST)
                </h2>
                <table className="w-full text-left text-[14px]">
                  <tbody className="divide-y divide-[var(--border)]">
                    {CLINIC.hours.map((h) => (
                      <tr key={h.days}>
                        <th scope="row" className="py-2.5 pr-3 font-medium text-[var(--ink)]">
                          {h.days}
                        </th>
                        <td className="py-2.5 text-right text-[var(--muted)]">
                          {h.display}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-2 text-[15px] tabular">
                <a
                  href={CLINIC.phoneHref}
                  className="flex items-center gap-2.5 min-h-[40px] text-[var(--ink)] hover:text-[var(--accent)] font-medium"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  {CLINIC.phone} (Landline)
                </a>
                <a
                  href={CLINIC.mobileHref}
                  className="flex items-center gap-2.5 min-h-[40px] text-[var(--ink)] hover:text-[var(--accent)] font-medium"
                >
                  <Phone className="w-4 h-4 text-[var(--signal)]" aria-hidden="true" />
                  {CLINIC.mobile} (Mobile / Emergency)
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 min-h-[40px] text-[var(--accent)] font-semibold hover:underline underline-offset-4"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-2.5 min-h-[40px] text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {CLINIC.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MapFacade />
          </div>
        </div>

        {/* General Inquiry Form */}
        <div className="max-w-2xl">
          <ContactInquiryForm />
        </div>
      </div>
    </section>
  );
}
