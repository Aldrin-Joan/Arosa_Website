import { assetPath } from "@/lib/assetPath";

export interface Doctor {
  id: string;
  slug: string;
  displayOrder: number;
  name: string;
  shortName: string;
  initials: string;
  credentials: string;
  role: string;
  yearsExperience: number;
  languages: string[];
  photo: string;
  bio: string;
  consultationStyle: string;
  hoursSummary: string;
  treatmentSlugs: string[];
  rules: Record<number, [string, string][]>;
  tintBg: string;
  tintInk: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: "dr-rao",
    slug: "dr-ananya-rao",
    displayOrder: 1,
    name: "Dr. Ananya Rao",
    shortName: "Dr. Rao",
    initials: "AR",
    credentials: "MDS, Prosthodontics & Implantology",
    role: "Lead Specialist",
    yearsExperience: 14,
    languages: ["English", "Kannada", "Hindi"],
    photo: assetPath("/images/doc-rao.webp"),
    bio: "Plans ceramic crowns, full-arch restorations, and CBCT-guided dental implants. Reviews scan slices chairside with every patient so treatment stages and costs are clear before starting.",
    consultationStyle: "Starts with digital scan review and plain written options—urgent repairs separated from elective work.",
    hoursSummary: "Mon–Fri 10:00–13:00 & 17:00–20:00 · Sat 10:00–14:00 IST",
    treatmentSlugs: [
      "comprehensive-checkup-scan",
      "ultrasonic-scaling-polishing",
      "root-canal-crown-assessment",
      "porcelain-veneers-smile-design",
      "gum-care-implant-consultation",
      "guided-dental-implants-3d",
      "tooth-coloured-fillings-preventive",
    ],
    rules: {
      1: [["10:00", "13:00"], ["17:00", "20:00"]],
      2: [["10:00", "13:00"], ["17:00", "20:00"]],
      3: [["10:00", "13:00"], ["17:00", "20:00"]],
      4: [["10:00", "13:00"], ["17:00", "20:00"]],
      5: [["10:00", "13:00"], ["17:00", "20:00"]],
      6: [["10:00", "14:00"]],
    },
    tintBg: "#E0EEEE",
    tintInk: "#0A565C",
  },
  {
    id: "dr-menon",
    slug: "dr-rohan-menon",
    displayOrder: 2,
    name: "Dr. Rohan Menon",
    shortName: "Dr. Menon",
    initials: "RM",
    credentials: "MDS, Orthodontics & Clear Aligners",
    role: "Orthodontist",
    yearsExperience: 11,
    languages: ["English", "Malayalam", "Hindi", "Tamil"],
    photo: assetPath("/images/doc-menon.webp"),
    bio: "Handles adult and teen clear aligners plus discreet fixed braces using optical arch scans instead of putty moulds. Gives realistic month-by-month timelines rather than rushed estimates.",
    consultationStyle: "Shows projected tooth movement step by step using 3D optical arch models.",
    hoursSummary: "Mon/Wed/Fri 10:00–13:00 & 17:00–20:00 · Tue AM · Thu PM · Sat AM",
    treatmentSlugs: [
      "comprehensive-checkup-scan",
      "clear-aligner-consultation",
      "tooth-coloured-fillings-preventive",
    ],
    rules: {
      1: [["10:00", "13:00"], ["17:00", "20:00"]],
      2: [["10:00", "13:00"]],
      3: [["10:00", "13:00"], ["17:00", "20:00"]],
      4: [["17:00", "20:00"]],
      5: [["10:00", "13:00"], ["17:00", "20:00"]],
      6: [["10:00", "14:00"]],
    },
    tintBg: "#E2ECF7",
    tintInk: "#1E3A5F",
  },
  {
    id: "dr-iyer",
    slug: "dr-kavitha-iyer",
    displayOrder: 3,
    name: "Dr. Kavitha Iyer",
    shortName: "Dr. Iyer",
    initials: "KI",
    credentials: "MDS, Endodontics & Restorative Care",
    role: "Endodontist",
    yearsExperience: 9,
    languages: ["English", "Tamil", "Kannada"],
    photo: assetPath("/images/doc-iyer.webp"),
    bio: "Performs microscope-assisted root canal therapy, cracked-tooth assessment, and minimally invasive tooth-coloured fillings. Prioritizes comfort under local anaesthesia and keeping natural tooth structure.",
    consultationStyle: "Explains every step before starting and pauses whenever a patient raises a hand.",
    hoursSummary: "Mon/Tue/Thu/Fri 10:00–13:00 & 17:00–20:00 · Wed AM · Sat AM",
    treatmentSlugs: [
      "comprehensive-checkup-scan",
      "ultrasonic-scaling-polishing",
      "root-canal-crown-assessment",
      "tooth-coloured-fillings-preventive",
    ],
    rules: {
      1: [["10:00", "13:00"], ["17:00", "20:00"]],
      2: [["10:00", "13:00"], ["17:00", "20:00"]],
      3: [["10:00", "13:00"]],
      4: [["10:00", "13:00"], ["17:00", "20:00"]],
      5: [["10:00", "13:00"], ["17:00", "20:00"]],
      6: [["10:00", "14:00"]],
    },
    tintBg: "#FFF2E6",
    tintInk: "#A34800",
  },
  {
    id: "dr-nair",
    slug: "dr-vikram-nair",
    displayOrder: 4,
    name: "Dr. Vikram Nair",
    shortName: "Dr. Nair",
    initials: "VN",
    credentials: "MDS, Periodontics & Implant Surgery",
    role: "Periodontist",
    yearsExperience: 12,
    languages: ["English", "Malayalam", "Kannada", "Hindi"],
    photo: assetPath("/images/doc-nair.webp"),
    bio: "Treats gum stability, bone preservation, guided implant placement, and natural-shade porcelain veneers. Focuses on long-term tissue health before cosmetic work.",
    consultationStyle: "Direct, calm assessments with clear aftercare checklists sent after visits.",
    hoursSummary: "Mon/Tue/Thu/Fri 10:00–13:00 & 17:00–20:00 · Wed PM · Sat AM",
    treatmentSlugs: [
      "comprehensive-checkup-scan",
      "ultrasonic-scaling-polishing",
      "porcelain-veneers-smile-design",
      "gum-care-implant-consultation",
      "guided-dental-implants-3d",
      "tooth-coloured-fillings-preventive",
    ],
    rules: {
      1: [["10:00", "13:00"], ["17:00", "20:00"]],
      2: [["10:00", "13:00"], ["17:00", "20:00"]],
      3: [["17:00", "20:00"]],
      4: [["10:00", "13:00"], ["17:00", "20:00"]],
      5: [["10:00", "13:00"], ["17:00", "20:00"]],
      6: [["10:00", "14:00"]],
    },
    tintBg: "#E3F2EC",
    tintInk: "#0E5238",
  },
];

export function getDoctorById(id: string): Doctor | undefined {
  return DOCTORS.find((d) => d.id === id);
}

export function getDoctorsForTreatment(slug: string): Doctor[] {
  return DOCTORS.filter((d) => d.treatmentSlugs.includes(slug));
}
