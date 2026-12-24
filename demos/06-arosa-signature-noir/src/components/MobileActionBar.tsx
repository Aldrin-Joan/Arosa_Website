"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";

export function MobileActionBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  const isHiddenRoute =
    (pathname || "").startsWith("/book") || (pathname || "").startsWith("/staff");

  useEffect(() => {
    if (isHiddenRoute) return;
    const isHome = (pathname || "/") === "/";
    if (!isHome) {
      setShow(true);
      return;
    }
    const onScroll = () => {
      setShow(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, isHiddenRoute]);

  if (isHiddenRoute || !show) return null;

  return (
    <div
      role="region"
      aria-label="Quick clinic actions"
      className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-[#0E0E11]/96 border-t border-[var(--gold-line)] px-3 py-2.5 backdrop-blur-md"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={CLINIC.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[#141418] text-[14px] font-medium text-[#F4EFE6]"
        >
          <Phone className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
          Call
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[#141418] text-[14px] font-medium text-[#F4EFE6]"
        >
          <MessageCircle className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
          WhatsApp
        </a>
        <Link
          href="/book/"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#DFC184] text-[#09090B] text-[14px] font-semibold"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Book
        </Link>
      </div>
    </div>
  );
}
