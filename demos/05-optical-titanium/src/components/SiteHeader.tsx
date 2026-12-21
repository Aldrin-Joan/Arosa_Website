"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { OpticalApertureLogo } from "./OpticalApertureLogo";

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

  // Fallback for browsers lacking CSS animation-timeline: scroll()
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

  const isActive = (href: string) => {
    const clean = href.replace(/\/$/, "");
    const cur = (pathname || "/").replace(/\/$/, "");
    if (clean === "") return cur === "";
    return cur === clean || cur.startsWith(`${clean}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[var(--header-h)] bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="opt-container h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 text-[var(--ink)] hover:opacity-85 transition-opacity"
          >
            <OpticalApertureLogo className="w-7 h-7 shrink-0" />
            <span className="font-display font-semibold text-[18px] tracking-[-0.02em] leading-none whitespace-nowrap">
              {CLINIC.name}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center min-h-[44px] px-3.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "text-[var(--ink)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-3">
              <a
                href={CLINIC.phoneHref}
                className="hidden xl:inline-flex items-center gap-2 min-h-[44px] px-2 text-[14px] font-medium text-[var(--muted)] hover:text-[var(--ink)] tabular whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                {CLINIC.phone}
              </a>
              <Link href="/book/" className="btn-primary whitespace-nowrap text-[14px] px-4">
                Book appointment
              </Link>
            </div>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => dialogRef.current?.showModal()}
              className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div ref={progressRef} className="scroll-progress-bar" aria-hidden="true" />

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-nav-title"
        className="m-0 ml-auto h-full max-h-none w-[min(90vw,360px)] rounded-none bg-[var(--surface)] p-0 text-[var(--ink)]"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-[64px] px-5 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <OpticalApertureLogo className="w-6 h-6" />
              <h2 id="mobile-nav-title" className="font-display text-[17px] font-semibold">
                {CLINIC.shortName}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[6px] border border-[var(--border)] text-[var(--ink)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 p-5 flex flex-col gap-1 overflow-y-auto">
            <Link
              href="/"
              onClick={() => dialogRef.current?.close()}
              aria-current={isActive("/") ? "page" : undefined}
              className={`flex items-center min-h-[48px] px-3 rounded-[6px] text-[16px] font-medium ${
                isActive("/")
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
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
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center min-h-[48px] px-3 rounded-[6px] text-[16px] font-medium ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/staff/"
              onClick={() => dialogRef.current?.close()}
              className="flex items-center min-h-[48px] px-3 rounded-[6px] text-[15px] font-medium text-[var(--muted)] hover:bg-[var(--surface-alt)] mt-2"
            >
              Staff portal preview
            </Link>
          </nav>

          <div className="p-5 border-t border-[var(--border)] bg-[var(--bg)] space-y-3">
            <p className="text-[14px] text-[var(--muted)] tabular">
              Mon–Fri 10:00–13:00 &amp; 17:00–20:00 IST
            </p>
            <Link
              href="/book/"
              onClick={() => dialogRef.current?.close()}
              className="btn-primary w-full"
            >
              Book appointment
            </Link>
            <a
              href={CLINIC.phoneHref}
              className="btn-secondary w-full tabular"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {CLINIC.phone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
