import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/BookingFlow";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Self-serve dental appointment booking in Asia/Kolkata time — choose a treatment, doctor or any available specialist, IST time slot, and verify with a one-time code.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <section className="bg-[var(--bg)] py-10 lg:py-14 min-h-[75vh]">
      <div className="opt-container space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.4rem)] tracking-[-0.02em] text-[var(--ink)]">
            Book an appointment
          </h1>
          <p className="text-[15px] text-[var(--muted)]">
            Choose a treatment, specialist, and live IST time slot. Verify with a one-time code — no password required.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-8 text-[15px] text-[var(--muted)]">
              Loading live schedule...
            </div>
          }
        >
          <BookingFlow />
        </Suspense>
      </div>
    </section>
  );
}
