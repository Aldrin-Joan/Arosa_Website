"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";

export function GalleryClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("cat") as ("all" | GalleryCategory) | null;
  const validInitial = GALLERY_FILTERS.some((f) => f.id === initialParam)
    ? (initialParam as "all" | GalleryCategory)
    : "all";

  const [filter, setFilter] = useState<"all" | GalleryCategory>(validInitial);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((it) => it.category === filter);

  const openLightbox = (idx: number) => {
    setSelectedIdx(idx);
    dialogRef.current?.showModal();
  };

  const step = (delta: number) => {
    setSelectedIdx((prev) => {
      if (prev === null || items.length === 0) return null;
      return (prev + delta + items.length) % items.length;
    });
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (!dlg.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Safari fallback for closedby="any"
  useEffect(() => {
    const dlg = dialogRef.current;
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

  const activeItem = selectedIdx !== null ? items[selectedIdx] : null;

  return (
    <div className="space-y-12">
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter gallery photos"
        className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
      >
        {GALLERY_FILTERS.map((f) => {
          const active = filter === f.id;
          const count =
            f.id === "all"
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((it) => it.category === f.id).length;
          return (
            <button
              key={f.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setFilter(f.id);
                setSelectedIdx(null);
              }}
              className={`relative inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                active
                  ? "text-[#09090B]"
                  : "text-[#B8B0A2] hover:text-[#F4EFE6] border border-[var(--border)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="arosa-gal-filter"
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#DFC184]"
                />
              )}
              <span className="relative z-10">{f.label}</span>
              <span
                className={`relative z-10 tabular ${
                  active ? "text-[#09090B]/80" : "text-[#B8B0A2]"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Uneven Editorial Gallery Grid (captions strictly BELOW images) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 items-start">
        {items.map((item, idx) => {
          // Architectural alternating spans creating gallery-wall rhythm
          const spanClass =
            idx % 3 === 0
              ? "md:col-span-7"
              : idx % 3 === 1
                ? "md:col-span-5 md:mt-10"
                : "md:col-span-6";
          const aspectClass =
            item.aspect === "4/5"
              ? "aspect-[4/5] max-h-[520px]"
              : item.aspect === "16/10"
                ? "aspect-[16/10]"
                : "aspect-[4/3]";

          return (
            <figure key={item.id} className={`${spanClass} flex flex-col gap-3`}>
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Open photo: ${item.title}`}
                className={`group relative block w-full ${aspectClass} overflow-hidden rounded-[2px] bg-[#111114] border border-[var(--gold-line)] text-left cursor-pointer`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#09090B]/85 border border-[var(--gold-line-strong)] text-[#DFC184] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="space-y-1.5 px-0.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-[24px] font-medium text-[#F4EFE6] leading-snug">
                    {item.title}
                  </h2>
                  <span className="text-[14px] text-[#DFC184] whitespace-nowrap">
                    {item.eventDate ? item.eventDate : item.categoryLabel}
                  </span>
                </div>
                <p className="text-[15px] text-[#B8B0A2] leading-relaxed max-w-[60ch]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Native <dialog closedby="any"> Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={activeItem ? activeItem.title : "Photo viewer"}
        className="arosa-dialog m-auto w-[min(94vw,1040px)] max-h-[92vh] rounded-[2px] bg-[#0E0E11] border border-[var(--gold-line-strong)] p-0 text-[#F4EFE6]"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border)]">
              <div className="text-[14px] text-[#B8B0A2] tabular">
                <span className="text-[#DFC184] font-medium">{activeItem.categoryLabel}</span>
                {" · "}
                {(selectedIdx ?? 0) + 1} / {items.length}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => step(-1)}
                  className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full border border-[var(--border-strong)] text-[#F4EFE6] hover:border-[#DFC184] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => step(1)}
                  className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full border border-[var(--border-strong)] text-[#F4EFE6] hover:border-[#DFC184] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Close photo viewer"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full border border-[var(--border-strong)] text-[#F4EFE6] hover:border-[#DFC184] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-[#060608] flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="px-6 py-5 space-y-1">
              <h3 className="font-display text-[26px] font-medium text-[#F4EFE6]">
                {activeItem.title}
              </h3>
              <p className="text-[15px] text-[#B8B0A2] max-w-[70ch]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
