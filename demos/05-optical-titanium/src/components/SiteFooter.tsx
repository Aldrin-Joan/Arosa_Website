import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import { OpticalApertureLogo } from "./OpticalApertureLogo";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--chamber-bg)] text-[var(--chamber-ink)] pb-[var(--mobile-bar-h)] md:pb-0">
      <div className="opt-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 min-h-[44px]">
              <OpticalApertureLogo className="w-7 h-7" invert />
              <span className="font-display font-semibold text-[20px] tracking-[-0.02em] text-[var(--chamber-ink)]">
                {CLINIC.name}
              </span>
            </Link>
            <p className="text-[15px] text-[var(--chamber-muted)] max-w-[38ch] leading-relaxed">
              {CLINIC.address}
              <br />
              <span className="text-[var(--chamber-ink)]">{CLINIC.landmark}</span>
            </p>
            <div className="flex flex-col gap-1.5 text-[15px] tabular">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center gap-2.5 min-h-[44px] text-[var(--chamber-ink)] hover:text-[var(--chamber-signal)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--chamber-signal)]" aria-hidden="true" />
                {CLINIC.phone} (Landline)
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-[44px] text-[var(--chamber-ink)] hover:text-[var(--chamber-signal)] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[var(--chamber-signal)]" aria-hidden="true" />
                WhatsApp {CLINIC.mobile}
              </a>
              <a
                href={`mailto:${CLINIC.email}`}
                className="inline-flex items-center gap-2.5 min-h-[44px] text-[var(--chamber-muted)] hover:text-[var(--chamber-ink)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {CLINIC.email}
              </a>
            </div>
          </div>

          {/* Clinic Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-[16px] font-semibold text-[var(--chamber-ink)]">
              Clinic hours (IST)
            </h2>
            <ul className="space-y-3 text-[14px] text-[var(--chamber-muted)] tabular">
              {CLINIC.hours.map((h) => (
                <li key={h.days}>
                  <div className="text-[var(--chamber-ink)] font-medium">{h.days}</div>
                  <div>{h.display}</div>
                </li>
              ))}
            </ul>
            <a
              href={CLINIC.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] text-[14px] font-medium text-[var(--chamber-signal)] hover:underline underline-offset-4"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Open Google Maps directions
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-[16px] font-semibold text-[var(--chamber-ink)]">
              Clinic
            </h2>
            <ul className="flex flex-col text-[14px]">
              {[
                { href: "/", label: "Home" },
                { href: "/about/", label: "About & 4 doctors" },
                { href: "/treatments/", label: "Treatments" },
                { href: "/gallery/", label: "Gallery & events" },
                { href: "/faq/", label: "Clinic & doctor FAQ" },
                { href: "/contact/", label: "Contact" },
                { href: "/book/", label: "Book appointment" },
                { href: "/staff/", label: "Staff portal preview" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[40px] text-[var(--chamber-muted)] hover:text-[var(--chamber-ink)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-[16px] font-semibold text-[var(--chamber-ink)]">
              Treatments
            </h2>
            <ul className="flex flex-col text-[14px]">
              {TREATMENTS.map((tx) => (
                <li key={tx.slug}>
                  <Link
                    href={`/treatments/${tx.slug}/`}
                    className="inline-flex items-center min-h-[38px] text-[var(--chamber-muted)] hover:text-[var(--chamber-ink)] transition-colors"
                  >
                    {tx.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 space-y-3 text-[14px] text-[var(--chamber-muted)]">
          <p className="max-w-[82ch] leading-relaxed">{CLINIC.disclaimer}</p>
          <p className="max-w-[82ch] leading-relaxed">
            Open-licensed reference photo credit:{" "}
            <a
              href="https://commons.wikimedia.org/w/index.php?curid=51397234"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--chamber-ink)] underline underline-offset-4 hover:text-[var(--chamber-signal)]"
            >
              “Root analogue ceramic dental implant vs titanium screw type implant”
            </a>{" "}
            by Logicwhatelse,{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--chamber-ink)] underline underline-offset-4 hover:text-[var(--chamber-signal)]"
            >
              CC BY-SA 4.0
            </a>
            , via Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>
  );
}
