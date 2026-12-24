export interface ClinicFaq {
  id: string;
  scope: "clinic" | "doctors";
  question: string;
  answer: string;
}

/**
 * STRICT SEPARATION RULE:
 * Only clinic-wide logistics & 4-doctor questions live here.
 * ZERO procedure/treatment FAQs belong in this file — those live strictly inside
 * src/data/treatments.ts and render exclusively on /treatments/[slug]#faq.
 */
export const CLINIC_FAQS: ClinicFaq[] = [
  {
    id: "hours",
    scope: "clinic",
    question: "What are the clinic timings and are you open on Sundays?",
    answer:
      "We are open Monday to Friday from 10:00–13:00 and 17:00–20:00 IST, and Saturday from 10:00–14:00 IST. We are closed on Sundays and major public holidays.",
  },
  {
    id: "parking-metro",
    scope: "clinic",
    question: "Where is the clinic located and is parking available?",
    answer:
      "Find us at 42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038 — opposite the Indiranagar Club gate and about 400 m from Indiranagar Metro station. Dedicated basement parking fits 6 cars alongside ground-level two-wheeler bays.",
  },
  {
    id: "sterilization",
    scope: "clinic",
    question: "How are dental instruments sterilized between patients?",
    answer:
      "Every reusable handpiece and surgical instrument runs through ultrasonic cleaning, sealed individual pouching, and a Class-B vacuum autoclave cycle with chemical indicator strips. Sealed pouches are opened only in front of you in the treatment room.",
  },
  {
    id: "payments",
    scope: "clinic",
    question: "Which payment methods do you accept?",
    answer:
      "We accept UPI, debit/credit cards, net banking, and cash. Receipts carry itemized GST/clinic breakdowns suitable for corporate reimbursement where applicable.",
  },
  {
    id: "reschedule",
    scope: "clinic",
    question: "How do I cancel or reschedule a booked slot?",
    answer:
      "Open My Appointments inside the Book page to pick a new IST time or cancel in two taps. Please change appointments at least 2 hours before your slot so another waiting patient can use that time.",
  },
  {
    id: "emergency",
    scope: "clinic",
    question: "Can I be seen on the same day for a sudden toothache or broken tooth?",
    answer:
      "Call +91 80 4123 7890 or message us on WhatsApp first thing during morning or evening hours. We hold short emergency triage slots each weekday for acute pain, swelling, or knocked/chipped teeth.",
  },
  {
    id: "records",
    scope: "clinic",
    question: "Should I bring older X-rays or prescriptions to my first visit?",
    answer:
      "Yes, bring any dental X-rays taken within the last 12 months plus a quick list of regular medications (especially blood thinners, diabetes, or blood pressure tablets).",
  },
  {
    id: "languages",
    scope: "clinic",
    question: "Which languages are spoken at the clinic?",
    answer:
      "All four specialists and reception staff speak English, Kannada, and Hindi comfortably. Dr. Kavitha Iyer and Dr. Rohan Menon also speak Tamil; Dr. Menon and Dr. Vikram Nair speak Malayalam.",
  },
  {
    id: "choose-doctor",
    scope: "doctors",
    question: "Should I pick a specific doctor or choose 'Any available doctor'?",
    answer:
      "If you are returning for ongoing care or want a specific specialty opinion, choose that doctor directly. For routine check-ups, cleanings, or urgent pain, 'Any available doctor' assigns the earliest qualified specialist with the lightest schedule that day.",
  },
  {
    id: "same-doctor",
    scope: "doctors",
    question: "Will I see the same specialist at my follow-up visits?",
    answer:
      "Yes. Once a doctor begins your plan, follow-up visits stay with that same specialist unless you ask to switch or need a cross-specialty handoff (for example, endodontics to crown placement) with shared notes.",
  },
  {
    id: "doctor-credentials",
    scope: "doctors",
    question: "What qualifications do the 4 doctors hold?",
    answer:
      "Every clinician holds an MDS postgraduate specialty degree with 9 to 14 years of practice: Dr. Ananya Rao (Prosthodontics & Implantology, 14 yrs), Dr. Vikram Nair (Periodontics, 12 yrs), Dr. Rohan Menon (Orthodontics, 11 yrs), and Dr. Kavitha Iyer (Endodontics, 9 yrs).",
  },
  {
    id: "kids-seniors",
    scope: "doctors",
    question: "Do your doctors treat children and elderly patients?",
    answer:
      "Yes. The ground-level lift connects straight from basement parking to the operatory floor for seniors or wheelchair access. Children's check-ups and preventive care are handled gently with parents welcome chairside.",
  },
  {
    id: "second-opinion",
    scope: "doctors",
    question: "Can I book a consultation strictly for a second opinion?",
    answer:
      "Of course. Bring any prior quotes or X-rays if you have them—our doctors review what genuinely needs attention now versus what can safely be watched over time, with zero pressure to start treatment the same day.",
  },
];
