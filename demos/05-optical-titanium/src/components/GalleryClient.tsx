"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

export function GalleryClient() {
  const [activeCat, setActiveCat] = useState<"all" | GalleryCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const visible: GalleryItem[] =
    activeCat === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  const openLightbox = (idx: number) => {
    setSelectedIndex(idx);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setSelectedIndex(null);
  };

  const step = (delta: number) => {
    if (selectedIndex === null || visible.length === 0) return;
    setSelectedIndex((selectedIndex + delta + visible.length) % visible.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Fallback for light-dismiss outside pointerdown/pointerup where closedby is unsupported
  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dlg = dialogRef.current;
    if (!dlg) return false;
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const activeItem =
    selectedIndex !== null && visible[selectedIndex] ? visible[selectedIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="group"
        aria-label="Filter gallery photos by category"
      >
        {GALLERY_FILTERS.map((f) => {
          const count =
            f.id === "all"
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((i) => i.category === f.id).length;
          const pressed = activeCat === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => {
                setActiveCat(f.id);
                setSelectedIndex(null);
              }}
              className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[6px] text-[14px] font-semibold border transition-colors cursor-pointer ${
                pressed
                  ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                  : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`tabular text-[13px] ${
                  pressed ? "text-white/80" : "text-[var(--muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Curated Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {visible.map((item, idx) => (
          <figure key={item.id} className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              className="group relative w-full overflow-hidden rounded-[2px] bg-[var(--surface-alt)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
              aria-label={`Inspect photo: ${item.title}`}
            >
              <div className="w-full aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={960}
                  height={720}
                  loading={idx < 3 ? "eager" : "lazy"}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <figcaption className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-[18px] font-semibold text-[var(--ink)] leading-snug">
                  {item.title}
                </h2>
                {item.eventDate && (
                  <span className="shrink-0 text-[14px] text-[var(--signal)] font-medium tabular">
                    {new Date(item.eventDate + "T00:00:00Z").toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </span>
                )}
              </div>
              <p className="text-[14px] text-[var(--muted)] leading-relaxed">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native <dialog> Lightbox (MWG dialog guide) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setSelectedIndex(null)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutside(e)) {
            closeLightbox();
          }
        }}
        className="m-auto w-[min(94vw,920px)] rounded-[2px] bg-[#121B22] text-[#EEF3F6] overflow-hidden"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15">
              <div className="min-w-0">
                <h2
                  id="lightbox-title"
                  className="font-display text-[18px] font-semibold text-[var(--chamber-ink)] truncate"
                >
                  {activeItem.title}
                </h2>
                <p className="text-[14px] text-[var(--chamber-muted)] tabular">
                  {activeItem.categoryLabel}
                  {activeItem.eventDate ? ` · ${activeItem.eventDate}` : ""} ·{" "}
                  {(selectedIndex ?? 0) + 1} / {visible.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={closeLightbox}
                className="shrink-0 inline-flex items-center justify-center w-[44px] h-[44px] rounded-[6px] border border-white/25 text-[var(--chamber-ink)] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0B1217] flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="w-full max-h-[62vh] object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-t border-white/15">
              <p className="text-[15px] text-[var(--chamber-muted)] max-w-[60ch] leading-relaxed">
                {activeItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => step(-1)}
                  className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[6px] border border-white/25 text-[var(--chamber-ink)] hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => step(1)}
                  className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[6px] border border-white/25 text-[var(--chamber-ink)] hover:bg-white/10 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
