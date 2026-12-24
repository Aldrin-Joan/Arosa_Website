"use client";

import { useMemo, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  searchable = false,
  showControls = true,
  searchPlaceholder = "Search clinic & doctor questions…",
}: {
  items: FaqItem[];
  searchable?: boolean;
  showControls?: boolean;
  searchPlaceholder?: string;
}) {
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.question.toLowerCase().includes(q) ||
        it.answer.toLowerCase().includes(q)
    );
  }, [items, query]);

  const setAll = (open: boolean) => {
    const list = containerRef.current?.querySelectorAll("details");
    list?.forEach((d) => {
      d.open = open;
    });
  };

  return (
    <div className="space-y-6">
      {(searchable || showControls) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {searchable ? (
            <div className="relative flex-1 max-w-[440px]">
              <label htmlFor="faq-search-input" className="sr-only">
                Search questions
              </label>
              <Search
                className="w-4 h-4 text-[#DFC184] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faq-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full min-h-[46px] pl-11 pr-4 rounded-full bg-[#111114] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] placeholder:text-[#B8B0A2] focus:border-[#DFC184]"
              />
            </div>
          ) : (
            <div />
          )}

          {showControls && filtered.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAll(true)}
                className="min-h-[40px] px-3.5 rounded-full border border-[var(--border-strong)] text-[14px] text-[#F4EFE6] hover:border-[#DFC184] hover:text-[#DFC184] transition-colors cursor-pointer"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={() => setAll(false)}
                className="min-h-[40px] px-3.5 rounded-full border border-[var(--border-strong)] text-[14px] text-[#B8B0A2] hover:border-[#DFC184] hover:text-[#F4EFE6] transition-colors cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          )}
        </div>
      )}

      <div ref={containerRef} className="border-t border-[var(--border)]">
        {filtered.length === 0 ? (
          <p className="py-10 text-[15px] text-[#B8B0A2]">
            No matching questions found for “{query}”. Try searching for hours, parking, sterilization, or UPI.
          </p>
        ) : (
          filtered.map((item, idx) => (
            <details
              key={item.id ?? `${idx}-${item.question}`}
              className="arosa-faq group"
            >
              <summary className="py-5 flex items-center justify-between gap-4 text-[17px] sm:text-[18px] font-medium text-[#F4EFE6] hover:text-[#DFC184] transition-colors">
                <span>{item.question}</span>
                <Plus
                  className="faq-plus w-5 h-5 text-[#B8B0A2] shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 pr-8 text-[15px] sm:text-[16px] text-[#B8B0A2] leading-relaxed max-w-[70ch]">
                {item.answer}
              </div>
            </details>
          ))
        )}
      </div>
    </div>
  );
}
