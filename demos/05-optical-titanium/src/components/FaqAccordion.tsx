"use client";

import { useState, useRef } from "react";
import { ChevronDown, Search } from "lucide-react";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  headingId,
  showSearch = false,
  showToggleAll = true,
  searchPlaceholder = "Filter questions (e.g. parking, Sunday, languages)...",
}: {
  items: FaqEntry[];
  headingId?: string;
  showSearch?: boolean;
  showToggleAll?: boolean;
  searchPlaceholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [allOpen, setAllOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? items.filter(
        (i) =>
          i.question.toLowerCase().includes(normalized) ||
          i.answer.toLowerCase().includes(normalized)
      )
    : items;

  const toggleAll = () => {
    const next = !allOpen;
    setAllOpen(next);
    if (groupRef.current) {
      groupRef.current.querySelectorAll("details").forEach((d) => {
        d.open = next;
      });
    }
  };

  const syncAllState = () => {
    if (!groupRef.current) return;
    const list = Array.from(groupRef.current.querySelectorAll("details"));
    if (list.length === 0) return;
    setAllOpen(list.every((d) => d.open));
  };

  return (
    <div className="space-y-4">
      {(showSearch || showToggleAll) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {showSearch ? (
            <div className="relative flex-1 max-w-md">
              <label htmlFor={`${headingId ?? "faq"}-search`} className="sr-only">
                Search questions
              </label>
              <Search
                className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${headingId ?? "faq"}-search`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="field-input pl-10 text-[15px]"
              />
            </div>
          ) : (
            <div />
          )}

          {showToggleAll && filtered.length > 1 && (
            <button
              type="button"
              aria-expanded={allOpen}
              onClick={toggleAll}
              className="btn-secondary text-[14px] min-h-[42px] px-4 self-start sm:self-auto"
            >
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="p-6 rounded-[6px] bg-[var(--surface-alt)] text-[var(--ink)] text-[15px]">
          No questions matched “{query}”. Clear the filter or call our front desk for help.
        </p>
      ) : (
        <div
          ref={groupRef}
          className="divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--surface)]"
        >
          {filtered.map((item) => (
            <details
              key={item.id}
              className="faq-item group"
              onToggle={syncAllState}
            >
              <summary className="flex items-start justify-between gap-4 py-5 px-4 sm:px-6 text-left text-[16px] sm:text-[17px] font-semibold text-[var(--ink)] hover:bg-[var(--bg)] transition-colors min-h-[56px]">
                <span>{item.question}</span>
                <ChevronDown
                  className="faq-chevron w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-4 sm:px-6 pb-5 text-[16px] text-[var(--muted)] leading-relaxed max-w-[70ch]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
