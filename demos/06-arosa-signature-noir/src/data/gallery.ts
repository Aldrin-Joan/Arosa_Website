import { assetPath } from "@/lib/assetPath";

export type GalleryCategory = "clinic" | "equipment" | "sterilization" | "events";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspect: "16/10" | "4/3" | "4/5";
  eventDate?: string;
}

export const GALLERY_FILTERS: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All photos" },
  { id: "clinic", label: "Clinic spaces" },
  { id: "equipment", label: "Equipment & lab" },
  { id: "sterilization", label: "Sterilization" },
  { id: "events", label: "Events & camps" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-operatory",
    category: "clinic",
    categoryLabel: "Clinic spaces",
    title: "Operatory suite 01 — Daylight room",
    caption:
      "Natural window light paired with matte slate upholstery and ceiling-mounted surgical microscope arm for calm, well-lit appointments.",
    image: assetPath("/images/hero-operatory.webp"),
    alt: "Bright daylight dental operatory suite with slate chair and surgical microscope",
    aspect: "4/5",
  },
  {
    id: "gal-lounge",
    category: "clinic",
    categoryLabel: "Clinic spaces",
    title: "Reception & sunlit waiting lounge",
    caption:
      "Terrazzo front desk and quiet woven seating separated from the clinical corridor so waits feel relaxed rather than crowded.",
    image: assetPath("/images/gallery-lounge.webp"),
    alt: "Daylight dental clinic reception desk and quiet slate seating area",
    aspect: "16/10",
  },
  {
    id: "gal-cbct",
    category: "equipment",
    categoryLabel: "Equipment & lab",
    title: "CBCT 3D dental imaging room",
    caption:
      "Low-dose cone-beam CT scanner captures accurate 3D bone volume, sinus height, and nerve paths in under 20 seconds before implant or surgical planning.",
    image: assetPath("/images/tech-cbct.webp"),
    alt: "Sleek white CBCT 3D dental imaging gantry in a clean radiology room",
    aspect: "4/3",
  },
  {
    id: "gal-scanner",
    category: "equipment",
    categoryLabel: "Equipment & lab",
    title: "Optical intraoral 3D scanner",
    caption:
      "Replaces messy impression putty with a fast handheld optical scan, projecting colour tooth models right onto the chairside monitor.",
    image: assetPath("/images/tech-scanner.webp"),
    alt: "Gloved dentist holding a digital intraoral scanner wand beside a tooth model",
    aspect: "4/3",
  },
  {
    id: "gal-lab-3d",
    category: "equipment",
    categoryLabel: "Equipment & lab",
    title: "In-house resin 3D printing bench",
    caption:
      "Produces exact dental study models and custom surgical guide stents on-site, shortening turnaround times for implants and aligner planning.",
    image: assetPath("/images/gallery-lab-3d.webp"),
    alt: "Compact resin 3D printer on a clean dental lab workbench producing arch models",
    aspect: "4/3",
  },
  {
    id: "gal-sterilization",
    category: "sterilization",
    categoryLabel: "Sterilization",
    title: "Class-B vacuum autoclave bay",
    caption:
      "Dedicated sterilization zone using sealed colour-indicator pouches, anodized bur cassettes, and traceable cycle logs opened strictly at chairside.",
    image: assetPath("/images/tech-sterilization.webp"),
    alt: "Stainless steel Class-B autoclave with neatly sealed sterile dental pouches",
    aspect: "4/3",
  },
  {
    id: "gal-microscope",
    category: "equipment",
    categoryLabel: "Equipment & lab",
    title: "Surgical endodontic microscope",
    caption:
      "High-magnification optical lighting helps Dr. Kavitha Iyer locate tiny hidden root canals and preserve more natural tooth structure.",
    image: assetPath("/images/tx-rootcanal.webp"),
    alt: "Precision optical head of a surgical dental microscope angled in daylight",
    aspect: "4/3",
  },
  {
    id: "gal-event-camp",
    category: "events",
    categoryLabel: "Events & camps",
    title: "Neighbourhood dental screening camp",
    caption:
      "Free check-ups, brushing guidance for children, and written referral notes hosted with local families at the community hall.",
    image: assetPath("/images/gallery-event-camp.webp"),
    alt: "Two dentists speaking warmly with a family at a bright community dental camp",
    aspect: "16/10",
    eventDate: "2026-08-16",
  },
  {
    id: "gal-team-review",
    category: "events",
    categoryLabel: "Events & camps",
    title: "Guided surgical stent workshop",
    caption:
      "Hands-on digital planning review using 3D-printed arch models and metal drill sleeves to align all four specialists on guided implant tolerances.",
    image: assetPath("/images/tx-guided.webp"),
    alt: "Translucent 3D-printed surgical dental implant guide stent seated on a matte arch model",
    aspect: "4/3",
    eventDate: "2026-10-09",
  },
];
