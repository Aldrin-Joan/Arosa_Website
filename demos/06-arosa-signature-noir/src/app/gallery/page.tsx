import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Clinic Gallery",
  description:
    "Photos of Arosa Dental Clinic spaces, 3D CBCT imaging room, optical scanner, Class-B sterilization bay, and community dental camps in Indiranagar.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <div className="bg-[#09090B] py-16 lg:py-24">
      <div className="arosa-container space-y-12">
        <div className="max-w-[78ch] space-y-4">
          <h1 className="font-display font-medium text-[clamp(2.8rem,4.8vw,4.3rem)] leading-[0.98] text-[#F4EFE6] text-balance">
            Clinic spaces &amp; equipment
          </h1>
          <p className="text-[17px] text-[#B8B0A2] leading-relaxed max-w-[60ch]">
            Tap any photograph to open the keyboard-friendly viewer. Placeholder demo imagery shown below will be swapped with real on-site clinic photos before launch.
          </p>
        </div>

        <Suspense
          fallback={
            <p className="text-[15px] text-[#B8B0A2] py-10">Loading gallery…</p>
          }
        >
          <GalleryClient />
        </Suspense>
      </div>
    </div>
  );
}
