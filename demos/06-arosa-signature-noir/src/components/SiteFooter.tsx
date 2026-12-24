import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { ArosaBrandMark } from "./ArosaBrandMark";

export function SiteFooter() {
  return (
    <footer className="bg-[#060608] border-t border-[var(--gold-line)] text-[#F4EFE6]">
      <div className="arosa-container py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Landmark */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center">
              <ArosaBrandMark />
            </Link>
            <p className="text-[15px] text-[#B8B0A2] max-w-[36ch] leading-relaxed">
              Four MDS dental specialists in Indiranagar with in-house 3D CBCT imaging, optical scanning, and transparent online scheduling.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-noir-outline min-h-[44px] text-[14px]"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={CLINIC.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-[14px] font-medium text-[#DFC184] hover:underline underline-offset-4"
              >
                Google Maps
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[14px] font-semibold text-[#F4EFE6]">Clinic</h2>
            <ul className="space-y-1 text-[14px] text-[#B8B0A2]">
              {[
                { href: "/about/", label: "About & 4 doctors" },
                { href: "/treatments/", label: "All 8 treatments" },
                { href: "/gallery/", label: "Clinic gallery" },
                { href: "/faq/", label: "Clinic & doctor FAQ" },
                { href: "/contact/", label: "Contact & hours" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[38px] hover:text-[#DFC184] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Actions */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[14px] font-semibold text-[#F4EFE6]">Appointments</h2>
            <ul className="space-y-1 text-[14px] text-[#B8B0A2]">
              <li>
                <Link
                  href="/book/"
                  className="inline-flex items-center min-h-[38px] hover:text-[#DFC184] transition-colors"
                >
                  Book a slot
                </Link>
              </li>
              <li>
                <Link
                  href="/book/?tab=mine"
                  className="inline-flex items-center min-h-[38px] hover:text-[#DFC184] transition-colors"
                >
                  My appointments
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/guided-dental-implants-3d/"
                  className="inline-flex items-center min-h-[38px] hover:text-[#DFC184] transition-colors"
                >
                  Guided implants (3D)
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/clear-aligner-consultation/"
                  className="inline-flex items-center min-h-[38px] hover:text-[#DFC184] transition-colors"
                >
                  Clear aligners
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-[14px] font-semibold text-[#F4EFE6]">Visit & hours (IST)</h2>
            <div className="space-y-2 text-[14px] text-[#B8B0A2]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFC184] mt-1 shrink-0" aria-hidden="true" />
                <span>
                  {CLINIC.addressLine1}, {CLINIC.addressLine2}
                  <br />
                  <span className="text-[#B8B0A2]">{CLINIC.landmark}</span>
                </span>
              </p>
              <p className="flex items-center gap-2.5 tabular">
                <Phone className="w-4 h-4 text-[#DFC184] shrink-0" aria-hidden="true" />
                <a href={CLINIC.phoneHref} className="hover:text-[#DFC184]">
                  {CLINIC.phone}
                </a>
                <span>·</span>
                <a href={CLINIC.mobileHref} className="hover:text-[#DFC184]">
                  {CLINIC.mobile}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DFC184] shrink-0" aria-hidden="true" />
                <a href={`mailto:${CLINIC.email}`} className="hover:text-[#DFC184]">
                  {CLINIC.email}
                </a>
              </p>
            </div>
            <dl className="text-[14px] text-[#B8B0A2] space-y-1 pt-2 border-t border-[var(--border)] tabular">
              {CLINIC.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="text-[#F4EFE6] text-right">{h.display}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Close */}
        <div
          aria-hidden="true"
          className="pt-8 border-t border-[var(--border)] overflow-hidden"
        >
          <div className="font-display font-medium text-[clamp(3.2rem,11vw,9.2rem)] leading-[0.86] tracking-[0.18em] text-[#F4EFE6]/[0.06] text-center select-none">
            AROSA
          </div>
        </div>

        {/* Disclosure & Staff Preview */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-[14px] text-[#B8B0A2]">
          <p className="max-w-[78ch] leading-relaxed">{CLINIC.disclaimer}</p>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/staff/"
              className="inline-flex items-center min-h-[44px] text-[#DFC184] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Staff Portal preview
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
