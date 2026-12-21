import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StaffPortal } from "@/components/StaffPortal";

export const metadata: Metadata = {
  title: "Staff Portal Preview (4 Doctors & Admin)",
  description:
    "Daylight framed-sheet preview of the 4-doctor and clinic admin scheduling dashboard with live booking simulation and availability rules.",
  alternates: { canonical: "/staff/" },
};

export default function StaffPage() {
  return (
    <section className="bg-[var(--bg)] py-10 lg:py-12 min-h-[78vh]">
      <div className="opt-container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display font-semibold text-[clamp(1.65rem,2.6vw,2.15rem)] tracking-[-0.02em] text-[var(--ink)]">
              Staff &amp; doctor schedule preview
            </h1>
            <p className="text-[15px] text-[var(--muted)]">
              Demo preview of the authenticated 4-doctor portal described in the technical document. Admin sees all four calendars; each doctor sees only their own in production.
            </p>
          </div>
          <Link href="/" className="btn-secondary text-[14px] whitespace-nowrap shrink-0 self-start sm:self-auto">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to clinic site
          </Link>
        </div>

        <StaffPortal />
      </div>
    </section>
  );
}
