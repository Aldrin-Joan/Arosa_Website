export const CLINIC = {
  name: "Arosa Dental Clinic",
  shortName: "Arosa Dental",
  city: "Bengaluru",
  neighbourhood: "Indiranagar",
  tagline: "Four dental specialists with in-house 3D imaging and clear schedules.",
  address: "42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  addressLine1: "42, 12th Main Road, HAL 2nd Stage",
  addressLine2: "Indiranagar, Bengaluru 560038",
  landmark: "Opposite Indiranagar Club gate, 400 m from Indiranagar Metro station",
  parkingNote: "Dedicated basement parking for 6 cars and ground-level two-wheeler bays.",
  mapUrl: "https://maps.google.com/?q=12th+Main+Road+Indiranagar+Bengaluru+560038",
  embedMapUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=77.6305%2C12.9665%2C77.6465%2C12.9785&layer=mapnik&marker=12.9725%2C77.6385",
  phone: "+91 80 4123 7890",
  phoneHref: "tel:+918041237890",
  mobile: "+91 98450 12345",
  mobileHref: "tel:+919845012345",
  whatsappDigits: "919845012345",
  whatsappMessage: "Hi Arosa Dental Clinic, I would like to ask about an appointment.",
  email: "care@arosadental.example",
  timezone: "Asia/Kolkata",
  hours: [
    { days: "Monday – Friday", morning: "10:00 – 13:00", evening: "17:00 – 20:00", display: "10:00 – 13:00 & 17:00 – 20:00 IST" },
    { days: "Saturday", morning: "10:00 – 14:00", evening: "", display: "10:00 – 14:00 IST" },
    { days: "Sunday", morning: "", evening: "", display: "Closed" },
  ],
  demoOtp: "482910",
  otpLength: 6 as 6 | 8,
  storageKey: "arosa_noir_gold_v1",
  sampleRating: "4.9",
  sampleReviewCount: 312,
  disclaimer:
    "Illustrative concept template (Arosa Dental Clinic): practitioner profiles, equipment photos, sample reviews, metrics, and before/after comparisons are placeholder demo assets to be replaced with verified clinic records and written patient consent before launch.",
};

export function getWhatsAppUrl(customText?: string): string {
  const msg = customText || CLINIC.whatsappMessage;
  return `https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}
