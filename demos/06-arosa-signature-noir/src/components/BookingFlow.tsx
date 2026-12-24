"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { DOCTORS, getDoctorById, getDoctorsForTreatment } from "@/data/doctors";
import { TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import {
  addDays,
  buildIcsDownload,
  formatDateDayTile,
  formatDateShort,
  getFreeSlots,
  getTodayIstIso,
  getUpcomingDates,
  getWeekday,
  makeSeedAppointments,
  type Appointment,
} from "@/data/booking";

type Step = 1 | 2 | 3 | 4 | 5 | 6; // 6 = confirmed

const STEP_LABELS = ["Treatment", "Doctor", "Date & slot", "Verify", "Confirm"];

function loadSavedAppointments(): Appointment[] {
  if (typeof window === "undefined") return makeSeedAppointments();
  try {
    const raw = window.localStorage.getItem(CLINIC.storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return makeSeedAppointments();
}

export function BookingFlow() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"book" | "mine">("book");
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    makeSeedAppointments()
  );
  const [hydrated, setHydrated] = useState(false);

  const initialTxSlug = searchParams.get("treatment") || TREATMENTS[0].slug;
  const initialTx = getTreatmentBySlug(initialTxSlug) ?? TREATMENTS[0];
  const initialDoc = searchParams.get("doctor") || "any";
  const today = getTodayIstIso();
  const defaultBizDate = getWeekday(today) === 0 ? addDays(today, 1) : today;
  const initialDate = searchParams.get("date") || defaultBizDate;
  const initialSlot = searchParams.get("slot") || "";

  const [step, setStep] = useState<Step>(
    initialSlot ? 4 : searchParams.get("treatment") ? 2 : 1
  );
  const [treatmentSlug, setTreatmentSlug] = useState(initialTx.slug);
  const [doctorId, setDoctorId] = useState(
    initialDoc !== "any" && getDoctorById(initialDoc) ? initialDoc : "any"
  );
  const [dateIso, setDateIso] = useState(initialDate);
  const [selectedStart, setSelectedStart] = useState(initialSlot);
  const [selectedAssignedDoc, setSelectedAssignedDoc] = useState("");
  const [conflictMsg, setConflictMsg] = useState("");
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);

  // Single-field accessible OTP state (Modern Web Guidance sms-otp-form)
  const [authChannel, setAuthChannel] = useState<"email" | "whatsapp">("email");
  const [authContact, setAuthContact] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpError, setOtpError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const otpAbortRef = useRef<AbortController | null>(null);
  const otpFormRef = useRef<HTMLFormElement>(null);

  // Patient confirmation details
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [detailError, setDetailError] = useState("");
  const [confirmedAppt, setConfirmedAppt] = useState<Appointment | null>(null);

  // Cancel confirmation dialog
  const cancelDialogRef = useRef<HTMLDialogElement>(null);
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);

  useEffect(() => {
    setAppointments(loadSavedAppointments());
    setHydrated(true);
    if (searchParams.get("tab") === "mine") {
      setMode("mine");
    }
  }, [searchParams]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CLINIC.storageKey, JSON.stringify(appointments));
    } catch {
      // ignore
    }
  }, [appointments, hydrated]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = window.setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendTimer]);

  // Safari fallback for cancel <dialog closedby="any">
  useEffect(() => {
    const dlg = cancelDialogRef.current;
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;
    const onClick = (event: MouseEvent) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    };
    dlg.addEventListener("click", onClick);
    return () => dlg.removeEventListener("click", onClick);
  }, []);

  const stopOtpListener = () => {
    if (otpAbortRef.current) {
      otpAbortRef.current.abort();
      otpAbortRef.current = null;
    }
  };

  const startWebOtpListener = async () => {
    if (typeof window === "undefined" || !("OTPCredential" in window)) return;
    stopOtpListener();
    const ac = new AbortController();
    otpAbortRef.current = ac;
    try {
      const cred = (await navigator.credentials.get({
        // @ts-expect-error WebOTP API option
        otp: { transport: ["sms"] },
        signal: ac.signal,
      })) as { code?: string } | null;
      if (cred?.code) {
        setOtpCode(cred.code.replace(/\D/g, "").slice(0, CLINIC.otpLength));
        otpFormRef.current?.requestSubmit();
      }
    } catch {
      // Expected on abort / unsupported desktop browser
    }
  };

  useEffect(() => {
    return () => stopOtpListener();
  }, []);

  const activeTx = getTreatmentBySlug(treatmentSlug) ?? TREATMENTS[0];
  const eligibleDocs = useMemo(
    () => getDoctorsForTreatment(activeTx.slug),
    [activeTx.slug]
  );
  const dates = useMemo(() => getUpcomingDates(10), []);
  const slots = useMemo(
    () => getFreeSlots(dateIso, activeTx.slug, doctorId, appointments),
    [dateIso, activeTx.slug, doctorId, appointments]
  );

  const myAppointments = useMemo(
    () => [...appointments].sort((a, b) => `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)),
    [appointments]
  );

  const selectedDoctorLabel =
    doctorId === "any"
      ? selectedAssignedDoc
        ? getDoctorById(selectedAssignedDoc)?.name ?? "Any available doctor"
        : "Any available doctor"
      : getDoctorById(doctorId)?.name ?? "Doctor";

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    if (authChannel === "email" && !authContact.includes("@")) {
      setOtpError("Enter a valid email address to receive your demo code.");
      return;
    }
    if (authChannel === "whatsapp" && authContact.replace(/\D/g, "").length < 8) {
      setOtpError("Enter a valid mobile number to receive your demo code.");
      return;
    }
    setOtpSent(true);
    setResendTimer(60);
    if (authChannel === "whatsapp") void startWebOtpListener();
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    stopOtpListener();
    const clean = otpCode.replace(/\s/g, "");
    if (clean !== CLINIC.demoOtp) {
      setOtpError(`Incorrect code. Use the demo verification code ${CLINIC.demoOtp}.`);
      return;
    }
    setOtpError("");
    if (rescheduleId) {
      const updated = appointments.map((a) => {
        if (a.id !== rescheduleId) return a;
        const [h, m] = (selectedStart || a.start).split(":").map(Number);
        const endMin = h * 60 + m + a.durationMin;
        const endStr = `${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
        return {
          ...a,
          date: dateIso,
          start: selectedStart || a.start,
          end: endStr,
          status: "confirmed" as const,
        };
      });
      setAppointments(updated);
      const target = updated.find((a) => a.id === rescheduleId) ?? null;
      setConfirmedAppt(target);
      setRescheduleId(null);
      setStep(6);
      return;
    }
    setStep(5);
  };

  const handleGoogleDemo = () => {
    stopOtpListener();
    setAuthContact("patient.demo@gmail.com");
    setOtpError("");
    setStep(5);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setDetailError("");
    if (patientName.trim().length < 2) {
      setDetailError("Enter your full name to reserve this slot.");
      return;
    }
    if (patientPhone.replace(/\D/g, "").length < 8) {
      setDetailError("Enter a valid contact phone number.");
      return;
    }

    const startTime = selectedStart || slots.find((s) => s.available)?.start || "10:00";
    const matchSlot = slots.find((s) => s.start === startTime);
    const assignedDocId =
      doctorId === "any"
        ? selectedAssignedDoc || matchSlot?.doctorId || eligibleDocs[0].id
        : doctorId;
    const doc = getDoctorById(assignedDocId) ?? DOCTORS[0];
    const [h, m] = startTime.split(":").map(Number);
    const endMin = h * 60 + m + activeTx.durationMin;
    const endStr = `${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;

    const created: Appointment = {
      id: `AR-${Math.floor(5000 + Math.random() * 4900)}`,
      treatmentSlug: activeTx.slug,
      treatmentName: activeTx.name,
      durationMin: activeTx.durationMin,
      doctorId: doc.id,
      doctorName: doc.name,
      date: dateIso,
      start: startTime,
      end: endStr,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: authContact.trim() || "patient@arosadental.example",
      status: "confirmed",
      notes: notes.trim() || undefined,
      createdAt: new Date().toISOString(),
      isNew: true,
    };

    setAppointments((prev) => [created, ...prev]);
    setConfirmedAppt(created);
    setStep(6);
  };

  const triggerConflictPreview = () => {
    const firstFree = slots.find((s) => s.available);
    if (!firstFree) {
      setConflictMsg("That slot was just reserved by another patient. Please pick another open time below.");
      return;
    }
    const takenSlot: Appointment = {
      id: `LOCK-${Math.floor(100 + Math.random() * 899)}`,
      treatmentSlug: activeTx.slug,
      treatmentName: activeTx.name,
      durationMin: activeTx.durationMin,
      doctorId: firstFree.doctorId,
      doctorName: firstFree.doctorName,
      date: dateIso,
      start: firstFree.start,
      end: firstFree.end,
      patientName: "Concurrent booking (simulated)",
      patientPhone: "+91 98450 00000",
      patientEmail: "held@demo.local",
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [takenSlot, ...prev]);
    if (selectedStart === firstFree.start) setSelectedStart("");
    setConflictMsg(
      `${firstFree.start} IST with ${firstFree.doctorName} was just taken by another booking. The list below has updated — choose the next open slot.`
    );
  };

  const downloadIcs = (appt: Appointment) => {
    const ics = buildIcsDownload(appt);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arosa-${appt.id.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const openCancelDialog = (id: string) => {
    setPendingCancelId(id);
    cancelDialogRef.current?.showModal();
  };

  const confirmCancel = () => {
    if (!pendingCancelId) return;
    setAppointments((prev) =>
      prev.map((a) => (a.id === pendingCancelId ? { ...a, status: "cancelled" } : a))
    );
    setPendingCancelId(null);
    cancelDialogRef.current?.close();
  };

  const startReschedule = (appt: Appointment) => {
    setRescheduleId(appt.id);
    setTreatmentSlug(appt.treatmentSlug);
    setDoctorId(appt.doctorId);
    setDateIso(appt.date);
    setSelectedStart("");
    setConflictMsg("");
    setMode("book");
    setStep(3);
  };

  return (
    <div className="space-y-8">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div
          role="tablist"
          aria-label="Booking console view"
          className="inline-flex rounded-full bg-[#111114] border border-[var(--gold-line)] p-1"
        >
          {[
            { id: "book" as const, label: "Book a slot" },
            { id: "mine" as const, label: `My appointments (${myAppointments.filter((a) => a.status !== "cancelled").length})` },
          ].map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`relative min-h-[42px] px-5 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                  active ? "text-[#09090B]" : "text-[#B8B0A2] hover:text-[#F4EFE6]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arosa-book-mode"
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#DFC184]"
                  />
                )}
                <span className="relative z-10 tabular">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[14px] text-[#B8B0A2] tabular">
          Clinic timezone: <span className="text-[#F4EFE6] font-medium">Asia/Kolkata (IST)</span>
        </p>
      </div>

      {mode === "mine" ? (
        <div className="space-y-4">
          {myAppointments.length === 0 ? (
            <div className="bg-[#111114] border border-[var(--border)] rounded-[2px] p-10 text-center space-y-4">
              <p className="text-[16px] text-[#B8B0A2]">No appointments saved in this browser yet.</p>
              <button type="button" onClick={() => setMode("book")} className="btn-champagne">
                Book your first slot
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {myAppointments.map((a) => {
                const isCancelled = a.status === "cancelled";
                const badgeCls =
                  a.status === "confirmed"
                    ? "bg-[var(--avail-bg)] text-[var(--avail-ink)] border border-[#A9E2C4]/30"
                    : a.status === "pending"
                      ? "bg-[var(--pending-bg)] text-[var(--pending-ink)] border border-dashed border-[#F5CFA0]/50"
                      : a.status === "cancelled"
                        ? "bg-[var(--closed-bg)] text-[var(--closed-ink)] line-through border border-[var(--border)]"
                        : "bg-[var(--booked-bg)] text-[var(--booked-ink)] border border-[var(--gold-line)]";

                return (
                  <article
                    key={a.id}
                    className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-5 flex flex-col gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[14px] text-[#DFC184] tabular">{a.id}</p>
                        <h2 className="font-display text-[24px] font-medium text-[#F4EFE6] leading-snug">
                          {a.treatmentName}
                        </h2>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[14px] font-medium capitalize shrink-0 ${badgeCls}`}>
                        {a.status.replace("_", " ")}
                      </span>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 text-[14px] tabular">
                      <div>
                        <dt className="text-[#B8B0A2]">Doctor</dt>
                        <dd className="text-[#F4EFE6] font-medium">{a.doctorName}</dd>
                      </div>
                      <div>
                        <dt className="text-[#B8B0A2]">Date & IST time</dt>
                        <dd className="text-[#F4EFE6] font-medium">
                          {formatDateShort(a.date)} · {a.start}–{a.end}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#B8B0A2]">Patient</dt>
                        <dd className="text-[#F4EFE6]">{a.patientName}</dd>
                      </div>
                      <div>
                        <dt className="text-[#B8B0A2]">Contact</dt>
                        <dd className="text-[#F4EFE6]">{a.patientPhone}</dd>
                      </div>
                    </dl>

                    {!isCancelled && (
                      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--border)]">
                        <button
                          type="button"
                          onClick={() => downloadIcs(a)}
                          className="btn-noir-outline min-h-[40px] px-4 text-[14px]"
                        >
                          <Download className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                          .ics calendar
                        </button>
                        <button
                          type="button"
                          onClick={() => startReschedule(a)}
                          className="min-h-[40px] px-4 rounded-full border border-[var(--border-strong)] text-[14px] text-[#F4EFE6] hover:border-[#DFC184] cursor-pointer"
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => openCancelDialog(a.id)}
                          className="min-h-[40px] px-4 rounded-full border border-[#F8B8B2]/40 text-[14px] text-[#F8B8B2] hover:bg-[#2D1414] cursor-pointer ml-auto"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Booking Console */}
          <div className="lg:col-span-8 space-y-6">
            {/* Stepper Progress */}
            {step <= 5 && (
              <ol
                aria-label="Booking progress"
                className="flex flex-wrap items-center gap-2 sm:gap-3"
              >
                {STEP_LABELS.map((label, i) => {
                  const idx = (i + 1) as Step;
                  const done = step > idx;
                  const current = step === idx;
                  return (
                    <li key={label} className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={idx > step}
                        onClick={() => setStep(idx)}
                        className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 rounded-full text-[14px] font-medium transition-colors tabular ${
                          current
                            ? "bg-[#DFC184] text-[#09090B]"
                            : done
                              ? "bg-[#19191E] text-[#DFC184] border border-[var(--gold-line-strong)] cursor-pointer"
                              : "bg-[#111114] text-[#B8B0A2] border border-[var(--border)] opacity-75 cursor-not-allowed"
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" aria-hidden="true" /> : <span>{idx}</span>}
                        <span className="hidden sm:inline">{label}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Step 1: Treatment */}
            {step === 1 && (
              <section className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
                  Choose a treatment
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {TREATMENTS.map((tx) => {
                    const selected = tx.slug === treatmentSlug;
                    return (
                      <button
                        key={tx.slug}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setTreatmentSlug(tx.slug);
                          setSelectedStart("");
                          setDoctorId("any");
                          setStep(2);
                        }}
                        className={`text-left p-4 rounded-[2px] border transition-colors cursor-pointer ${
                          selected
                            ? "bg-[#DFC184]/12 border-[#DFC184]"
                            : "bg-[#09090B] border-[var(--border-strong)] hover:border-[var(--gold-line-strong)]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-[15px] text-[#F4EFE6]">
                            {tx.name}
                          </span>
                          <span className="text-[14px] text-[#DFC184] tabular whitespace-nowrap">
                            {tx.durationMin}m
                          </span>
                        </div>
                        <p className="mt-1 text-[14px] text-[#B8B0A2] line-clamp-2">
                          {tx.visitCountLabel} · {tx.comfortNote}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Step 2: Doctor */}
            {step === 2 && (
              <section className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
                    Choose a specialist
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[14px] text-[#DFC184] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Treatment
                  </button>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    aria-pressed={doctorId === "any"}
                    onClick={() => {
                      setDoctorId("any");
                      setSelectedStart("");
                      setStep(3);
                    }}
                    className={`w-full text-left p-4 rounded-[2px] border transition-colors cursor-pointer ${
                      doctorId === "any"
                        ? "bg-[#DFC184]/12 border-[#DFC184]"
                        : "bg-[#09090B] border-[var(--border-strong)] hover:border-[var(--gold-line-strong)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-[#19191E] border border-[var(--gold-line-strong)] flex items-center justify-center text-[#DFC184]">
                        <User className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[16px] font-semibold text-[#F4EFE6]">
                          Any available doctor (earliest slot)
                        </div>
                        <div className="text-[14px] text-[#B8B0A2]">
                          Assigns the qualified specialist with the lightest schedule that day.
                        </div>
                      </div>
                    </div>
                  </button>

                  {eligibleDocs.map((d) => {
                    const selected = doctorId === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDoctorId(d.id);
                          setSelectedStart("");
                          setStep(3);
                        }}
                        className={`w-full text-left p-4 rounded-[2px] border transition-colors cursor-pointer flex items-center gap-4 ${
                          selected
                            ? "bg-[#DFC184]/12 border-[#DFC184]"
                            : "bg-[#09090B] border-[var(--border-strong)] hover:border-[var(--gold-line-strong)]"
                        }`}
                      >
                        <img
                          src={d.photo}
                          alt={`Portrait of ${d.name}`}
                          className="w-14 h-14 rounded-full object-cover object-[center_20%] border border-[var(--gold-line)] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[16px] font-semibold text-[#F4EFE6]">
                            {d.name}
                          </div>
                          <div className="text-[14px] text-[#DFC184]">
                            {d.credentials}
                          </div>
                          <div className="text-[14px] text-[#B8B0A2] tabular">
                            {d.yearsExperience} yrs · {d.languages.join(", ")}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Step 3: Date & IST Slot */}
            {step === 3 && (
              <section className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
                    Pick a date & IST slot
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[14px] text-[#DFC184] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Doctor
                  </button>
                </div>

                {/* Scroll-snap date strip */}
                <div
                  role="group"
                  aria-label="Choose appointment date"
                  className="date-snap-strip flex gap-2.5 overflow-x-auto pb-2"
                >
                  {dates.map((dt) => {
                    const tile = formatDateDayTile(dt);
                    const isSun = getWeekday(dt) === 0;
                    const active = dt === dateIso;
                    return (
                      <button
                        key={dt}
                        type="button"
                        disabled={isSun}
                        onClick={() => {
                          setDateIso(dt);
                          setSelectedStart("");
                          setConflictMsg("");
                        }}
                        className={`date-snap-item shrink-0 w-[76px] min-h-[78px] rounded-[2px] border flex flex-col items-center justify-center tabular transition-colors ${
                          isSun
                            ? "hatch-closed-dark border-[var(--border)] text-[#B8B0A2]/60 cursor-not-allowed"
                            : active
                              ? "bg-[#DFC184] border-[#DFC184] text-[#09090B] font-semibold cursor-pointer"
                              : "bg-[#09090B] border-[var(--border-strong)] text-[#F4EFE6] hover:border-[#DFC184] cursor-pointer"
                        }`}
                      >
                        <span className="text-[14px]">{tile.dow}</span>
                        <span className="text-[20px] font-semibold leading-tight">{tile.day}</span>
                        <span className="text-[14px]">{isSun ? "Closed" : tile.mon}</span>
                      </button>
                    );
                  })}
                </div>

                {conflictMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-[2px] bg-[var(--error-bg)] border border-[#F8B8B2]/45 text-[#F8B8B2] text-[14px]"
                  >
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{conflictMsg}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                    <span className="text-[#F4EFE6] font-medium">
                      Open times on {formatDateShort(dateIso)}
                    </span>
                    <button
                      type="button"
                      onClick={triggerConflictPreview}
                      className="text-[#DFC184] underline underline-offset-4 hover:text-[#EBD3A0] cursor-pointer min-h-[36px]"
                    >
                      Preview slot just taken
                    </button>
                  </div>

                  {slots.length === 0 ? (
                    <p className="py-6 text-[15px] text-[#B8B0A2]">
                      Clinic is closed on this date. Pick another weekday or Saturday above.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {slots.map((slot) => {
                        const selected = selectedStart === slot.start && slot.available;
                        if (!slot.available) {
                          return (
                            <span
                              key={`${slot.start}-booked`}
                              className="hatch-closed-dark inline-flex flex-col items-center justify-center min-h-[54px] px-2 rounded-[2px] border border-[var(--border)] text-[14px] text-[#B8B0A2] tabular"
                            >
                              <span className="line-through">{slot.start}</span>
                              <span className="text-[14px]">Booked</span>
                            </span>
                          );
                        }
                        return (
                          <button
                            key={`${slot.start}-${slot.doctorId}`}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setSelectedStart(slot.start);
                              setSelectedAssignedDoc(slot.doctorId);
                              setConflictMsg("");
                            }}
                            className={`inline-flex flex-col items-center justify-center min-h-[54px] px-2 rounded-[2px] border tabular transition-colors duration-100 cursor-pointer ${
                              selected
                                ? "bg-[#DFC184] border-[#DFC184] text-[#09090B] font-semibold"
                                : "bg-[#09090B] border-[var(--gold-line-strong)] text-[#F4EFE6] hover:bg-[#DFC184]/12 hover:border-[#DFC184]"
                            }`}
                          >
                            <span className="text-[15px]">{slot.start}</span>
                            <span
                              className={`text-[14px] ${
                                selected ? "text-[#09090B]" : "text-[#A9E2C4]"
                              }`}
                            >
                              {selected ? "Selected" : "Open"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    disabled={!selectedStart}
                    onClick={() => setStep(4)}
                    className="btn-champagne min-h-[48px] px-7 disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    {rescheduleId ? "Continue to verify change" : "Continue to verification"}
                  </button>
                </div>
              </section>
            )}

            {/* Step 4: Accessible Single-Field OTP Verification */}
            {step === 4 && (
              <section className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
                    Verify your booking
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[14px] text-[#DFC184] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Time slot
                  </button>
                </div>

                <div className="inline-flex rounded-full bg-[#09090B] border border-[var(--border-strong)] p-1">
                  {[
                    { id: "email" as const, label: "Email code" },
                    { id: "whatsapp" as const, label: "WhatsApp code" },
                  ].map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      aria-pressed={authChannel === ch.id}
                      onClick={() => {
                        setAuthChannel(ch.id);
                        setOtpSent(false);
                        setOtpError("");
                      }}
                      className={`min-h-[40px] px-4 rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                        authChannel === ch.id
                          ? "bg-[#DFC184] text-[#09090B]"
                          : "text-[#B8B0A2] hover:text-[#F4EFE6]"
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>

                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div className="space-y-1.5">
                      <label htmlFor="auth-contact" className="block text-[14px] font-medium text-[#F4EFE6]">
                        {authChannel === "email" ? "Email address" : "WhatsApp mobile number"}
                      </label>
                      <p id="auth-contact-hint" className="text-[14px] text-[#B8B0A2]">
                        No passwords required. Demo mode displays your one-time code on screen.
                      </p>
                      <input
                        id="auth-contact"
                        type={authChannel === "email" ? "email" : "tel"}
                        value={authContact}
                        onChange={(e) => setAuthContact(e.target.value)}
                        aria-describedby="auth-contact-hint"
                        placeholder={authChannel === "email" ? "name@example.com" : "+91 98450 12345"}
                        className="w-full max-w-[420px] min-h-[48px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[16px] text-[#F4EFE6] placeholder:text-[#B8B0A2]/70 focus:border-[#DFC184]"
                      />
                    </div>

                    {otpError && (
                      <p role="alert" className="text-[14px] text-[#F8B8B2]">
                        {otpError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button type="submit" className="btn-champagne min-h-[48px] px-6">
                        Send verification code
                      </button>
                      <button
                        type="button"
                        onClick={handleGoogleDemo}
                        className="btn-noir-outline min-h-[48px] px-5"
                      >
                        Continue with Google (demo)
                      </button>
                    </div>
                  </form>
                ) : (
                  <form ref={otpFormRef} onSubmit={handleVerifyOtp} className="space-y-5">
                    <div className="bg-[#09090B] border border-[var(--gold-line)] rounded-[2px] p-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
                      <div className="flex items-center gap-2 text-[#F4EFE6]">
                        <ShieldCheck className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                        <span>
                          Demo code sent to <strong className="text-[#DFC184]">{authContact}</strong>:
                        </span>
                      </div>
                      <span className="font-semibold text-[18px] tracking-[0.18em] text-[#DFC184] tabular select-all">
                        {CLINIC.demoOtp}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="otp-single-input" className="block text-[14px] font-medium text-[#F4EFE6]">
                        6-digit verification code
                      </label>
                      {/* Hint placed ABOVE input per Modern Web Guidance sms-otp-form */}
                      <p id="otp-hint" className="text-[14px] text-[#B8B0A2]">
                        Type or paste all 6 digits together. Auto-fill supported via SMS/keyboard.
                      </p>
                      <input
                        id="otp-single-input"
                        name="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={CLINIC.otpLength}
                        value={otpCode}
                        onChange={(e) =>
                          setOtpCode(e.target.value.replace(/\D/g, "").slice(0, CLINIC.otpLength))
                        }
                        aria-describedby="otp-hint"
                        placeholder="482910"
                        className="w-full max-w-[280px] min-h-[54px] px-5 rounded-[2px] bg-[#09090B] border border-[var(--gold-line-strong)] text-[22px] tracking-[0.34em] text-[#F4EFE6] placeholder:text-[#B8B0A2]/40 focus:border-[#DFC184] tabular"
                      />
                    </div>

                    {otpError && (
                      <p role="alert" className="text-[14px] text-[#F8B8B2]">
                        {otpError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4">
                      <button type="submit" className="btn-champagne min-h-[48px] px-7">
                        Verify code
                      </button>
                      <button
                        type="button"
                        disabled={resendTimer > 0}
                        onClick={() => {
                          setResendTimer(60);
                          setOtpCode("");
                          if (authChannel === "whatsapp") void startWebOtpListener();
                        }}
                        className="min-h-[44px] text-[14px] text-[#DFC184] disabled:text-[#B8B0A2] cursor-pointer disabled:cursor-not-allowed tabular"
                      >
                        {resendTimer > 0 ? `Resend code in ${resendTimer}s` : "Resend code"}
                      </button>
                    </div>
                  </form>
                )}
              </section>
            )}

            {/* Step 5: Confirm Patient Details */}
            {step === 5 && (
              <form
                onSubmit={handleConfirmBooking}
                noValidate
                className="bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-[30px] font-medium text-[#F4EFE6]">
                    Confirm appointment details
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[14px] text-[#DFC184] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Verify
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="bk-name" className="block text-[14px] font-medium text-[#F4EFE6]">
                      Patient full name
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full min-h-[48px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="bk-phone" className="block text-[14px] font-medium text-[#F4EFE6]">
                      Contact phone number
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+91 98450 12345"
                      className="w-full min-h-[48px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184] tabular"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bk-notes" className="block text-[14px] font-medium text-[#F4EFE6]">
                    Short visit note (optional)
                  </label>
                  <p id="bk-notes-hint" className="text-[14px] text-[#B8B0A2]">
                    Keep it brief (e.g. “cold sensitivity on lower molar”). Avoid sharing detailed medical history here.
                  </p>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    aria-describedby="bk-notes-hint"
                    className="w-full px-4 py-3 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184]"
                  />
                </div>

                {detailError && (
                  <p role="alert" className="text-[14px] text-[#F8B8B2]">
                    {detailError}
                  </p>
                )}

                <button type="submit" className="btn-champagne min-h-[48px] px-8 text-[15px]">
                  Confirm booking
                </button>
              </form>
            )}

            {/* Step 6: Confirmation */}
            {step === 6 && confirmedAppt && (
              <section className="bg-[#111114] border border-[#A9E2C4]/45 rounded-[2px] p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#A9E2C4] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-[14px] text-[#A9E2C4] font-medium tabular">
                      Confirmed · Reference {confirmedAppt.id}
                    </p>
                    <h2 className="font-display text-[32px] font-medium text-[#F4EFE6]">
                      Your visit is booked
                    </h2>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#09090B] border border-[var(--border)] rounded-[2px] p-5 text-[15px] tabular">
                  <div>
                    <dt className="text-[14px] text-[#B8B0A2]">Treatment</dt>
                    <dd className="text-[#F4EFE6] font-medium">{confirmedAppt.treatmentName}</dd>
                  </div>
                  <div>
                    <dt className="text-[14px] text-[#B8B0A2]">Doctor</dt>
                    <dd className="text-[#F4EFE6] font-medium">{confirmedAppt.doctorName}</dd>
                  </div>
                  <div>
                    <dt className="text-[14px] text-[#B8B0A2]">Date & time (IST)</dt>
                    <dd className="text-[#DFC184] font-semibold">
                      {formatDateShort(confirmedAppt.date)} · {confirmedAppt.start}–{confirmedAppt.end}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[14px] text-[#B8B0A2]">Patient</dt>
                    <dd className="text-[#F4EFE6]">{confirmedAppt.patientName}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => downloadIcs(confirmedAppt)}
                    className="btn-champagne min-h-[46px]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download .ics calendar invite
                  </button>
                  <a
                    href={CLINIC.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-noir-outline min-h-[46px]"
                  >
                    <MapPin className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                    Google Maps
                  </a>
                  <button
                    type="button"
                    onClick={() => setMode("mine")}
                    className="min-h-[46px] px-4 text-[14px] font-medium text-[#DFC184] hover:underline underline-offset-4 cursor-pointer"
                  >
                    View My appointments
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* Persistent Summary Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px] bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 space-y-5">
            <h2 className="font-display text-[26px] font-medium text-[#F4EFE6] border-b border-[var(--border)] pb-3">
              Booking summary
            </h2>

            <dl className="space-y-4 text-[14px] tabular">
              <div>
                <dt className="text-[#B8B0A2]">Treatment</dt>
                <dd className="text-[#F4EFE6] font-semibold text-[15px] mt-0.5">
                  {activeTx.name}
                </dd>
                <dd className="text-[#DFC184] mt-0.5 inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {activeTx.durationMin} min · {activeTx.visitCountLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[#B8B0A2]">Specialist</dt>
                <dd className="text-[#F4EFE6] font-medium text-[15px] mt-0.5">
                  {selectedDoctorLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[#B8B0A2]">Selected slot (IST)</dt>
                <dd className="text-[#F4EFE6] font-medium text-[15px] mt-0.5 inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#DFC184]" aria-hidden="true" />
                  {formatDateShort(dateIso)}
                  {selectedStart ? ` · ${selectedStart}` : " · Time not picked"}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[var(--border)] text-[14px] text-[#B8B0A2] space-y-2">
              <p>{CLINIC.addressLine1}, {CLINIC.neighbourhood}</p>
              <Link
                href="/faq/"
                className="inline-block text-[#DFC184] hover:underline underline-offset-4"
              >
                Need clinic hours or parking info?
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Cancel Confirmation Dialog (autofocus on Keep appointment) */}
      <dialog
        ref={cancelDialogRef}
        aria-labelledby="cancel-dialog-title"
        className="arosa-dialog m-auto w-[min(92vw,440px)] rounded-[2px] bg-[#111114] border border-[var(--gold-line-strong)] p-6 text-[#F4EFE6]"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="space-y-4">
          <h2 id="cancel-dialog-title" className="font-display text-[28px] font-medium text-[#F4EFE6]">
            Cancel this appointment?
          </h2>
          <p className="text-[15px] text-[#B8B0A2]">
            Your reserved IST slot will be released immediately so another patient can book it.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              autoFocus
              onClick={() => cancelDialogRef.current?.close()}
              className="btn-champagne"
            >
              Keep appointment
            </button>
            <button
              type="button"
              onClick={confirmCancel}
              className="min-h-[44px] px-5 rounded-full border border-[#F8B8B2]/50 text-[14px] font-medium text-[#F8B8B2] hover:bg-[#2D1414] cursor-pointer"
            >
              Cancel slot
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
