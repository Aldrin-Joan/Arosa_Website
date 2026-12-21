"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";

export function MobileActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const hiddenRoute =
    pathname?.startsWith("/book") || pathname?.startsWith("/staff");

  useEffect(() => {
    if (hiddenRoute) {
      setVisible(false);
      return;
    }
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hiddenRoute, pathname]);

  if (hiddenRoute || !visible) return null;

  return (
    <div
      aria-label="Quick clinic actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-[var(--mobile-bar-h)] bg-[var(--surface)] border-t border-[var(--border)] px-3 flex items-center gap-2"
    >
      <a
        href={CLINIC.phoneHref}
        className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-[14px]"
        aria-label={`Call clinic ${CLINIC.phone}`}
      >
        <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        Call
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-[14px]"
        aria-label="WhatsApp the clinic"
      >
        <MessageCircle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        WhatsApp
      </a>
      <Link
        href="/book/"
        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-[6px] bg-[var(--accent)] text-white font-semibold text-[14px]"
      >
        <Calendar className="w-4 h-4" aria-hidden="true" />
        Book slot
      </Link>
    </div>
  );
}
