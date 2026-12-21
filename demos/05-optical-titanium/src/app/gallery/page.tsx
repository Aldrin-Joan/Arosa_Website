import type { Metadata } from "next";
import Link from "next/link";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery — Clinic, Tech & Events",
  description:
    "Browse photos of Arosa Dental Clinic's daylight operatories, CBCT imaging suite, Class-B autoclave sterilization bay, and community dental camps.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <section className="bg-[var(--bg)] py-14 lg:py-20">
      <div className="opt-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-[62ch] space-y-3">
            <h1 className="font-display font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              Inside the clinic and community
            </h1>
            <p className="text-[17px] text-[var(--muted)] leading-relaxed">
              Filter between daylight treatment rooms, diagnostic equipment, sterilization protocols, and neighbourhood screening camps. Tap any photo to inspect it full-screen.
            </p>
          </div>
          <Link href="/book/" className="btn-primary shrink-0 self-start md:self-auto">
            Book a visit
          </Link>
        </div>

        <GalleryClient />
      </div>
    </section>
  );
}
