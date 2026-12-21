"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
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
  buildIcsDownload,
  formatDateDayTile,
  formatDateShort,
  getFreeSlots,
  getTodayIstIso,
  getUpcomingDates,
  getWeekday,
  addDays,
  makeSeedAppointments,
  type Appointment,
} from "@/data/booking";

type Step = 1 | 2 | 3 | 4 | 5 | 6; // 6 = confirmed

const STEP_LABELS = [
  "Treatment",
  "Doctor",
  "Date & slot",
  "Verify",
  "Confirm",
];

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

  // OTP state (single-input MWG sms-otp-form standard)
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

  // Cancel dialog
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
      // ignore quota errors
    }
  }, [appointments, hydrated]);

  // Resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = window.setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendTimer]);

  // WebOTP API lifecycle (MWG sms-otp-form)
  const stopWebOtp = () => {
    if (otpAbortRef.current) {
      otpAbortRef.current.abort();
      otpAbortRef.current = null;
    }
  };

  const startWebOtp = async () => {
    if (typeof window === "undefined" || !("OTPCredential" in window)) return;
    stopWebOtp();
    const ac = new AbortController();
    otpAbortRef.current = ac;
    try {
      const cred = (await navigator.credentials.get({
        otp: { transport: ["sms"] },
        signal: ac.signal,
      } as CredentialRequestOptions)) as { code?: string } | null;
      if (cred?.code) {
        setOtpCode(cred.code);
        otpFormRef.current?.requestSubmit();
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
    }
  };

  useEffect(() => () => stopWebOtp(), []);

  const currentTreatment = useMemo(
    () => getTreatmentBySlug(treatmentSlug) ?? TREATMENTS[0],
    [treatmentSlug]
  );

  const eligibleDoctors = useMemo(
    () => getDoctorsForTreatment(currentTreatment.slug),
    [currentTreatment.slug]
  );

  const upcomingDates = useMemo(() => getUpcomingDates(10), []);

  const slots = useMemo(
    () => getFreeSlots(dateIso, treatmentSlug, doctorId, appointments),
    [dateIso, treatmentSlug, doctorId, appointments]
  );

  const activeSlotObj = useMemo(() => {
    if (!selectedStart) return undefined;
    return slots.find((s) => s.start === selectedStart && s.available);
  }, [slots, selectedStart]);

  useEffect(() => {
    if (initialSlot && !selectedAssignedDoc) {
      const match = slots.find((s) => s.start === initialSlot && s.available);
      if (match) setSelectedAssignedDoc(match.doctorId);
    }
  }, [initialSlot, slots, selectedAssignedDoc]);

  const myAppointments = useMemo(() => {
    return appointments
      .filter((a) => a.id.startsWith("BK-") || a.id === "AP-4013")
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  }, [appointments]);

  const handleChooseTreatment = (slug: string) => {
    setTreatmentSlug(slug);
    setSelectedStart("");
    setSelectedAssignedDoc("");
    setConflictMsg("");
    const eligible = getDoctorsForTreatment(slug);
    if (doctorId !== "any" && !eligible.some((d) => d.id === doctorId)) {
      setDoctorId("any");
    }
    setStep(2);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    if (authContact.trim().length < 5) {
      setOtpError(
        authChannel === "email"
          ? "Enter a valid email address to receive the demo code."
          : "Enter a 10-digit mobile number to receive the demo code."
      );
      return;
    }
    setOtpSent(true);
    setResendTimer(60);
    setOtpCode("");
    void startWebOtp();
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    stopWebOtp();
    setOtpError("");
    const cleaned = otpCode.replace(/\D/g, "");
    if (cleaned !== CLINIC.demoOtp) {
      setOtpError(
        `Code did not match. Enter or paste demo code ${CLINIC.demoOtp} to continue.`
      );
      return;
    }
    if (authChannel === "whatsapp" && !patientPhone) {
      setPatientPhone(authContact);
    }
    setStep(5);
  };

  const simulateConflict = () => {
    const firstFree = slots.find((s) => s.available && s.start !== selectedStart);
    setConflictMsg(
      firstFree
        ? `Slot ${selectedStart || "selected"} was just booked by another patient. Switch to the next opening (${firstFree.start} IST with ${firstFree.doctorName}) without losing your choices.`
        : "No other free slots left on this day. Pick the next open date above."
    );
  };

  const switchToNextOpen = () => {
    const next = slots.find((s) => s.available && s.start !== selectedStart);
    if (next) {
      setSelectedStart(next.start);
      setSelectedAssignedDoc(next.doctorId);
      setConflictMsg("");
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setDetailError("");
    if (patientName.trim().length < 2) {
      setDetailError("Enter the patient's full name.");
      return;
    }
    if (patientPhone.trim().length < 8) {
      setDetailError("Enter a reachable phone number so the clinic can call if timings change.");
      return;
    }
    const chosenSlot =
      slots.find((s) => s.start === selectedStart && s.available) ??
      slots.find((s) => s.available);
    if (!chosenSlot) {
      setDetailError("Selected slot is no longer available. Go back to pick another time.");
      return;
    }

    if (rescheduleId) {
      const updatedList = appointments.map((a) =>
        a.id === rescheduleId
          ? {
              ...a,
              date: dateIso,
              start: chosenSlot.start,
              end: chosenSlot.end,
              doctorId: chosenSlot.doctorId,
              doctorName: chosenSlot.doctorName,
              status: "confirmed" as const,
            }
          : a
      );
      setAppointments(updatedList);
      const updated = updatedList.find((a) => a.id === rescheduleId) ?? null;
      setConfirmedAppt(updated);
      setRescheduleId(null);
      setStep(6);
      return;
    }

    const newAppt: Appointment = {
      id: `BK-${Math.floor(1000 + Math.random() * 8999)}`,
      treatmentSlug: currentTreatment.slug,
      treatmentName: currentTreatment.name,
      durationMin: currentTreatment.durationMin,
      doctorId: chosenSlot.doctorId,
      doctorName: chosenSlot.doctorName,
      date: dateIso,
      start: chosenSlot.start,
      end: chosenSlot.end,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: authChannel === "email" ? authContact.trim() : "verified-wa@demo.local",
      status: "confirmed",
      notes: notes.trim() || undefined,
      createdAt: new Date().toISOString(),
      isNew: true,
    };

    setAppointments((prev) => [newAppt, ...prev]);
    setConfirmedAppt(newAppt);
    setStep(6);
  };

  const downloadIcs = (appt: Appointment) => {
    const content = buildIcsDownload(appt);
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arosa-dental-${appt.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const startReschedule = (appt: Appointment) => {
    setTreatmentSlug(appt.treatmentSlug);
    setDoctorId(appt.doctorId);
    setDateIso(appt.date);
    setSelectedStart("");
    setPatientName(appt.patientName);
    setPatientPhone(appt.patientPhone);
    setRescheduleId(appt.id);
    setMode("book");
    setStep(3);
  };

  const confirmCancel = () => {
    if (!pendingCancelId) return;
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === pendingCancelId ? { ...a, status: "cancelled" } : a
      )
    );
    setPendingCancelId(null);
    cancelDialogRef.current?.close();
  };

  const summaryDocName =
    activeSlotObj?.doctorName ??
    (doctorId === "any"
      ? "Any available specialist"
      : getDoctorById(doctorId)?.name ?? "—");

  return (
    <div className="space-y-6">
      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden"
          role="group"
          aria-label="Appointment view"
        >
          <button
            type="button"
            aria-pressed={mode === "book"}
            onClick={() => setMode("book")}
            className={`min-h-[44px] px-4 text-[14px] font-semibold cursor-pointer ${
              mode === "book"
                ? "bg-[var(--ink)] text-white"
                : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
            }`}
          >
            Book a slot
          </button>
          <button
            type="button"
            aria-pressed={mode === "mine"}
            onClick={() => setMode("mine")}
            className={`min-h-[44px] px-4 text-[14px] font-semibold cursor-pointer tabular ${
              mode === "mine"
                ? "bg-[var(--ink)] text-white"
                : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
            }`}
          >
            My appointments ({myAppointments.filter((a) => a.status !== "cancelled").length})
          </button>
        </div>

        <span className="text-[14px] text-[var(--muted)] tabular">
          Demo mode · OTP code: <strong className="text-[var(--ink)]">{CLINIC.demoOtp}</strong>
        </span>
      </div>

      {mode === "mine" ? (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
              Your appointments
            </h2>
            <button
              type="button"
              onClick={() => {
                setMode("book");
                setRescheduleId(null);
                setStep(1);
              }}
              className="btn-primary text-[14px]"
            >
              Book another slot
            </button>
          </div>

          {myAppointments.length === 0 ? (
            <p className="text-[15px] text-[var(--muted)] py-6">
              No appointments booked in this session yet.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {myAppointments.map((a) => (
                <div
                  key={a.id}
                  className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display font-semibold text-[18px] text-[var(--ink)]">
                        {a.treatmentName}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-[4px] text-[13px] font-semibold capitalize ${
                          a.status === "confirmed"
                            ? "bg-[var(--avail-bg)] text-[var(--avail-ink)]"
                            : a.status === "pending"
                              ? "bg-[var(--pending-bg)] text-[var(--pending-ink)]"
                              : "bg-[var(--error-bg)] text-[var(--error-ink)]"
                        }`}
                      >
                        {a.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-[14px] text-[var(--muted)] tabular">
                      Ref <strong className="text-[var(--ink)]">{a.id}</strong> · {formatDateShort(a.date)} · {a.start}–{a.end} IST · {a.doctorName}
                    </p>
                  </div>

                  {a.status !== "cancelled" && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadIcs(a)}
                        className="btn-secondary text-[14px] min-h-[42px] px-3.5"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        .ics
                      </button>
                      <button
                        type="button"
                        onClick={() => startReschedule(a)}
                        className="btn-secondary text-[14px] min-h-[42px] px-3.5"
                      >
                        Reschedule
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPendingCancelId(a.id);
                          cancelDialogRef.current?.showModal();
                        }}
                        className="btn-danger text-[14px] min-h-[42px] px-3.5"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Framed Sheet */}
          <div className="lg:col-span-8 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-5 sm:p-8 space-y-6">
            {/* Step Indicator */}
            {step < 6 && (
              <ol className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--border)]" aria-label="Booking steps">
                {STEP_LABELS.map((label, idx) => {
                  const s = (idx + 1) as Step;
                  const done = step > s;
                  const current = step === s;
                  return (
                    <li key={label} className="shrink-0 flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!done}
                        onClick={() => done && setStep(s)}
                        aria-current={current ? "step" : undefined}
                        className={`inline-flex items-center gap-2 min-h-[40px] px-3 rounded-[6px] text-[14px] font-medium tabular ${
                          current
                            ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                            : done
                              ? "text-[var(--ink)] hover:bg-[var(--surface-alt)] cursor-pointer"
                              : "text-[var(--muted)] cursor-default"
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[12px] font-semibold ${
                            done
                              ? "bg-[var(--accent)] text-white"
                              : current
                                ? "border-2 border-[var(--accent)] text-[var(--accent)]"
                                : "border border-[var(--border-strong)] text-[var(--muted)]"
                          }`}
                        >
                          {done ? <Check className="w-3 h-3" aria-hidden="true" /> : s}
                        </span>
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* STEP 1: Treatment */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                    Choose a treatment
                  </h2>
                  <p className="text-[15px] text-[var(--muted)]">
                    Durations set the exact slot length reserved with your doctor.
                  </p>
                </div>
                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {TREATMENTS.map((tx) => {
                    const selected = tx.slug === treatmentSlug;
                    return (
                      <button
                        key={tx.slug}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleChooseTreatment(tx.slug)}
                        className={`w-full py-4 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? "bg-[var(--accent-soft)]"
                            : "hover:bg-[var(--bg)]"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="font-semibold text-[16px] text-[var(--ink)]">
                            {tx.name}
                          </div>
                          <div className="text-[14px] text-[var(--muted)]">
                            {tx.comfortNote}
                          </div>
                        </div>
                        <span className="shrink-0 text-[14px] font-semibold text-[var(--accent)] tabular">
                          {tx.durationMin} min
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Doctor */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                      Choose a specialist
                    </h2>
                    <p className="text-[15px] text-[var(--muted)]">
                      Showing only doctors who perform {currentTreatment.shortName}.
                    </p>
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="btn-secondary text-[14px] min-h-[40px] px-3">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={doctorId === "any"}
                    onClick={() => {
                      setDoctorId("any");
                      setSelectedStart("");
                      setStep(3);
                    }}
                    className={`p-4 rounded-[6px] border text-left cursor-pointer space-y-1 transition-colors ${
                      doctorId === "any"
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-strong)] hover:bg-[var(--bg)]"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-[16px] text-[var(--ink)]">
                      <Calendar className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                      Any available doctor
                    </div>
                    <p className="text-[14px] text-[var(--muted)]">
                      Earliest open specialist with the fewest bookings that day.
                    </p>
                  </button>

                  {eligibleDoctors.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      aria-pressed={doctorId === d.id}
                      onClick={() => {
                        setDoctorId(d.id);
                        setSelectedStart("");
                        setStep(3);
                      }}
                      className={`p-4 rounded-[6px] border text-left cursor-pointer flex items-start gap-3 transition-colors ${
                        doctorId === d.id
                          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-strong)] hover:bg-[var(--bg)]"
                      }`}
                    >
                      <img
                        src={d.photo}
                        alt={d.name}
                        width={56}
                        height={74}
                        className="w-12 h-16 rounded-[2px] object-cover object-[center_20%] shrink-0 bg-[var(--surface-alt)]"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-[16px] text-[var(--ink)]">
                          {d.name}
                        </div>
                        <div className="text-[14px] text-[var(--muted)] leading-snug">
                          {d.role} · {d.yearsExperience} yrs
                        </div>
                        <div className="text-[13px] text-[var(--accent)] mt-1">
                          {d.languages.slice(0, 3).join(", ")}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Date & Slot */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                      Pick date &amp; time (IST)
                    </h2>
                    <p className="text-[14px] text-[var(--muted)] tabular">
                      {currentTreatment.durationMin}-minute slots · {rescheduleId ? `Rescheduling ${rescheduleId}` : summaryDocName}
                    </p>
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="btn-secondary text-[14px] min-h-[40px] px-3">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back
                  </button>
                </div>

                {/* Weekday horizontal snap strip */}
                <div
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 snap-x"
                  role="group"
                  aria-label="Choose date"
                >
                  {upcomingDates.map((d) => {
                    const tile = formatDateDayTile(d);
                    const isSunday = getWeekday(d) === 0;
                    const active = d === dateIso;
                    return (
                      <button
                        key={d}
                        type="button"
                        disabled={isSunday}
                        aria-pressed={active}
                        onClick={() => {
                          setDateIso(d);
                          setSelectedStart("");
                          setConflictMsg("");
                        }}
                        className={`snap-start shrink-0 w-[68px] min-h-[68px] rounded-[6px] border flex flex-col items-center justify-center tabular transition-colors ${
                          isSunday
                            ? "hatch-closed border-[var(--border)] cursor-not-allowed opacity-75"
                            : active
                              ? "bg-[var(--accent)] text-white border-[var(--accent)] cursor-pointer"
                              : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border-strong)] hover:bg-[var(--accent-soft)] cursor-pointer"
                        }`}
                      >
                        <span className="text-[12px] font-medium">{tile.dow}</span>
                        <span className="text-[18px] font-semibold leading-tight">{tile.day}</span>
                        <span className="text-[12px]">{isSunday ? "Closed" : tile.mon}</span>
                      </button>
                    );
                  })}
                </div>

                {conflictMsg && (
                  <div
                    role="alert"
                    className="p-4 rounded-[6px] bg-[var(--error-bg)] text-[var(--error-ink)] border border-[var(--error-ink)]/40 space-y-3 text-[14px]"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <p>{conflictMsg}</p>
                    </div>
                    <button
                      type="button"
                      onClick={switchToNextOpen}
                      className="btn-secondary text-[14px] min-h-[40px] px-3.5"
                    >
                      Switch to next open slot
                    </button>
                  </div>
                )}

                {/* Slot grid */}
                {slots.length === 0 ? (
                  <div className="hatch-closed p-6 rounded-[6px] border border-[var(--border)] text-[15px]">
                    Clinic is closed on {formatDateShort(dateIso)}. Choose another weekday above.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-4 text-[13px] text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-[2px] bg-[var(--avail-bg)] border border-[var(--avail-ink)]/40" aria-hidden="true" />
                        Available
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-[2px] bg-[var(--accent)]" aria-hidden="true" />
                        Selected
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-[2px] bg-[var(--booked-bg)] border border-[var(--border)]" aria-hidden="true" />
                        Booked
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {slots.map((slot) => {
                        const selected = slot.start === selectedStart && slot.available;
                        return (
                          <button
                            key={slot.start}
                            type="button"
                            disabled={!slot.available}
                            aria-pressed={selected}
                            onClick={() => {
                              setSelectedStart(slot.start);
                              setSelectedAssignedDoc(slot.doctorId);
                              setConflictMsg("");
                            }}
                            className={`min-h-[48px] px-3 rounded-[6px] border text-[14px] font-semibold tabular transition-colors flex flex-col items-center justify-center ${
                              !slot.available
                                ? "bg-[var(--booked-bg)] text-[var(--muted)] border-[var(--border)] line-through cursor-not-allowed"
                                : selected
                                  ? "bg-[var(--accent)] text-white border-[var(--accent)] cursor-pointer"
                                  : "bg-[var(--avail-bg)] text-[var(--avail-ink)] border-[var(--avail-ink)]/35 hover:border-[var(--accent)] cursor-pointer"
                            }`}
                          >
                            <span>{slot.start}</span>
                            {slot.available && doctorId === "any" && (
                              <span className={`text-[12px] font-normal ${selected ? "text-white/90" : "text-[var(--avail-ink)]/85"}`}>
                                {getDoctorById(slot.doctorId)?.shortName}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={simulateConflict}
                    className="btn-signal text-[13px] min-h-[40px] px-3"
                  >
                    Simulate “Slot just taken”
                  </button>
                  <button
                    type="button"
                    disabled={!activeSlotObj}
                    onClick={() => setStep(rescheduleId ? 5 : 4)}
                    className="btn-primary"
                  >
                    {rescheduleId ? "Review reschedule" : "Continue to verification"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Accessible Single-Field OTP Verification (MWG sms-otp-form) */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                      Verify with a one-time code
                    </h2>
                    <p className="text-[15px] text-[var(--muted)]">
                      No passwords. Paste and keyboard autofill are supported.
                    </p>
                  </div>
                  <button type="button" onClick={() => setStep(3)} className="btn-secondary text-[14px] min-h-[40px] px-3">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back
                  </button>
                </div>

                {/* Channel switch reflecting Tech Doc v0.3 Option A / B */}
                <div className="inline-flex rounded-[6px] border border-[var(--border-strong)] overflow-hidden" role="group" aria-label="Verification channel">
                  <button
                    type="button"
                    aria-pressed={authChannel === "email"}
                    onClick={() => {
                      setAuthChannel("email");
                      setOtpSent(false);
                      setOtpError("");
                    }}
                    className={`min-h-[42px] px-4 text-[14px] font-semibold cursor-pointer ${
                      authChannel === "email"
                        ? "bg-[var(--ink)] text-white"
                        : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                    }`}
                  >
                    Email OTP (Option A)
                  </button>
                  <button
                    type="button"
                    aria-pressed={authChannel === "whatsapp"}
                    onClick={() => {
                      setAuthChannel("whatsapp");
                      setOtpSent(false);
                      setOtpError("");
                    }}
                    className={`min-h-[42px] px-4 text-[14px] font-semibold cursor-pointer ${
                      authChannel === "whatsapp"
                        ? "bg-[var(--ink)] text-white"
                        : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                    }`}
                  >
                    WhatsApp OTP (Option B)
                  </button>
                </div>

                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label htmlFor="auth-contact" className="block text-[14px] font-semibold text-[var(--ink)] mb-1">
                        {authChannel === "email" ? "Email address" : "WhatsApp mobile number"}
                      </label>
                      <p id="auth-contact-hint" className="text-[14px] text-[var(--muted)] mb-2">
                        {authChannel === "email"
                          ? "We send a 6-digit code via custom SMTP (Resend in production)."
                          : "India +91 number verified via WhatsApp authentication template."}
                      </p>
                      <input
                        id="auth-contact"
                        type={authChannel === "email" ? "email" : "tel"}
                        autoComplete={authChannel === "email" ? "email" : "tel"}
                        placeholder={authChannel === "email" ? "you@example.com" : "+91 98450 00000"}
                        value={authContact}
                        onChange={(e) => setAuthContact(e.target.value)}
                        aria-describedby="auth-contact-hint"
                        className="field-input max-w-md"
                        required
                      />
                    </div>

                    {otpError && (
                      <p role="alert" className="text-[14px] text-[var(--error-ink)]">
                        {otpError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button type="submit" className="btn-primary">
                        Send verification code
                      </button>
                      {authChannel === "email" && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthContact("demo.patient@example.in");
                            setStep(5);
                          }}
                          className="btn-secondary text-[14px]"
                        >
                          Continue with Google (demo)
                        </button>
                      )}
                    </div>
                  </form>
                ) : (
                  <form ref={otpFormRef} onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="p-3.5 rounded-[6px] bg-[var(--accent-soft)] text-[var(--accent)] text-[14px] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Code sent to <strong>{authContact}</strong>. Demo code:{" "}
                        <strong className="tabular">{CLINIC.demoOtp}</strong>
                      </span>
                    </div>

                    <div className="max-w-xs">
                      <label htmlFor="otp-single" className="block text-[14px] font-semibold text-[var(--ink)] mb-1">
                        Verification code
                      </label>
                      {/* Hint placed ABOVE input per MWG sms-otp-form so mobile keyboards never cover it */}
                      <p id="otp-format-hint" className="text-[14px] text-[var(--muted)] mb-2">
                        Enter or paste the {CLINIC.otpLength}-digit code. Leading zeros are preserved.
                      </p>
                      <input
                        id="otp-single"
                        name="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        pattern={`\\d{${CLINIC.otpLength}}`}
                        maxLength={CLINIC.otpLength}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                        aria-describedby="otp-format-hint"
                        className="field-input otp-single-input"
                        required
                      />
                    </div>

                    {otpError && (
                      <p role="alert" className="text-[14px] text-[var(--error-ink)]">
                        {otpError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button type="submit" className="btn-primary">
                        Verify &amp; continue
                      </button>
                      <button
                        type="button"
                        disabled={resendTimer > 0}
                        onClick={() => {
                          setResendTimer(60);
                          void startWebOtp();
                        }}
                        className="btn-secondary text-[14px] tabular"
                      >
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* STEP 5: Confirm Details */}
            {step === 5 && (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
                      {rescheduleId ? "Confirm new slot" : "Confirm patient details"}
                    </h2>
                    <p className="text-[14px] text-[var(--muted)]">
                      We store only minimal booking contact info — no medical history is collected here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(rescheduleId ? 3 : 4)}
                    className="btn-secondary text-[14px] min-h-[40px] px-3"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back
                  </button>
                </div>

                {detailError && (
                  <p role="alert" className="p-3.5 rounded-[6px] bg-[var(--error-bg)] text-[var(--error-ink)] text-[14px]">
                    {detailError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-name" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
                      Patient full name
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      autoComplete="name"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="field-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
                      Mobile number
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98450 00000"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="field-input tabular"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
                    Short scheduling note (optional)
                  </label>
                  <input
                    id="bk-notes"
                    type="text"
                    placeholder="e.g. Wheelchair access needed, prefer evening call"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="field-input"
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  {rescheduleId ? "Update appointment" : "Confirm appointment"}
                </button>
              </form>
            )}

            {/* STEP 6: Confirmed */}
            {step === 6 && confirmedAppt && (
              <div className="space-y-5" role="status">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[var(--avail-ink)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-[24px] font-semibold text-[var(--ink)]">
                      Appointment confirmed
                    </h2>
                    <p className="text-[15px] text-[var(--muted)] tabular">
                      Booking reference <strong className="text-[var(--ink)]">{confirmedAppt.id}</strong>
                    </p>
                  </div>
                </div>

                <div className="bg-[var(--bg)] border border-[var(--border)] rounded-[6px] p-5 space-y-2 text-[15px] tabular">
                  <div className="font-semibold text-[var(--ink)] text-[17px]">
                    {confirmedAppt.treatmentName}
                  </div>
                  <div className="flex items-center gap-2 text-[var(--ink)]">
                    <Clock className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    {formatDateShort(confirmedAppt.date)} · {confirmedAppt.start}–{confirmedAppt.end} IST
                  </div>
                  <div className="flex items-center gap-2 text-[var(--muted)]">
                    <User className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    {confirmedAppt.doctorName}
                  </div>
                  <div className="flex items-start gap-2 text-[var(--muted)]">
                    <MapPin className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{CLINIC.address}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => downloadIcs(confirmedAppt)}
                    className="btn-primary text-[14px]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Add to calendar (.ics)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("mine")}
                    className="btn-secondary text-[14px]"
                  >
                    Manage / reschedule
                  </button>
                  <Link href="/" className="text-[14px] font-semibold text-[var(--accent)] underline underline-offset-4 px-2">
                    Back to home
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Persistent Summary Rail (WCAG 2.2 Redundant Entry) */}
          <aside className="lg:col-span-4 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-5 sm:p-6 lg:sticky lg:top-[84px] space-y-4">
            <h2 className="font-display text-[17px] font-semibold text-[var(--ink)] pb-3 border-b border-[var(--border)]">
              Booking summary
            </h2>
            <dl className="space-y-3 text-[14px]">
              <div>
                <dt className="text-[var(--muted)]">Treatment</dt>
                <dd className="font-semibold text-[var(--ink)]">
                  {currentTreatment.name}
                </dd>
                <dd className="text-[var(--muted)] tabular">
                  {currentTreatment.durationMin} min · {currentTreatment.visitCountLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Specialist</dt>
                <dd className="font-semibold text-[var(--ink)]">{summaryDocName}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Date &amp; time (IST)</dt>
                <dd className="font-semibold text-[var(--ink)] tabular">
                  {selectedStart
                    ? `${formatDateShort(dateIso)} · ${selectedStart} IST`
                    : `${formatDateShort(dateIso)} · Pick a slot`}
                </dd>
              </div>
            </dl>
            <div className="pt-3 border-t border-[var(--border)] text-[14px] text-[var(--muted)]">
              Questions before booking?{" "}
              <a href={CLINIC.phoneHref} className="text-[var(--accent)] font-semibold tabular hover:underline underline-offset-4">
                {CLINIC.phone}
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Native <dialog> Cancel Confirmation (MWG dialog guide: autofocus on safe Keep button) */}
      <dialog
        ref={cancelDialogRef}
        aria-labelledby="cancel-dialog-title"
        className="m-auto w-[min(92vw,440px)] rounded-[6px] p-6 bg-[var(--surface)] text-[var(--ink)]"
      >
        <h2 id="cancel-dialog-title" className="font-display text-[20px] font-semibold">
          Cancel this appointment?
        </h2>
        <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">
          Your reserved slot ({pendingCancelId}) will reopen immediately for other patients.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={() => cancelDialogRef.current?.close()}
            className="btn-secondary"
          >
            Keep appointment
          </button>
          <button type="button" onClick={confirmCancel} className="btn-danger">
            Yes, cancel slot
          </button>
        </div>
      </dialog>
    </div>
  );
}
