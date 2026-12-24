"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { ArosaBrandMark } from "./ArosaBrandMark";

const NAV_LINKS = [
  { href: "/about/", label: "About" },
  { href: "/treatments/", label: "Treatments" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const isStaff = (pathname || "").startsWith("/staff");

  // JS fallback for browsers without CSS scroll-driven animations
  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Safari fallback for <dialog closedby="any">
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const onClick = (event: MouseEvent) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    };
    dlg.addEventListener("click", onClick);
    return () => dlg.removeEventListener("click", onClick);
  }, []);

  const isActive = (href: string) => {
    const clean = href.replace(/\/$/, "");
    const cur = (pathname || "/").replace(/\/$/, "");
    if (clean === "") return cur === "";
    return cur === clean || cur.startsWith(`${clean}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[var(--header-h)] border-b transition-colors ${
          isStaff
            ? "bg-[#111114] border-[var(--gold-line)]"
            : "bg-[#09090B]/92 backdrop-blur-md border-[var(--border)]"
        }`}
      >
        <div className="arosa-container h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Arosa Dental Clinic home"
            className="inline-flex items-center min-h-[44px] pr-2 hover:opacity-90 transition-opacity shrink-0"
          >
            <ArosaBrandMark compact />
          </Link>

          {/* Centered Clean Inline Navigation (Celestia spatial rhythm) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center min-h-[44px] px-4 text-[14px] font-medium tracking-[0.02em] transition-colors ${
                    active
                      ? "text-[#F4EFE6]"
                      : "text-[#B8B0A2] hover:text-[#F4EFE6]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="arosa-nav-active"
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute bottom-[6px] left-4 right-4 h-[1.5px] bg-[#DFC184]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CLINIC.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 min-h-[44px] px-2 text-[14px] font-medium text-[#B8B0A2] hover:text-[#DFC184] transition-colors tabular whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
              {CLINIC.phone}
            </a>
            <Link
              href="/book/"
              className="hidden sm:inline-flex btn-champagne whitespace-nowrap"
            >
              Book appointment
            </Link>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => dialogRef.current?.showModal()}
              className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[var(--gold-line-strong)] bg-[#111114] text-[#F4EFE6] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div ref={progressRef} className="scroll-calibration-bar" aria-hidden="true" />

      <dialog
        ref={dialogRef}
        data-drawer="right"
        aria-labelledby="mobile-nav-title"
        className="arosa-dialog m-0 ml-auto h-full max-h-none w-[min(90vw,360px)] rounded-none bg-[#0E0E11] border-l border-[var(--gold-line)] p-0 text-[#F4EFE6]"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 h-[var(--header-h)] border-b border-[var(--border)]">
            <span id="mobile-nav-title" className="font-display text-[20px] tracking-[0.18em] text-[#DFC184]">
              AROSA
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[var(--border-strong)] text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            <Link
              href="/"
              onClick={() => dialogRef.current?.close()}
              className={`flex items-center min-h-[48px] px-4 rounded-full text-[16px] font-medium ${
                isActive("/")
                  ? "bg-[#DFC184]/12 text-[#DFC184]"
                  : "text-[#F4EFE6] hover:bg-white/5"
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => dialogRef.current?.close()}
                  className={`flex items-center min-h-[48px] px-4 rounded-full text-[16px] font-medium ${
                    active
                      ? "bg-[#DFC184]/12 text-[#DFC184]"
                      : "text-[#F4EFE6] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/book/?tab=mine"
              onClick={() => dialogRef.current?.close()}
              className="flex items-center min-h-[48px] px-4 rounded-full text-[16px] font-medium text-[#B8B0A2] hover:text-[#F4EFE6]"
            >
              My appointments
            </Link>
            <Link
              href="/staff/"
              onClick={() => dialogRef.current?.close()}
              className="flex items-center min-h-[48px] px-4 rounded-full text-[16px] font-medium text-[#B8B0A2] hover:text-[#F4EFE6]"
            >
              Staff portal preview
            </Link>
          </nav>

          <div className="p-6 border-t border-[var(--border)] space-y-3">
            <Link
              href="/book/"
              onClick={() => dialogRef.current?.close()}
              className="btn-champagne w-full min-h-[48px] text-[15px]"
            >
              Book an appointment
            </Link>
            <a
              href={CLINIC.phoneHref}
              className="btn-noir-outline w-full min-h-[48px] text-[15px] tabular"
            >
              <Phone className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
              {CLINIC.phone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
