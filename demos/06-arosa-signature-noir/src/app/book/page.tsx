import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/BookingFlow";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Reserve a live IST dental slot online at Arosa Dental Clinic, Indiranagar with single-field OTP verification, .ics calendar invite, and self-serve rescheduling.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <div className="bg-[#09090B] py-12 lg:py-16 min-h-[75vh]">
      <div className="arosa-container space-y-8">
        <div className="max-w-[60ch] space-y-2.5">
          <h1 className="font-display font-medium text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[0.98] text-[#F4EFE6]">
            Book an appointment
          </h1>
          <p className="text-[16px] text-[#B8B0A2]">
            Pick your treatment, doctor, and IST slot in under a minute. Manage existing bookings inside My appointments.
          </p>
        </div>

        <Suspense
          fallback={
            <p className="text-[15px] text-[#B8B0A2] py-12">Loading booking console…</p>
          }
        >
          <BookingFlow />
        </Suspense>
      </div>
    </div>
  );
}
