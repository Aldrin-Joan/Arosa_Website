import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";
import { MapFacade } from "@/components/MapFacade";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact & Hours",
  description:
    "Address, parking details, split Asia/Kolkata opening hours, phone, WhatsApp, and map directions for Arosa Dental Clinic in Indiranagar, Bengaluru.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#09090B] py-16 lg:py-24">
      <div className="arosa-container space-y-14">
        <div className="max-w-[78ch] space-y-4">
          <h1 className="font-display font-medium text-[clamp(2.8rem,4.8vw,4.3rem)] leading-[0.98] text-[#F4EFE6] text-balance">
            Contact &amp; opening hours
          </h1>
          <p className="text-[17px] text-[#B8B0A2] leading-relaxed max-w-[60ch]">
            Call reception, send a WhatsApp message, or pick a live IST slot directly from the online booking page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Address, Split Hours Table, Phone & WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-[28px] font-medium text-[#F4EFE6]">
                  Address & parking
                </h2>
                <p className="flex items-start gap-2.5 text-[15px] text-[#F4EFE6]">
                  <MapPin className="w-5 h-5 text-[#DFC184] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{CLINIC.address}</span>
                </p>
                <p className="text-[14px] text-[#B8B0A2] pl-7">
                  {CLINIC.landmark}
                  <br />
                  {CLINIC.parkingNote}
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-4 space-y-2.5 text-[15px] tabular">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  <a href={CLINIC.phoneHref} className="text-[#F4EFE6] hover:text-[#DFC184]">
                    {CLINIC.phone} (Landline)
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  <a href={CLINIC.mobileHref} className="text-[#F4EFE6] hover:text-[#DFC184]">
                    {CLINIC.mobile} (Mobile)
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  <a href={`mailto:${CLINIC.email}`} className="text-[#F4EFE6] hover:text-[#DFC184]">
                    {CLINIC.email}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/book/" className="btn-champagne">
                  Book appointment
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-noir-outline"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  WhatsApp clinic
                </a>
              </div>
            </div>

            {/* Split Asia/Kolkata Hours Table */}
            <div className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[28px] font-medium text-[#F4EFE6]">
                  Hours (Asia/Kolkata)
                </h2>
                <a
                  href={CLINIC.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] text-[#DFC184] hover:underline underline-offset-4"
                >
                  Maps
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <table className="w-full text-left border-collapse text-[14px] tabular">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[#B8B0A2]">
                    <th className="py-2.5 font-medium">Days</th>
                    <th className="py-2.5 font-medium">Morning</th>
                    <th className="py-2.5 font-medium text-right">Evening</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {CLINIC.hours.map((row) => (
                    <tr key={row.days}>
                      <td className="py-3 text-[#F4EFE6] font-medium">{row.days}</td>
                      <td className="py-3 text-[#F4EFE6]">{row.morning || "Closed"}</td>
                      <td className="py-3 text-[#B8B0A2] text-right">
                        {row.evening || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Map Facade + General Inquiry Form */}
          <div className="lg:col-span-7 space-y-8">
            <MapFacade />
            <ContactInquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
