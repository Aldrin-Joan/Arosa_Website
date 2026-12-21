"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface FieldErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactInquiryForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (contact.trim().length < 6) next.contact = "Enter a valid phone number or email address.";
    if (message.trim().length < 8) next.message = "Write a short question (at least 8 characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setTimeout(() => summaryRef.current?.focus(), 10);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="p-6 rounded-[6px] bg-[var(--avail-bg)] text-[var(--avail-ink)] border border-[var(--avail-ink)]/30 space-y-3"
      >
        <div className="flex items-center gap-2 font-display font-semibold text-[18px]">
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          Demo message recorded
        </div>
        <p className="text-[15px] leading-relaxed">
          Thank you, <strong>{name}</strong>. In production, reception replies during clinic hours at <strong>{contact}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setContact("");
            setMessage("");
          }}
          className="btn-secondary text-[14px]"
        >
          Send another message
        </button>
      </div>
    );
  }

  const errorList = Object.entries(errors);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-6 sm:p-8">
      <div className="space-y-1">
        <h2 className="font-display text-[22px] font-semibold text-[var(--ink)]">
          Send a general question
        </h2>
        <p className="text-[14px] text-[var(--muted)]">
          This form is for general questions only. To reserve a doctor and time slot,{" "}
          <Link href="/book/" className="text-[var(--accent)] font-semibold underline underline-offset-4">
            use online booking
          </Link>
          .
        </p>
      </div>

      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="p-4 rounded-[6px] bg-[var(--error-bg)] text-[var(--error-ink)] border border-[var(--error-ink)]/40 text-[14px] space-y-1.5"
        >
          <p className="font-semibold">Please check the fields below:</p>
          <ul className="list-disc pl-5 space-y-1">
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#inq-${k}`} className="underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="inq-name" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
          Full name
        </label>
        <input
          id="inq-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "inq-name-err" : undefined}
          className="field-input"
        />
        {errors.name && (
          <p id="inq-name-err" className="mt-1.5 text-[14px] text-[var(--error-ink)]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="inq-contact" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
          Phone or email
        </label>
        <input
          id="inq-contact"
          type="text"
          autoComplete="tel"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "inq-contact-err" : undefined}
          className="field-input"
        />
        {errors.contact && (
          <p id="inq-contact-err" className="mt-1.5 text-[14px] text-[var(--error-ink)]">
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="inq-message" className="block text-[14px] font-semibold text-[var(--ink)] mb-1.5">
          Question
        </label>
        <textarea
          id="inq-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inq-message-err" : undefined}
          className="field-input resize-y"
        />
        {errors.message && (
          <p id="inq-message-err" className="mt-1.5 text-[14px] text-[var(--error-ink)]">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send message (demo)
      </button>
    </form>
  );
}
