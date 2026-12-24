import type { Metadata } from "next";
import { StaffPortal } from "@/components/StaffPortal";

export const metadata: Metadata = {
  title: "Staff Portal Preview",
  description:
    "Interactive 4-doctor timetable, live booking simulation, status controls, and editable IST availability rules preview.",
  alternates: { canonical: "/staff/" },
};

export default function StaffPage() {
  return <StaffPortal />;
}
