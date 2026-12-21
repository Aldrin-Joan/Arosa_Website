export interface Review {
  id: string;
  author: string;
  rating: number;
  month: string;
  source: string;
  treatmentContext: string;
  quote: string;
}

/**
 * Sample placeholder reviews written in plain, grounded language for demo layout.
 * Must be replaced with verbatim approved Google Business Profile reviews before launch.
 */
export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Meenakshi S.",
    rating: 5,
    month: "Nov 2026",
    source: "Sample Google Review",
    treatmentContext: "Root canal & crown",
    quote:
      "Went in with a bad toothache on a Thursday evening. Dr. Iyer showed me the X-ray right on the screen and explained why the tooth could be saved. No rush, and the pain stopped the same night.",
  },
  {
    id: "rev-2",
    author: "Arjun Kulkarni",
    rating: 5,
    month: "Oct 2026",
    source: "Sample Google Review",
    treatmentContext: "Clear aligners",
    quote:
      "Booked a 17:30 slot from my phone without calling anyone. Dr. Menon gave me a straight 14-month estimate after the 3D scan instead of promising unrealistic shortcuts.",
  },
  {
    id: "rev-3",
    author: "Priya & Suresh N.",
    rating: 5,
    month: "Sep 2026",
    source: "Sample Google Review",
    treatmentContext: "Senior care & scaling",
    quote:
      "Brought my father for cleaning and a loose crown check. Ground-floor lift made it easy for him, and Dr. Rao checked his blood-thinner medicines carefully before touching anything.",
  },
  {
    id: "rev-4",
    author: "Karthik R.",
    rating: 5,
    month: "Aug 2026",
    source: "Sample Google Review",
    treatmentContext: "Guided implant",
    quote:
      "They did the 3D scan inside the clinic itself instead of sending me across town. Knowing the exact angle and healing time beforehand made the implant day much less stressful.",
  },
];
