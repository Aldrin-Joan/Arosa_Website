"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, RefreshCw, SlidersHorizontal, X } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import {
  formatDateShort,
  getTodayIstIso,
  addDays,
  getWeekday,
  makeSeedAppointments,
  type Appointment,
  type AppointmentStatus,
} from "@/data/booking";

const STATUS_BADGE: Record<AppointmentStatus, { label: string; cls: string }> = {
  confirmed: { label: "Confirmed", cls: "bg-[var(--booked-bg)] text-[var(--booked-ink)]" },
  pending: { label: "Pending", cls: "bg-[var(--pending-bg)] text-[var(--pending-ink)] border border-dashed border-[var(--pending-ink)]/60" },
  completed: { label: "Completed", cls: "bg-[var(--avail-bg)] text-[var(--avail-ink)]" },
  no_show: { label: "No-show", cls: "bg-[var(--error-bg)] text-[var(--error-ink)]" },
  cancelled: { label: "Cancelled", cls: "bg-[var(--closed-bg)] text-[var(--closed-ink)] line-through" },
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function StaffPortal() {
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    makeSeedAppointments()
  );
  const [docFilter, setDocFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"day" | "week">("day");
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = getTodayIstIso();
    return getWeekday(today) === 0 ? addDays(today, 1) : today;
  });
  const [docRules, setDocRules] = useState<Record<string, Record<number, [string, string][]>>>(() =>
    Object.fromEntries(DOCTORS.map((d) => [d.id, d.rules]))
  );
  const [editingDocId, setEditingDocId] = useState<string>(DOCTORS[0].id);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CLINIC.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setAppointments(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: Appointment[]) => {
    setAppointments(next);
    try {
      window.localStorage.setItem(CLINIC.storageKey, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const dayList = useMemo(() => {
    return appointments
      .filter((a) => a.date === selectedDate && (docFilter === "all" || a.doctorId === docFilter))
      .sort((a, b) => a.start.localeCompare(b.start));
  }, [appointments, selectedDate, docFilter]);

  const kpis = useMemo(() => {
    const scope = appointments.filter(
      (a) => a.date === selectedDate && (docFilter === "all" || a.doctorId === docFilter)
    );
    return {
      total: scope.length,
      confirmed: scope.filter((a) => a.status === "confirmed").length,
      pending: scope.filter((a) => a.status === "pending").length,
      completed: scope.filter((a) => a.status === "completed").length,
    };
  }, [appointments, selectedDate, docFilter]);

  const updateStatus = (id: string, status: AppointmentStatus) => {
    persist(appointments.map((a) => (a.id === id ? { ...a, status, isNew: false } : a)));
  };

  const simulateLiveBooking = () => {
    const doc =
      docFilter === "all" ? DOCTORS[Math.floor(Math.random() * DOCTORS.length)] : DOCTORS.find((d) => d.id === docFilter) ?? DOCTORS[0];
    const startOpts = ["12:00", "12:30", "18:00", "18:30", "19:00"];
    const start = startOpts[Math.floor(Math.random() * startOpts.length)];
    const [h, m] = start.split(":").map(Number);
    const endMins = h * 60 + m + 30;
    const end = `${String(Math.floor(endMins / 60)).padStart(2, "0")}:${String(endMins % 60).padStart(2, "0")}`;

    const liveAppt: Appointment = {
      id: `RT-${Math.floor(100 + Math.random() * 899)}`,
      treatmentSlug: "comprehensive-checkup-scan",
      treatmentName: "Comprehensive Check-up & Scan",
      durationMin: 30,
      doctorId: doc.id,
      doctorName: doc.name,
      date: selectedDate,
      start,
      end,
      patientName: "Walk-in / Live Demo Patient",
      patientPhone: "+91 98450 88771",
      patientEmail: "live@demo.local",
      status: "pending",
      notes: "Simulated Supabase Realtime insert",
      createdAt: new Date().toISOString(),
      isNew: true,
    };
    persist([liveAppt, ...appointments]);
  };

  const toggleWeekdayRange = (docId: string, dayIdx: number) => {
    setDocRules((prev) => {
      const current = prev[docId]?.[dayIdx] ?? [];
      const nextRanges: [string, string][] =
        current.length > 0 ? [] : dayIdx === 6 ? [["10:00", "14:00"]] : [["10:00", "13:00"], ["17:00", "20:00"]];
      return {
        ...prev,
        [docId]: {
          ...prev[docId],
          [dayIdx]: nextRanges,
        },
      };
    });
  };

  return (
    <div className="space-y-6" data-ui="staff-portal">
      {/* Control Strip */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter calendar by doctor">
          <button
            type="button"
            aria-pressed={docFilter === "all"}
            onClick={() => setDocFilter("all")}
            className={`min-h-[40px] px-3.5 rounded-[6px] text-[14px] font-semibold border cursor-pointer ${
              docFilter === "all"
                ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--surface-alt)]"
            }`}
          >
            All 4 doctors (Admin)
          </button>
          {DOCTORS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={docFilter === d.id}
              onClick={() => setDocFilter(d.id)}
              className={`min-h-[40px] px-3 rounded-[6px] text-[14px] font-medium border cursor-pointer ${
                docFilter === d.id
                  ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)] font-semibold"
                  : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              {d.shortName}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[6px] border border-[var(--border)] overflow-hidden" role="group" aria-label="Schedule view">
            <button
              type="button"
              aria-pressed={viewMode === "day"}
              onClick={() => setViewMode("day")}
              className={`min-h-[40px] px-3.5 text-[14px] font-semibold cursor-pointer ${
                viewMode === "day" ? "bg-[var(--ink)] text-white" : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              Day
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "week"}
              onClick={() => setViewMode("week")}
              className={`min-h-[40px] px-3.5 text-[14px] font-semibold cursor-pointer ${
                viewMode === "week" ? "bg-[var(--ink)] text-white" : "text-[var(--ink)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              Week
            </button>
          </div>

          <button
            type="button"
            onClick={simulateLiveBooking}
            className="btn-signal min-h-[40px] px-3 text-[13px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Simulate live booking
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingDocId(docFilter === "all" ? DOCTORS[0].id : docFilter);
              drawerRef.current?.showModal();
            }}
            className="btn-secondary min-h-[40px] px-3.5 text-[14px]"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            Availability rules
          </button>
        </div>
      </div>

      {/* Flat 4-cell KPI strip (no icon-in-circle soup!) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
        {[
          { label: "Scheduled today", val: kpis.total, sub: formatDateShort(selectedDate) },
          { label: "Confirmed", val: kpis.confirmed, sub: "Ready in schedule" },
          { label: "Pending approval", val: kpis.pending, sub: "Needs front-desk check" },
          { label: "Completed", val: kpis.completed, sub: "Marked finished" },
        ].map((k) => (
          <div key={k.label} className="p-4 sm:p-5">
            <div className="text-[14px] text-[var(--muted)]">{k.label}</div>
            <div className="font-display text-[28px] font-semibold text-[var(--ink)] tabular leading-tight mt-1">
              {k.val}
            </div>
            <div className="text-[13px] text-[var(--muted)] tabular mt-0.5">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Day Table View */}
      {viewMode === "day" ? (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-[18px] font-semibold text-[var(--ink)] tabular">
                Day schedule · {formatDateShort(selectedDate)}
              </h2>
              <span className="text-[13px] text-[var(--signal)] font-medium tabular">
                Clinic time: Asia/Kolkata
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDate(addDays(selectedDate, -1))}
                className="btn-secondary min-h-[36px] px-3 text-[13px]"
              >
                Prev day
              </button>
              <button
                type="button"
                onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                className="btn-secondary min-h-[36px] px-3 text-[13px]"
              >
                Next day
              </button>
              <button
                type="button"
                onClick={() => {
                  const fresh = makeSeedAppointments();
                  persist(fresh);
                }}
                aria-label="Reset demo schedule"
                className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-[6px] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="bg-[var(--bg)] text-[var(--muted)] border-b border-[var(--border)]">
                  <th className="py-3 px-4 font-semibold">Time (IST)</th>
                  <th className="py-3 px-4 font-semibold">Patient</th>
                  <th className="py-3 px-4 font-semibold">Treatment</th>
                  <th className="py-3 px-4 font-semibold">Doctor</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {dayList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 px-4 text-center text-[var(--muted)]">
                      No appointments on {formatDateShort(selectedDate)} for this filter.
                    </td>
                  </tr>
                ) : (
                  dayList.map((a) => {
                    const st = STATUS_BADGE[a.status];
                    return (
                      <tr key={a.id} className={a.isNew ? "row-new-arrival" : undefined}>
                        <td className="py-3.5 px-4 tabular font-semibold text-[var(--ink)] whitespace-nowrap">
                          {a.start}–{a.end}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-[var(--ink)]">{a.patientName}</div>
                          <div className="text-[13px] text-[var(--muted)] tabular">{a.patientPhone}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-[var(--ink)]">{a.treatmentName}</div>
                          {a.notes && <div className="text-[13px] text-[var(--muted)]">{a.notes}</div>}
                        </td>
                        <td className="py-3.5 px-4 text-[var(--ink)] whitespace-nowrap">
                          {a.doctorName}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-1 rounded-[4px] text-[13px] font-semibold ${st.cls}`}>
                            {st.label}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {a.status === "pending" && (
                              <button
                                type="button"
                                onClick={() => updateStatus(a.id, "confirmed")}
                                className="min-h-[34px] px-2.5 rounded-[4px] bg-[var(--accent)] text-white text-[13px] font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                            )}
                            {(a.status === "confirmed" || a.status === "pending") && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => updateStatus(a.id, "completed")}
                                  className="min-h-[34px] px-2.5 rounded-[4px] bg-[var(--avail-bg)] text-[var(--avail-ink)] border border-[var(--avail-ink)]/30 text-[13px] font-semibold cursor-pointer"
                                >
                                  Complete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateStatus(a.id, "no_show")}
                                  className="min-h-[34px] px-2.5 rounded-[4px] bg-[var(--error-bg)] text-[var(--error-ink)] text-[13px] font-semibold cursor-pointer"
                                >
                                  No-show
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Week Matrix View */
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[6px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px] min-w-[760px]">
            <thead>
              <tr className="bg-[var(--bg)] border-b border-[var(--border)] text-[var(--muted)]">
                <th className="py-3 px-4 font-semibold">Specialist</th>
                {[1, 2, 3, 4, 5, 6].map((wd) => (
                  <th key={wd} className="py-3 px-3 font-semibold text-center">
                    {WEEKDAYS[wd]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {DOCTORS.filter((d) => docFilter === "all" || d.id === docFilter).map((d) => (
                <tr key={d.id}>
                  <td className="py-4 px-4 font-semibold text-[var(--ink)]">
                    <div>{d.name}</div>
                    <div className="text-[13px] font-normal text-[var(--muted)]">{d.role}</div>
                  </td>
                  {[1, 2, 3, 4, 5, 6].map((wd) => {
                    const ranges = docRules[d.id]?.[wd] ?? [];
                    return (
                      <td key={wd} className={`py-3 px-2.5 text-center tabular text-[13px] ${ranges.length === 0 ? "hatch-closed" : ""}`}>
                        {ranges.length === 0 ? (
                          <span>Off</span>
                        ) : (
                          <div className="space-y-1">
                            {ranges.map(([s, e]) => (
                              <div key={s} className="px-2 py-1 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                                {s}–{e}
                              </div>
                            ))}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Availability Rules Native Dialog Drawer */}
      <dialog
        ref={drawerRef}
        aria-labelledby="rules-drawer-title"
        className="m-0 ml-auto h-full max-h-none w-[min(94vw,460px)] rounded-none p-0 bg-[var(--surface)] text-[var(--ink)]"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-5 h-[64px] border-b border-[var(--border)]">
            <h2 id="rules-drawer-title" className="font-display text-[19px] font-semibold">
              Availability rules (IST)
            </h2>
            <button
              type="button"
              aria-label="Close availability drawer"
              onClick={() => drawerRef.current?.close()}
              className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[6px] border border-[var(--border)] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 space-y-5 flex-1 overflow-y-auto">
            <div>
              <label htmlFor="rule-doc-select" className="block text-[14px] font-semibold mb-1.5">
                Specialist
              </label>
              <select
                id="rule-doc-select"
                value={editingDocId}
                onChange={(e) => setEditingDocId(e.target.value)}
                className="field-input"
              >
                {DOCTORS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {[1, 2, 3, 4, 5, 6].map((wd) => {
                const ranges = docRules[editingDocId]?.[wd] ?? [];
                return (
                  <div key={wd} className="py-3.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[15px]">{WEEKDAYS[wd]}</div>
                      <div className="text-[13px] text-[var(--muted)] tabular">
                        {ranges.length === 0
                          ? "Closed / Leave"
                          : ranges.map(([s, e]) => `${s}–${e}`).join(" & ")}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-pressed={ranges.length > 0}
                      onClick={() => toggleWeekdayRange(editingDocId, wd)}
                      className={`min-h-[38px] px-3 rounded-[6px] text-[13px] font-semibold border cursor-pointer ${
                        ranges.length > 0
                          ? "bg-[var(--avail-bg)] text-[var(--avail-ink)] border-[var(--avail-ink)]/35"
                          : "bg-[var(--closed-bg)] text-[var(--closed-ink)] border-[var(--border-strong)]"
                      }`}
                    >
                      {ranges.length > 0 ? "Working" : "Set Off"}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="text-[13px] text-[var(--muted)]">
              Changes preview live in the Week matrix tab. Production writes go through Supabase RLS (`availability_rules` &amp; `availability_exceptions`).
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
