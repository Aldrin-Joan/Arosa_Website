import { DOCTORS, type Doctor } from "./doctors";
import { TREATMENTS } from "./treatments";
import { CLINIC } from "./clinic";

export type AppointmentStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "no_show"
  | "cancelled";

export interface Appointment {
  id: string;
  treatmentSlug: string;
  treatmentName: string;
  durationMin: number;
  doctorId: string;
  doctorName: string;
  date: string; // YYYY-MM-DD in Asia/Kolkata
  start: string; // HH:MM IST
  end: string; // HH:MM IST
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  isNew?: boolean;
}

export interface SlotOption {
  start: string;
  end: string;
  doctorId: string;
  doctorName: string;
  available: boolean;
  reason?: "booked" | "past" | "closed";
}

export interface DoctorException {
  id: string;
  doctorId: string;
  onDate: string;
  kind: "closed" | "custom";
  ranges?: [string, string][];
  note: string;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function fromMinutes(mins: number): string {
  return `${pad2(Math.floor(mins / 60))}:${pad2(mins % 60)}`;
}

export function addDays(baseIso: string, delta: number): string {
  const [y, m, d] = baseIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

export function getWeekday(dateIso: string): number {
  const [y, m, d] = dateIso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function formatDateShort(dateIso: string): string {
  const [y, m, d] = dateIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatDateDayTile(dateIso: string): { dow: string; day: string; mon: string } {
  const [y, m, d] = dateIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return {
    dow: dt.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
    day: String(d),
    mon: dt.toLocaleDateString("en-IN", { month: "short", timeZone: "UTC" }),
  };
}

export function getTodayIstIso(): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: CLINIC.timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === "year")?.value ?? "2026";
    const m = parts.find((p) => p.type === "month")?.value ?? "12";
    const d = parts.find((p) => p.type === "day")?.value ?? "21";
    return `${y}-${m}-${d}`;
  } catch {
    return "2026-12-21";
  }
}

export function getUpcomingDates(count = 10): string[] {
  const today = getTodayIstIso();
  return Array.from({ length: count }, (_, i) => addDays(today, i));
}

export function makeSeedAppointments(): Appointment[] {
  const today = getTodayIstIso();
  const nextBiz = getWeekday(today) === 0 ? addDays(today, 1) : today;
  const day2 = getWeekday(addDays(nextBiz, 1)) === 0 ? addDays(nextBiz, 2) : addDays(nextBiz, 1);

  return [
    {
      id: "AP-4012",
      treatmentSlug: "root-canal-crown-assessment",
      treatmentName: "Root Canal & Crown Assessment",
      durationMin: 60,
      doctorId: "dr-iyer",
      doctorName: "Dr. Kavitha Iyer",
      date: nextBiz,
      start: "10:00",
      end: "11:00",
      patientName: "Deepa Krishnan",
      patientPhone: "+91 98451 22014",
      patientEmail: "deepa.k@example.in",
      status: "confirmed",
      notes: "Cold sensitivity on lower right molar",
      createdAt: `${nextBiz}T08:15:00Z`,
    },
    {
      id: "AP-4013",
      treatmentSlug: "comprehensive-checkup-scan",
      treatmentName: "Comprehensive Check-up & Scan",
      durationMin: 30,
      doctorId: "dr-rao",
      doctorName: "Dr. Ananya Rao",
      date: nextBiz,
      start: "10:30",
      end: "11:00",
      patientName: "Siddharth Verma",
      patientPhone: "+91 99002 41873",
      patientEmail: "sid.verma@example.in",
      status: "confirmed",
      notes: "First visit, requested baseline scan",
      createdAt: `${nextBiz}T08:30:00Z`,
    },
    {
      id: "AP-4014",
      treatmentSlug: "clear-aligner-consultation",
      treatmentName: "Clear Aligner Consultation",
      durationMin: 45,
      doctorId: "dr-menon",
      doctorName: "Dr. Rohan Menon",
      date: nextBiz,
      start: "11:00",
      end: "11:45",
      patientName: "Neha Subramanian",
      patientPhone: "+91 98805 63109",
      patientEmail: "neha.s@example.in",
      status: "pending",
      notes: "Bringing old retainer",
      createdAt: `${nextBiz}T09:05:00Z`,
    },
    {
      id: "AP-4015",
      treatmentSlug: "ultrasonic-scaling-polishing",
      treatmentName: "Ultrasonic Scaling & Polishing",
      durationMin: 45,
      doctorId: "dr-nair",
      doctorName: "Dr. Vikram Nair",
      date: nextBiz,
      start: "11:30",
      end: "12:15",
      patientName: "Raghavendra M.",
      patientPhone: "+91 97400 18345",
      patientEmail: "raghav.m@example.in",
      status: "confirmed",
      notes: "6-month maintenance",
      createdAt: `${nextBiz}T09:20:00Z`,
    },
    {
      id: "AP-4016",
      treatmentSlug: "guided-dental-implants-3d",
      treatmentName: "Guided Dental Implants & 3D Planning",
      durationMin: 60,
      doctorId: "dr-rao",
      doctorName: "Dr. Ananya Rao",
      date: nextBiz,
      start: "17:00",
      end: "18:00",
      patientName: "Harish Bhat",
      patientPhone: "+91 98456 77420",
      patientEmail: "harish.b@example.in",
      status: "confirmed",
      notes: "Stage 1 guide review",
      createdAt: `${nextBiz}T09:40:00Z`,
    },
    {
      id: "AP-4017",
      treatmentSlug: "porcelain-veneers-smile-design",
      treatmentName: "Porcelain Veneers & Smile Design",
      durationMin: 60,
      doctorId: "dr-nair",
      doctorName: "Dr. Vikram Nair",
      date: day2,
      start: "10:00",
      end: "11:00",
      patientName: "Aishwarya P.",
      patientPhone: "+91 99860 33120",
      patientEmail: "aishwarya.p@example.in",
      status: "confirmed",
      notes: "Mock-up preview visit",
      createdAt: `${nextBiz}T10:12:00Z`,
    },
    {
      id: "AP-4018",
      treatmentSlug: "tooth-coloured-fillings-preventive",
      treatmentName: "Tooth-Coloured Fillings & Preventive Care",
      durationMin: 30,
      doctorId: "dr-iyer",
      doctorName: "Dr. Kavitha Iyer",
      date: day2,
      start: "17:30",
      end: "18:00",
      patientName: "Manoj Tiwari",
      patientPhone: "+91 96111 49082",
      patientEmail: "manoj.t@example.in",
      status: "pending",
      notes: "Chipped upper premolar",
      createdAt: `${nextBiz}T10:30:00Z`,
    },
  ];
}

export function getDoctorRanges(
  doctor: Doctor,
  dateIso: string,
  rulesOverride: Record<string, Record<number, [string, string][]>>,
  exceptions: DoctorException[]
): [string, string][] {
  const ex = exceptions.find((e) => e.doctorId === doctor.id && e.onDate === dateIso);
  if (ex) {
    return ex.kind === "closed" ? [] : ex.ranges ?? [];
  }
  const map = rulesOverride[doctor.id] ?? doctor.rules;
  const weekday = getWeekday(dateIso);
  return map[weekday] ?? [];
}

/**
 * Computes live free slots for a given date, treatment slug, and optional doctorId.
 * When doctorId === "any", selects the eligible free doctor with the fewest active bookings that day.
 */
export function getFreeSlots(
  dateIso: string,
  treatmentSlug: string,
  doctorId: string,
  appointments: Appointment[],
  rulesOverride: Record<string, Record<number, [string, string][]>> = {},
  exceptions: DoctorException[] = []
): SlotOption[] {
  const tx = TREATMENTS.find((t) => t.slug === treatmentSlug) ?? TREATMENTS[0];
  const step = 30;
  const eligible =
    doctorId === "any"
      ? DOCTORS.filter((d) => d.treatmentSlugs.includes(tx.slug))
      : DOCTORS.filter((d) => d.id === doctorId && d.treatmentSlugs.includes(tx.slug));

  if (eligible.length === 0) return [];

  const activeByDoc = new Map<string, Appointment[]>();
  for (const d of eligible) {
    activeByDoc.set(
      d.id,
      appointments.filter(
        (a) =>
          a.doctorId === d.id &&
          a.date === dateIso &&
          (a.status === "confirmed" || a.status === "pending")
      )
    );
  }

  // Collect all candidate start times across eligible doctors
  const candidateStarts = new Set<number>();
  for (const d of eligible) {
    const ranges = getDoctorRanges(d, dateIso, rulesOverride, exceptions);
    for (const [startStr, endStr] of ranges) {
      const rs = toMinutes(startStr);
      const re = toMinutes(endStr);
      for (let t = rs; t + tx.durationMin <= re; t += step) {
        candidateStarts.add(t);
      }
    }
  }

  const sortedStarts = Array.from(candidateStarts).sort((a, b) => a - b);
  return sortedStarts.map((startMin) => {
    const endMin = startMin + tx.durationMin;
    const start = fromMinutes(startMin);
    const end = fromMinutes(endMin);

    const freeDocs = eligible
      .filter((d) => {
        const ranges = getDoctorRanges(d, dateIso, rulesOverride, exceptions);
        const inside = ranges.some(
          ([rs, re]) => startMin >= toMinutes(rs) && endMin <= toMinutes(re)
        );
        if (!inside) return false;
        const clashes = (activeByDoc.get(d.id) ?? []).some(
          (a) => startMin < toMinutes(a.end) && endMin > toMinutes(a.start)
        );
        return !clashes;
      })
      .sort((a, b) => (activeByDoc.get(a.id)?.length ?? 0) - (activeByDoc.get(b.id)?.length ?? 0));

    if (freeDocs.length > 0) {
      return {
        start,
        end,
        doctorId: freeDocs[0].id,
        doctorName: freeDocs[0].name,
        available: true,
      };
    }

    return {
      start,
      end,
      doctorId: eligible[0].id,
      doctorName: eligible[0].name,
      available: false,
      reason: "booked",
    };
  });
}

export function buildIcsDownload(appt: Appointment): string {
  const cleanDate = appt.date.replaceAll("-", "");
  const cleanStart = appt.start.replace(":", "") + "00";
  const cleanEnd = appt.end.replace(":", "") + "00";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Arosa Dental Clinic//Appointment Demo//EN",
    "BEGIN:VEVENT",
    `UID:${appt.id}@arosadental.example`,
    `DTSTART;TZID=Asia/Kolkata:${cleanDate}T${cleanStart}`,
    `DTEND;TZID=Asia/Kolkata:${cleanDate}T${cleanEnd}`,
    `SUMMARY:${appt.treatmentName} — ${appt.doctorName}`,
    `LOCATION:${CLINIC.address}`,
    `DESCRIPTION:Patient: ${appt.patientName}. Booking ref: ${appt.id}. Call ${CLINIC.phone} to modify.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
