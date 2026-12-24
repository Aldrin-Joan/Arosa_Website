import type { Metadata } from "next";
import { TreatmentsHubClient } from "@/components/TreatmentsHubClient";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Explore all eight dental treatments at Arosa Dental Clinic, Indiranagar — durations, visit timelines, recovery notes, and dedicated procedure FAQs.",
  alternates: { canonical: "/treatments/" },
};

export default function TreatmentsPage() {
  return (
    <div className="bg-[#09090B] py-16 lg:py-24">
      <div className="arosa-container space-y-12">
        <div className="max-w-[78ch] space-y-4">
          <h1 className="font-display font-medium text-[clamp(2.8rem,4.8vw,4.3rem)] leading-[0.98] text-[#F4EFE6] text-balance">
            Treatments and visit guides
          </h1>
          <p className="text-[17px] text-[#B8B0A2] leading-relaxed max-w-[60ch]">
            Filter by care area below. Each treatment page carries its own visit breakdown, recovery note, matching doctor list, and procedure-specific FAQ.
          </p>
        </div>

        <TreatmentsHubClient />
      </div>
    </div>
  );
}
