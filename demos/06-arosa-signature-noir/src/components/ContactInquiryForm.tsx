"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General question");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your full name so reception can reply.";
    if (phone.trim().length < 8) next.phone = "Enter a valid phone number or WhatsApp contact.";
    if (message.trim().length < 10) next.message = "Add a brief note (at least 10 characters) about your question.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#10261D] border border-[#A9E2C4]/40 rounded-[2px] p-6 space-y-3 text-[#A9E2C4]">
        <div className="flex items-center gap-2.5 font-semibold text-[16px]">
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          Demo inquiry recorded
        </div>
        <p className="text-[15px] text-[#F4EFE6]">
          Thank you, {name}. In the live clinic site, reception receives this general question and responds during IST opening hours. To reserve an appointment time directly, use the Book page.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setMessage("");
          }}
          className="btn-noir-outline mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 bg-[#111114] border border-[var(--gold-line)] rounded-[2px] p-6 sm:p-8">
      <div className="space-y-1">
        <h3 className="font-display text-[28px] font-medium text-[#F4EFE6]">
          General clinic question
        </h3>
        <p className="text-[14px] text-[#B8B0A2]">
          For appointment bookings, pick a live IST slot on the Book page. Do not send medical history here.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="inq-name" className="block text-[14px] font-medium text-[#F4EFE6]">
            Your name
          </label>
          <input
            id="inq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inq-name-err" : undefined}
            className="w-full min-h-[46px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184]"
          />
          {errors.name && (
            <p id="inq-name-err" className="text-[14px] text-[#F8B8B2]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-phone" className="block text-[14px] font-medium text-[#F4EFE6]">
            Phone or WhatsApp number
          </label>
          <input
            id="inq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "inq-phone-err" : undefined}
            className="w-full min-h-[46px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184] tabular"
          />
          {errors.phone && (
            <p id="inq-phone-err" className="text-[14px] text-[#F8B8B2]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="inq-topic" className="block text-[14px] font-medium text-[#F4EFE6]">
          Topic
        </label>
        <select
          id="inq-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full min-h-[46px] px-4 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184]"
        >
          <option>General question</option>
          <option>Directions & parking</option>
          <option>Records or X-ray sharing</option>
          <option>Urgent toothache call-back</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="inq-message" className="block text-[14px] font-medium text-[#F4EFE6]">
          Message
        </label>
        <textarea
          id="inq-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inq-msg-err" : undefined}
          className="w-full px-4 py-3 rounded-[2px] bg-[#09090B] border border-[var(--border-strong)] text-[15px] text-[#F4EFE6] focus:border-[#DFC184]"
        />
        {errors.message && (
          <p id="inq-msg-err" className="text-[14px] text-[#F8B8B2]">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn-champagne min-h-[48px] px-7">
        Send inquiry
      </button>
    </form>
  );
}
