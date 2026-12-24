"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Plus,
  SlidersHorizontal,
  X,
  XCircle,
} from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import {
  addDays,
  formatDateShort,
  getTodayIstIso,
  getWeekday,
  makeSeedAppointments,
  type Appointment,
  type AppointmentStatus,
} from "@/data/booking";

const STATUS_META: Record<
  AppointmentStatus,
  { label: string; cls: string; mark: string }
> = {
  confirmed: {
    label: "Confirmed",
    cls: "bg-[var(--pearl-booked-bg)] text-[var(--pearl-booked-ink)] border border-[#CBD5E1]",
    mark: "●",
  },
  pending: {
    label: "Pending",
    cls: "bg-[var(--pearl-pending-bg)] text-[var(--pearl-pending-ink)] border border-dashed border-[#854000]",
    mark: "◌",
  },
  completed: {
    label: "Completed",
    cls: "bg-[var(--pearl-avail-bg)] text-[var(--pearl-avail-ink)] border border-[#A7D3BD]",
    mark: "✓",
  },
  no_show: {
    label: "No-show",
    cls: "bg-[var(--pearl-error-bg)] text-[var(--pearl-error-ink)] border border-[#E5B8BC]",
    mark: "!",
  },
  cancelled: {
    label: "Cancelled",
    cls: "bg-[var(--pearl-closed-bg)] text-[var(--pearl-closed-ink)] border border-[var(--pearl-border)] line-through",
    mark: "×",
  },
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
  const [docRules, setDocRules] = useState<
    Record<string, Record<number, [string, string][]>>
  >(() => Object.fromEntries(DOCTORS.map((d) => [d.id, d.rules])));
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

  // Safari fallback for drawer closedby="any"
  useEffect(() => {
    const dlg = drawerRef.current;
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

  const persist = (next: Appointment[]) => {
    setAppointments(next);
    try {
      window.localStorage.setItem(CLINIC.storageKey, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const dayList = useMemo(
    () =>
      appointments
        .filter(
          (a) =>
            a.date === selectedDate &&
            (docFilter === "all" || a.doctorId === docFilter)
        )
        .sort((a, b) => a.start.localeCompare(b.start)),
    [appointments, selectedDate, docFilter]
  );

  const weekDates = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(selectedDate, i)),
    [selectedDate]
  );

  const kpis = useMemo(() => {
    const scope = appointments.filter(
      (a) =>
        a.date === selectedDate &&
        (docFilter === "all" || a.doctorId === docFilter)
    );
    return {
      total: scope.length,
      confirmed: scope.filter((a) => a.status === "confirmed").length,
      pending: scope.filter((a) => a.status === "pending").length,
      completed: scope.filter((a) => a.status === "completed").length,
    };
  }, [appointments, selectedDate, docFilter]);

  const updateStatus = (id: string, status: AppointmentStatus) => {
    persist(
      appointments.map((a) =>
        a.id === id ? { ...a, status, isNew: false } : a
      )
    );
  };

  const rescheduleHalfHourLater = (id: string) => {
    persist(
      appointments.map((a) => {
        if (a.id !== id) return a;
        const [sh, sm] = a.start.split(":").map(Number);
        const startMin = sh * 60 + sm + 30;
        const endMin = startMin + a.durationMin;
        const fmt = (m: number) =>
          `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
        return { ...a, start: fmt(startMin), end: fmt(endMin), isNew: false };
      })
    );
  };

  const simulateLiveBooking = () => {
    const doc =
      docFilter === "all"
        ? DOCTORS[Math.floor(Math.random() * DOCTORS.length)]
        : DOCTORS.find((d) => d.id === docFilter) ?? DOCTORS[0];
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
        current.length > 0
          ? []
          : dayIdx === 6
            ? [["10:00", "14:00"]]
            : [
                ["10:00", "13:00"],
                ["17:00", "20:00"],
              ];
      return {
        ...prev,
        [docId]: { ...prev[docId], [dayIdx]: nextRanges },
      };
    });
  };

  const visibleDocs =
    docFilter === "all" ? DOCTORS : DOCTORS.filter((d) => d.id === docFilter);

  return (
    <div className="pearl-shell py-10 lg:py-12 min-h-[75vh]">
      <div className="arosa-container space-y-6">
        {/* Title & Primary Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--pearl-border)] pb-5">
          <div className="space-y-1">
            <h1 className="font-display text-[38px] font-medium leading-none text-[var(--pearl-ink)]">
              Staff schedule preview
            </h1>
            <p className="text-[15px] text-[var(--pearl-muted)]">
              Interactive demo of the 4-doctor admin timetable, status controls, and editable IST rules.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={simulateLiveBooking}
              className="btn-pearl-primary"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Simulate live booking
            </button>
            <button
              type="button"
              onClick={() => drawerRef.current?.showModal()}
              className="btn-pearl-secondary"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Availability rules
            </button>
          </div>
        </div>

        {/* Filter Bar + KPI Strip */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
          <div className="xl:col-span-7 flex flex-wrap items-center gap-2.5">
            <label htmlFor="staff-doc-filter" className="sr-only">
              Filter by doctor
            </label>
            <select
              id="staff-doc-filter"
              value={docFilter}
              onChange={(e) => setDocFilter(e.target.value)}
              className="min-h-[42px] px-3.5 rounded-[6px] border border-[var(--pearl-border)] bg-white text-[14px] font-medium text-[var(--pearl-ink)]"
            >
              <option value="all">All 4 doctors (Admin view)</option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <label htmlFor="staff-date" className="sr-only">
              Schedule date
            </label>
            <input
              id="staff-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="min-h-[42px] px-3.5 rounded-[6px] border border-[var(--pearl-border)] bg-white text-[14px] font-medium text-[var(--pearl-ink)] tabular"
            />

            <div
              role="group"
              aria-label="Calendar layout mode"
              className="inline-flex rounded-[6px] border border-[var(--pearl-border)] bg-white overflow-hidden"
            >
              {(["day", "week"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={viewMode === m}
                  onClick={() => setViewMode(m)}
                  className={`min-h-[40px] px-4 text-[14px] font-medium capitalize cursor-pointer ${
                    viewMode === m
                      ? "bg-[var(--pearl-ink)] text-white"
                      : "text-[var(--pearl-muted)] hover:bg-[var(--pearl-surface-alt)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <dl className="xl:col-span-5 grid grid-cols-4 divide-x divide-[var(--pearl-border)] border border-[var(--pearl-border)] rounded-[6px] bg-white tabular">
            {[
              { label: "Total", value: kpis.total },
              { label: "Confirmed", value: kpis.confirmed },
              { label: "Pending", value: kpis.pending },
              { label: "Done", value: kpis.completed },
            ].map((k) => (
              <div key={k.label} className="px-3 py-2.5 text-center">
                <dt className="text-[14px] text-[var(--pearl-muted)]">{k.label}</dt>
                <dd className="text-[20px] font-semibold text-[var(--pearl-ink)]">{k.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Day 4-Column Timetable */}
        {viewMode === "day" ? (
          <div
            className={`grid grid-cols-1 gap-4 ${
              visibleDocs.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "max-w-[780px]"
            }`}
          >
            {visibleDocs.map((doc) => {
              const weekday = getWeekday(selectedDate);
              const ranges = docRules[doc.id]?.[weekday] ?? [];
              const docAppts = dayList.filter((a) => a.doctorId === doc.id);

              return (
                <section
                  key={doc.id}
                  className="bg-white border border-[var(--pearl-border)] rounded-[6px] flex flex-col overflow-hidden"
                >
                  <header className="px-4 py-3 border-b border-[var(--pearl-border)] bg-[#FAF9F6] flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-[15px] font-semibold text-[var(--pearl-ink)]">
                        {doc.name}
                      </h2>
                      <p className="text-[14px] text-[var(--pearl-muted)] tabular">
                        {ranges.length === 0
                          ? "Closed / leave"
                          : ranges.map(([s, e]) => `${s}–${e}`).join(" · ")}
                      </p>
                    </div>
                    <span className="text-[14px] font-semibold text-[var(--pearl-bronze)] tabular">
                      {docAppts.length}
                    </span>
                  </header>

                  <div className="p-3.5 space-y-3 flex-1">
                    {ranges.length === 0 ? (
                      <div className="hatch-closed-light rounded-[4px] border border-[var(--pearl-border)] p-4 text-[14px] text-[var(--pearl-muted)]">
                        No clinic hours scheduled on {formatDateShort(selectedDate)}.
                      </div>
                    ) : docAppts.length === 0 ? (
                      <p className="py-6 text-center text-[14px] text-[var(--pearl-muted)]">
                        No appointments booked yet.
                      </p>
                    ) : (
                      docAppts.map((a) => {
                        const meta = STATUS_META[a.status];
                        return (
                          <article
                            key={a.id}
                            className={`rounded-[4px] border border-[var(--pearl-border)] bg-[#FCFBF9] p-3.5 space-y-2.5 ${
                              a.isNew ? "live-new-row" : ""
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="text-[14px] font-semibold text-[var(--pearl-ink)] tabular inline-flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-[var(--pearl-bronze)]" aria-hidden="true" />
                                {a.start}–{a.end}
                              </div>
                              <span className={`px-2 py-0.5 rounded-[4px] text-[14px] font-medium whitespace-nowrap ${meta.cls}`}>
                                {meta.mark} {meta.label}
                              </span>
                            </div>

                            <div>
                              <p className="text-[15px] font-semibold text-[var(--pearl-ink)]">
                                {a.patientName}
                              </p>
                              <p className="text-[14px] text-[var(--pearl-muted)]">
                                {a.treatmentName}
                              </p>
                              {a.notes && (
                                <p className="text-[14px] text-[var(--pearl-muted)] mt-1">
                                  Note: {a.notes}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[var(--pearl-border)]">
                              {a.status === "pending" && (
                                <button
                                  type="button"
                                  onClick={() => updateStatus(a.id, "confirmed")}
                                  className="min-h-[34px] px-2.5 rounded-[4px] bg-[var(--pearl-avail-bg)] text-[var(--pearl-avail-ink)] text-[14px] font-medium cursor-pointer"
                                >
                                  Confirm
                                </button>
                              )}
                              {(a.status === "confirmed" || a.status === "pending") && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => updateStatus(a.id, "completed")}
                                    className="min-h-[34px] px-2.5 rounded-[4px] border border-[var(--pearl-border)] bg-white text-[var(--pearl-ink)] text-[14px] inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    Done
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => rescheduleHalfHourLater(a.id)}
                                    className="min-h-[34px] px-2.5 rounded-[4px] border border-[var(--pearl-border)] bg-white text-[var(--pearl-ink)] text-[14px] cursor-pointer"
                                  >
                                    +30m
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateStatus(a.id, "no_show")}
                                    className="min-h-[34px] px-2.5 rounded-[4px] border border-[#E5B8BC] bg-[var(--pearl-error-bg)] text-[var(--pearl-error-ink)] text-[14px] cursor-pointer"
                                  >
                                    No-show
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateStatus(a.id, "cancelled")}
                                    className="min-h-[34px] px-2.5 rounded-[4px] border border-[var(--pearl-border)] text-[var(--pearl-muted)] text-[14px] inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                    Cancel
                                  </button>
                                </>
                              )}
                            </div>
                          </article>
                        );
                      })
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* Week Grid Table */
          <div className="bg-white border border-[var(--pearl-border)] rounded-[6px] overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse tabular">
              <thead>
                <tr className="border-b border-[var(--pearl-border)] bg-[#FAF9F6] text-[14px] text-[var(--pearl-muted)]">
                  <th className="py-3 px-4 font-semibold text-[var(--pearl-ink)]">Doctor</th>
                  {weekDates.map((d) => (
                    <th key={d} className="py-3 px-3 font-medium">
                      {formatDateShort(d)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--pearl-border)]">
                {visibleDocs.map((doc) => (
                  <tr key={doc.id}>
                    <td className="py-3.5 px-4 font-semibold text-[14px] text-[var(--pearl-ink)] whitespace-nowrap">
                      {doc.name}
                    </td>
                    {weekDates.map((dt) => {
                      const weekday = getWeekday(dt);
                      const isClosed = (docRules[doc.id]?.[weekday] ?? []).length === 0;
                      const list = appointments.filter(
                        (a) => a.doctorId === doc.id && a.date === dt
                      );
                      return (
                        <td
                          key={dt}
                          className={`py-3 px-3 align-top text-[14px] ${
                            isClosed ? "hatch-closed-light text-[var(--pearl-muted)]" : ""
                          }`}
                        >
                          {isClosed ? (
                            <span>Closed</span>
                          ) : list.length === 0 ? (
                            <span className="text-[var(--pearl-muted)]">0</span>
                          ) : (
                            <div className="space-y-1">
                              {list.map((a) => (
                                <div
                                  key={a.id}
                                  className="px-2 py-1 rounded-[4px] bg-[var(--pearl-booked-bg)] text-[var(--pearl-booked-ink)] text-[14px] whitespace-nowrap"
                                >
                                  {a.start} · {a.patientName.split(" ")[0]}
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
      </div>

      {/* Availability Rules Drawer */}
      <dialog
        ref={drawerRef}
        data-drawer="right"
        aria-labelledby="rules-drawer-title"
        className="arosa-dialog m-0 ml-auto h-full max-h-none w-[min(92vw,420px)] rounded-none bg-white border-l border-[var(--pearl-border)] p-0 text-[var(--pearl-ink)]"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--pearl-border)]">
            <h2 id="rules-drawer-title" className="font-display text-[26px] font-medium text-[var(--pearl-ink)]">
              Availability rules
            </h2>
            <button
              type="button"
              aria-label="Close availability drawer"
              onClick={() => drawerRef.current?.close()}
              className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[6px] border border-[var(--pearl-border)] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 space-y-5 flex-1 overflow-y-auto">
            <div className="space-y-1.5">
              <label htmlFor="edit-doc-select" className="block text-[14px] font-medium text-[var(--pearl-ink)]">
                Select doctor
              </label>
              <select
                id="edit-doc-select"
                value={editingDocId}
                onChange={(e) => setEditingDocId(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-[6px] border border-[var(--pearl-border)] text-[14px]"
              >
                {DOCTORS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5">
              {WEEKDAYS.map((day, idx) => {
                const ranges = docRules[editingDocId]?.[idx] ?? [];
                const active = ranges.length > 0;
                return (
                  <div
                    key={day}
                    className="flex items-center justify-between gap-3 p-3 rounded-[6px] border border-[var(--pearl-border)] bg-[#FAF9F6]"
                  >
                    <div>
                      <div className="text-[14px] font-semibold text-[var(--pearl-ink)]">{day}</div>
                      <div className="text-[14px] text-[var(--pearl-muted)] tabular">
                        {active ? ranges.map(([s, e]) => `${s}–${e}`).join(", ") : "Off / closed"}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWeekdayRange(editingDocId, idx)}
                      className={`min-h-[38px] px-3 rounded-[6px] text-[14px] font-medium border cursor-pointer ${
                        active
                          ? "bg-[var(--pearl-avail-bg)] text-[var(--pearl-avail-ink)] border-[#A7D3BD]"
                          : "bg-white text-[var(--pearl-muted)] border-[var(--pearl-border)]"
                      }`}
                    >
                      {active ? "Open" : "Closed"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-5 border-t border-[var(--pearl-border)]">
            <button
              type="button"
              onClick={() => drawerRef.current?.close()}
              className="btn-pearl-primary w-full min-h-[44px]"
            >
              Done
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
