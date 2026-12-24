import { assetPath } from "@/lib/assetPath";

export type TreatmentCategory =
  | "Preventive"
  | "Restorative"
  | "Orthodontics"
  | "Implants"
  | "Aesthetic";

export interface ProcessStep {
  title: string;
  detail: string;
  durationNote: string;
}

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface BeforeAfterCase {
  title: string;
  summary: string;
  visitSpan: string;
  doctorName: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface Treatment {
  slug: string;
  name: string;
  shortName: string;
  category: TreatmentCategory;
  durationMin: number;
  visitCountLabel: string;
  comfortNote: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  whoItsFor: string[];
  processSteps: ProcessStep[];
  recoveryNote: string;
  beforeAfter?: BeforeAfterCase;
  faqs: TreatmentFaq[];
}

export const TREATMENT_CATEGORIES: ("All" | TreatmentCategory)[] = [
  "All",
  "Preventive",
  "Restorative",
  "Orthodontics",
  "Implants",
  "Aesthetic",
];

export const TREATMENTS: Treatment[] = [
  {
    slug: "comprehensive-checkup-scan",
    name: "Comprehensive Check-up & Scan",
    shortName: "Check-up & Scan",
    category: "Preventive",
    durationMin: 30,
    visitCountLabel: "1 visit",
    comfortNote: "Non-invasive, no putty trays",
    image: assetPath("/images/tx-checkup.webp"),
    imageAlt: "Stainless steel dental mirror, binocular loupes, and tablet on a clean titanium tray",
    summary: "Full oral examination, digital optical scan of both arches, and a plain-language written plan.",
    overview:
      "Every new patient visit starts with baseline measurements rather than guesses. We inspect enamel, existing fillings, gum pocket depths, and jaw bite alignment, then pair that with a quick digital intraoral scan so you can see exactly what the doctor sees on screen.",
    whoItsFor: [
      "First-time visitors wanting an honest baseline assessment.",
      "Anyone overdue for a routine check-up (more than 6 months).",
      "Patients seeking a clear second opinion before major work.",
    ],
    processSteps: [
      {
        title: "Oral history & concern review",
        detail: "Tell the doctor about sensitivity, bleeding gums, or any teeth that bother you.",
        durationNote: "5 min",
      },
      {
        title: "Digital intraoral scan & charting",
        detail: "An optical wand captures a 3D colour view of your teeth and gums in minutes without messy impression paste.",
        durationNote: "10 min",
      },
      {
        title: "Targeted low-dose X-ray (only if needed)",
        detail: "We take small digital radiographs only where hidden decay or root checks are clinically necessary.",
        durationNote: "5 min",
      },
      {
        title: "Plain-language written plan",
        detail: "You leave with priorities grouped into urgent, soon, and optional monitoring.",
        durationNote: "10 min",
      },
    ],
    recoveryNote: "No downtime at all. You can eat, drink, and return to work immediately after your check-up.",
    faqs: [
      {
        question: "Do you take a full CBCT X-ray at every routine check-up?",
        answer:
          "No. A 3D CBCT scan is ordered only for implants, impacted wisdom teeth, or complex root canals. Most routine visits need only the optical surface scan or a small low-dose digital X-ray.",
      },
      {
        question: "How long does the optical intraoral scan take?",
        answer:
          "Usually 3 to 5 minutes for both upper and lower arches. It replaces traditional putty trays and shows magnified views immediately on the chairside screen.",
      },
      {
        question: "Can I get a written treatment estimate during this visit?",
        answer:
          "Yes. At the end of the 30-minute exam, you receive a printed or emailed summary listing recommended steps, expected visits, and transparent cost estimates before booking any follow-up.",
      },
    ],
  },
  {
    slug: "ultrasonic-scaling-polishing",
    name: "Ultrasonic Scaling & Polishing",
    shortName: "Scaling & Polishing",
    category: "Preventive",
    durationMin: 45,
    visitCountLabel: "1 visit",
    comfortNote: "Warm-water ultrasonic tips",
    image: assetPath("/images/tx-scaling.webp"),
    imageAlt: "Ultrasonic scaling handpiece and sterile hygiene tips on a pale slate clinical mat",
    summary: "Plaque, tartar, and surface stain removal using warm-water ultrasonic vibration and gentle polishing.",
    overview:
      "Hardened tartar below the gumline cannot be brushed away at home. Ultrasonic scaling loosens deposits with gentle water-cooled vibrations rather than aggressive hand scraping, followed by soft rubber-cup polishing to leave enamel smooth and easier to keep clean.",
    whoItsFor: [
      "Gums that bleed slightly while brushing or flossing.",
      "Tea, coffee, or spice staining along lower front teeth.",
      "Routine preventive maintenance every 6 months.",
    ],
    processSteps: [
      {
        title: "Gum pocket check",
        detail: "Quick check for swollen pockets or heavy build-up areas before starting.",
        durationNote: "5 min",
      },
      {
        title: "Warm-water ultrasonic scaling",
        detail: "Controlled fine tips lift calculus above and slightly below the gumline comfortably.",
        durationNote: "25 min",
      },
      {
        title: "Airflow / fine polishing",
        detail: "Low-abrasive paste lifts surface stains without thinning healthy enamel.",
        durationNote: "10 min",
      },
      {
        title: "Home care check",
        detail: "Specific brush sizing or floss guidance matched to your tooth spacing.",
        durationNote: "5 min",
      },
    ],
    recoveryNote: "Mild cold sensitivity can last 24–48 hours if tartar was thick near the gumline. Avoid very dark beverages for 4 hours after polishing.",
    faqs: [
      {
        question: "Does ultrasonic scaling weaken or scratch tooth enamel?",
        answer:
          "No. Modern ultrasonic tips vibrate parallel to the tooth surface to break apart mineralized tartar while keeping healthy enamel intact.",
      },
      {
        question: "Why do my teeth feel slight gaps right after cleaning?",
        answer:
          "Hard tartar often bridges tight spaces near the lower front teeth. Removing it lets gums tighten back up and makes those natural spaces feel noticeable for a couple of days.",
      },
      {
        question: "Should I book numbing gel if my gums are sensitive?",
        answer:
          "Let the doctor know before starting. We can apply topical desensitizing gel and lower the ultrasonic power setting for sensitive areas.",
      },
    ],
  },
  {
    slug: "clear-aligner-consultation",
    name: "Clear Aligner Consultation",
    shortName: "Clear Aligners",
    category: "Orthodontics",
    durationMin: 45,
    visitCountLabel: "1 scan + check-ins every 6–8 weeks",
    comfortNote: "Removable clear trays, zero wires",
    image: assetPath("/images/tx-aligners.webp"),
    imageAlt: "Transparent clear orthodontic aligner tray beside a matte white 3D-printed arch model",
    summary: "3D optical scan, bite analysis, and a realistic month-by-month clear aligner simulation with Dr. Rohan Menon.",
    overview:
      "Clear aligners gradually move teeth using a sequence of custom-trimmed transparent trays printed from your optical scan. During the consultation, we check whether aligners suit your bite (or where fixed braces work faster) and show projected movement milestones.",
    whoItsFor: [
      "Adults and older teens with mild to moderate crowding or spacing.",
      "Relapse cases where teeth shifted years after braces.",
      "Patients needing discreet, removable orthodontic care.",
    ],
    processSteps: [
      {
        title: "Optical arch scan & photos",
        detail: "Digital 3D capture of upper, lower, and bite alignment—zero putty trays.",
        durationNote: "15 min",
      },
      {
        title: "Bite & root readiness check",
        detail: "Confirms gums and bone are stable before moving teeth.",
        durationNote: "10 min",
      },
      {
        title: "Projected timeline review",
        detail: "Realistic range (typically 8–16 months), wear hours, and retainer phase explained.",
        durationNote: "20 min",
      },
    ],
    recoveryNote: "Trays are worn 20–22 hours daily and removed only for meals and brushing. Expect mild pressure for the first 2 days on each new tray set.",
    beforeAfter: {
      title: "Lower & upper anterior crowding alignment",
      summary: "Illustrative orthodontic case showing gentle expansion and alignment using staged removable trays without extractions.",
      visitSpan: "14 months · 28 aligner sets",
      doctorName: "Dr. Rohan Menon",
      beforeImage: assetPath("/images/ba-aligners-before.webp"),
      afterImage: assetPath("/images/ba-aligners-after.webp"),
      beforeAlt: "Close-up smile before clear aligner treatment showing mild crowding",
      afterAlt: "Close-up smile after clear aligner treatment showing aligned natural teeth",
    },
    faqs: [
      {
        question: "How many hours a day must clear aligners be worn?",
        answer:
          "Between 20 and 22 hours a day. Remove them only when eating, drinking hot/coloured beverages, and brushing or flossing.",
      },
      {
        question: "Can I drink tea or filter coffee with aligners on?",
        answer:
          "Plain cool water is fine. Remove trays before hot tea, coffee, or turmeric-rich meals to avoid warping or staining the clear plastic.",
      },
      {
        question: "What happens after the final aligner tray?",
        answer:
          "Teeth need retainers so they stay aligned. We provide slim night-time retainers (and sometimes a fine hidden wire behind lower front teeth) included in your finish plan.",
      },
    ],
  },
  {
    slug: "root-canal-crown-assessment",
    name: "Root Canal & Crown Assessment",
    shortName: "Root Canal Care",
    category: "Restorative",
    durationMin: 60,
    visitCountLabel: "1–2 visits (+ crown fit)",
    comfortNote: "Microscope-guided, local anaesthesia",
    image: assetPath("/images/tx-rootcanal.webp"),
    imageAlt: "Optical head of a surgical dental microscope inside a bright endodontic room",
    summary: "Microscope-guided diagnosis and root canal treatment focused on relieving pain and saving your natural tooth.",
    overview:
      "Deep decay or hairline cracks can inflame the nerve inside a tooth. Using high-magnification optical lighting, Dr. Kavitha Iyer locates fine canals accurately, cleans infection thoroughly, and seals the tooth so it can be protected with a durable ceramic crown.",
    whoItsFor: [
      "Lingering hot/cold pain or throbbing discomfort when chewing.",
      "Swelling near a tooth root or a dark/cracked tooth.",
      "Re-treatment of an older failing root canal.",
    ],
    processSteps: [
      {
        title: "Vitality testing & X-ray",
        detail: "Pinpoints the exact offending tooth and checks root canal anatomy.",
        durationNote: "10 min",
      },
      {
        title: "Local anaesthesia & rubber dam",
        detail: "Keeps the tooth completely numb, dry, and isolated for clean disinfection.",
        durationNote: "10 min",
      },
      {
        title: "Microscope cleaning & sealing",
        detail: "Fine rotary instruments remove inflamed tissue and seal the canal space.",
        durationNote: "35 min",
      },
      {
        title: "Protective crown plan",
        detail: "Schedules optical scan for a zirconia/ceramic crown once the tooth settles.",
        durationNote: "5 min",
      },
    ],
    recoveryNote: "Wait until numbness wears off (about 2 hours) before eating. Mild chewing tenderness for 2–3 days settles cleanly with advised medication; avoid hard foods until the crown is placed.",
    beforeAfter: {
      title: "Older metal-margin crown replaced with all-ceramic zirconia",
      summary: "Illustrative restorative case replacing a dark gumline metal-fused crown with a translucent all-ceramic crown matched to neighbouring enamel.",
      visitSpan: "2 visits · 7 days",
      doctorName: "Dr. Ananya Rao",
      beforeImage: assetPath("/images/ba-crown-before.webp"),
      afterImage: assetPath("/images/ba-crown-after.webp"),
      beforeAlt: "Close-up smile showing a dark gumline margin around an older front tooth crown",
      afterAlt: "Close-up smile after replacing with a natural translucent all-ceramic crown",
    },
    faqs: [
      {
        question: "Is a root canal painful?",
        answer:
          "Modern local anaesthesia numbs the tooth thoroughly before treatment starts. Most patients describe the appointment as similar in comfort to a long filling, with immediate relief from throbbing ache afterward.",
      },
      {
        question: "Why does a molar usually need a crown after a root canal?",
        answer:
          "Back teeth absorb heavy biting force, and losing internal blood supply makes a treated tooth more brittle over time. A fitted ceramic crown prevents vertical cracks.",
      },
      {
        question: "Can it always be completed in one visit?",
        answer:
          "Many straightforward teeth finish in a single 60-minute session. If there is active swelling or pus, we place soothing medication inside and seal it cleanly on a second visit.",
      },
    ],
  },
  {
    slug: "porcelain-veneers-smile-design",
    name: "Porcelain Veneers & Smile Design",
    shortName: "Porcelain Veneers",
    category: "Aesthetic",
    durationMin: 60,
    visitCountLabel: "2–3 visits",
    comfortNote: "Enamel-conserving, trial mock-up first",
    image: assetPath("/images/tx-veneers.webp"),
    imageAlt: "Translucent natural-shade porcelain dental veneers arranged on a ceramic tray",
    summary: "Conservative enamel planning, natural shade matching, and reversible trial previews before crafting ceramics.",
    overview:
      "Thin hand-layered porcelain veneers refine worn edges, deep discolouration, or small front-tooth gaps while keeping healthy enamel behind them. Every case begins with a removable mock-up preview so you approve proportion, length, and natural shade before committing.",
    whoItsFor: [
      "Chipped, worn, or slightly uneven front tooth edges.",
      "Deep internal stains that do not respond to whitening.",
      "Small gaps where orthodontics is not desired.",
    ],
    processSteps: [
      {
        title: "Shade & facial proportion scan",
        detail: "Photos and optical scan map lip line, tooth width, and adjacent enamel tone.",
        durationNote: "25 min",
      },
      {
        title: "Trial preview (mock-up)",
        detail: "A temporary removable shell lets you see the proposed shape in daylight.",
        durationNote: "25 min",
      },
      {
        title: "Minimal prep & lab ceramics",
        detail: "Thin outer enamel refinement (often 0.3–0.5 mm) sent for translucent lithium disilicate veneers.",
        durationNote: "Visit 2",
      },
      {
        title: "Adhesive bonding & bite polish",
        detail: "Each veneer is tried in for approval, then bonded securely and checked for smooth speech.",
        durationNote: "Visit 3",
      },
    ],
    recoveryNote: "Return to normal meals carefully after bonding; avoid biting directly into hard nuts or tearing packaging with front teeth. A nightguard is advised if you clench.",
    beforeAfter: {
      title: "Conservative upper anterior veneer restoration",
      summary: "Illustrative aesthetic case balancing worn incisal edges and uneven enamel shade with translucent natural-ivory ceramics.",
      visitSpan: "3 visits · 12 days",
      doctorName: "Dr. Vikram Nair",
      beforeImage: assetPath("/images/ba-veneers-before.webp"),
      afterImage: assetPath("/images/ba-veneers-after.webp"),
      beforeAlt: "Close-up smile before ceramic veneers showing staining and worn front edges",
      afterAlt: "Close-up smile after ceramic veneers showing balanced natural ivory teeth",
    },
    faqs: [
      {
        question: "Do porcelain veneers look unnaturally bright white?",
        answer:
          "Only if requested. We match neighbouring teeth with natural warm-ivory translucency and subtle surface texture so ceramics blend cleanly in everyday daylight.",
      },
      {
        question: "How much natural tooth is shaved away?",
        answer:
          "Depending on your starting alignment, typically 0.3 to 0.5 mm from the front face—far less than a full crown. Occasionally a tooth needs minimal reshaping instead of prep.",
      },
      {
        question: "How long do quality ceramic veneers last?",
        answer:
          "With daily brushing, regular scaling, and avoiding biting hard objects or unprotected grinding, porcelain veneers routinely last 10 to 15 years or longer.",
      },
    ],
  },
  {
    slug: "gum-care-implant-consultation",
    name: "Gum Care & Implant Consultation",
    shortName: "Gum Care & Implants",
    category: "Implants",
    durationMin: 45,
    visitCountLabel: "1 evaluation visit",
    comfortNote: "Periodontal charting & CBCT review",
    image: assetPath("/images/tx-implants.webp"),
    imageAlt: "Precision titanium dental implant fixture and zirconia abutment on an anodized tray",
    summary: "Periodontal health assessment, bone-volume evaluation, and single- or multi-tooth implant planning.",
    overview:
      "Teeth and implants both rely on firm, infection-free gums and bone. Dr. Vikram Nair and Dr. Ananya Rao assess gum recession, pocket depths, and available bone height before planning any bridge, veneer, or dental implant placement.",
    whoItsFor: [
      "Persistent bleeding gums, bad breath, or loose teeth.",
      "One or more missing teeth requiring long-term fixed replacement.",
      "Patients preparing bone and gums prior to implant placement.",
    ],
    processSteps: [
      {
        title: "Periodontal stability charting",
        detail: "Gentle 6-point gum measurement around teeth to locate inflammation.",
        durationNote: "15 min",
      },
      {
        title: "Bone readiness check (CBCT if needed)",
        detail: "Measures bone width, sinus clearance, and nerve distance accurately.",
        durationNote: "15 min",
      },
      {
        title: "Treatment sequencing",
        detail: "Clear plan covering gum therapy first, then graft/implant timing and total stages.",
        durationNote: "15 min",
      },
    ],
    recoveryNote: "This is a diagnostic consultation only—zero recovery downtime.",
    faqs: [
      {
        question: "Why treat gum bleeding before placing an implant or crown?",
        answer:
          "Active gum bacteria shorten the lifespan of crowns and implants alike. Stabilizing the supporting tissue first keeps new restorations secure long term.",
      },
      {
        question: "What if I do not have enough jawbone for an implant?",
        answer:
          "Your CBCT scan reveals bone volume precisely. Minor bone grafting or sinus elevation can rebuild height when needed, or alternative fixed bridges can be discussed.",
      },
      {
        question: "Is smoking a barrier to dental implants?",
        answer:
          "Smoking slows gum healing and raises implant integration risk. We review your habits honestly and explain precautions that improve healing.",
      },
    ],
  },
  {
    slug: "guided-dental-implants-3d",
    name: "Guided Dental Implants & 3D Planning",
    shortName: "Guided Implants (3D)",
    category: "Implants",
    durationMin: 60,
    visitCountLabel: "3 stages over 3–4 months",
    comfortNote: "3D-printed guide stent, keyhole precision",
    image: assetPath("/images/tx-guided.webp"),
    imageAlt: "Translucent 3D-printed surgical dental implant guide stent seated on a matte white arch model",
    summary: "CBCT-planned titanium implant placement using a custom 3D-printed surgical stent for accurate angulation.",
    overview:
      "Traditional freehand placement relies on estimating angles during surgery. In guided implantology, we merge your 3D CBCT bone scan with your optical tooth scan to design and 3D-print a snug acrylic guide stent. On surgery day, the titanium fixture seats at the exact planned depth and angle—often with smaller incisions and smoother recovery.",
    whoItsFor: [
      "Missing single or multiple teeth needing exact crown alignment.",
      "Sites close to nerves or sinus cavities requiring high margin safety.",
      "Patients looking to minimize chair time and post-operative swelling.",
    ],
    processSteps: [
      {
        title: "CBCT + optical scan merge",
        detail: "Overlays bone density directly with your planned final crown shape.",
        durationNote: "Pre-visit",
      },
      {
        title: "3D-printed surgical guide stent",
        detail: "Custom printed sleeve guides drill depth and angle safely within sub-millimetre tolerance.",
        durationNote: "Lab prep",
      },
      {
        title: "Guided fixture placement",
        detail: "Performed under local anaesthesia; stent ensures exact placement and fewer sutures.",
        durationNote: "60 min",
      },
      {
        title: "Integration & final zirconia crown",
        detail: "After 10–14 weeks of bone bonding, the final screw-retained crown is fitted.",
        durationNote: "Final stage",
      },
    ],
    recoveryNote: "Rest on the day of placement and keep to soft cool meals for 48 hours. Most desk-based patients return to work the following morning; follow-up check occurs at day 7.",
    faqs: [
      {
        question: "How is a 3D-guided implant different from a standard implant?",
        answer:
          "The implant material (biocompatible titanium) is the same, but placement is planned digitally first and transferred with a custom printed guide—often reducing guesswork, incision length, and chair time.",
      },
      {
        question: "Do I leave with a gap while the implant heals?",
        answer:
          "For visible front teeth, we plan a lightweight temporary tooth on the day of surgery whenever bone stability allows. Back molars typically heal safely covered under a flat healing cap.",
      },
      {
        question: "How long does the titanium implant take to bond with bone?",
        answer:
          "Usually 10 to 14 weeks for standard lower and upper jaw sites, confirmed with a quick stability check before ordering the final zirconia crown.",
      },
    ],
  },
  {
    slug: "tooth-coloured-fillings-preventive",
    name: "Tooth-Coloured Fillings & Preventive Care",
    shortName: "Fillings & Preventive",
    category: "Restorative",
    durationMin: 30,
    visitCountLabel: "1 visit",
    comfortNote: "Metal-free bonded composite",
    image: assetPath("/images/tx-fillings.webp"),
    imageAlt: "Tooth-shade composite resin tabs and cordless curing light on a cool pale stone bench",
    summary: "Conservative cavity repair, worn-neck bonding, and preventive fissure sealants matched closely to your enamel shade.",
    overview:
      "When decay or minor enamel chipping is caught early, a bonded tooth-coloured composite restoration seals the cavity without drilling away excess healthy tooth structure. For children and teens, preventive sealants protect deep chewing grooves on new back molars.",
    whoItsFor: [
      "Early dark spots or mild sweet/cold sensitivity.",
      "Replacing cracked or leaking older silver amalgam fillings.",
      "Small front-tooth chips or deep grooves on kids' permanent molars.",
    ],
    processSteps: [
      {
        title: "Shade match & isolation",
        detail: "Matches natural enamel warmth before cleaning away soft decay.",
        durationNote: "5 min",
      },
      {
        title: "Conservative decay removal",
        detail: "Removes only affected tissue while preserving strong outer walls.",
        durationNote: "10 min",
      },
      {
        title: "Layered composite & LED curing",
        detail: "Thin bonded resin layers hardened precisely for low shrinkage.",
        durationNote: "10 min",
      },
      {
        title: "Bite height check & polish",
        detail: "Ensures teeth meet evenly without feeling high when chewing.",
        durationNote: "5 min",
      },
    ],
    recoveryNote: "Composite fillings harden immediately under curing light, so you can eat gently once any local numbness wears off.",
    faqs: [
      {
        question: "Can old dark silver fillings be replaced with tooth-coloured ones?",
        answer:
          "Yes, when an older filling leaks, fractures, or causes cosmetic concern. If a silver filling is completely intact and healthy, we usually advise simply monitoring it.",
      },
      {
        question: "Why does a newly filled tooth sometimes feel sensitive to cold?",
        answer:
          "Mild nerve irritation from removing deeper decay can last 1 to 2 weeks and fade steadily. If biting hurts sharply, a quick 5-minute bite adjustment resolves it.",
      },
      {
        question: "Are preventive molar sealants painful for children?",
        answer:
          "Not at all. Sealants require zero drilling and zero injections—the liquid resin flows over deep clean chewing grooves and sets in seconds under blue light.",
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}
