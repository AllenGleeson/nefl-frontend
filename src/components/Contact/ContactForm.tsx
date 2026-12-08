"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Send } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import DemoTip, { demoMessages, demoTipHost } from "@/components/ui/DemoTip";

export const CONTACT_EMAIL = "info@summitfl.example";

const topics = [
  "General enquiry",
  "Club affiliation / joining the league",
  "Fixtures and results",
  "Pitch bookings at Summit Park",
  "Referees",
  "Sponsorship and partnerships",
  "Website feedback",
];

/** Picking this shows a box for the visitor to type their own subject */
const OTHER = "Other";

const fieldCls =
  "w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-container-lowest)] px-4 py-3 text-[var(--md-on-surface)] placeholder:text-[var(--md-on-surface-variant)]/70 hover:border-[var(--md-outline)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]";

// The site is display-only, so the form looks real but sending is disabled
// (it used to open the visitor's email app with the message filled in).
export default function ContactForm() {
  const [name, setName] = useState("");
  const [club, setClub] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [customTopic, setCustomTopic] = useState("");
  const [message, setMessage] = useState("");
  const isOther = topic === OTHER;

  const onSubmit = (e: FormEvent) => {
    // Display-only demo: sending is disabled, so submitting does nothing.
    e.preventDefault();
  };

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-[var(--md-on-surface)]">Your name</span>
        <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={fieldCls} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-[var(--md-on-surface)]">
          Club <span className="font-normal text-[var(--md-on-surface-variant)]">(optional)</span>
        </span>
        <input value={club} onChange={(e) => setClub(e.target.value)} className={fieldCls} />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold text-[var(--md-on-surface)]">What&apos;s it about?</span>
        <span className="relative block">
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className={`${fieldCls} appearance-none pr-10`}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
            <option>{OTHER}</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--md-on-surface-variant)]" aria-hidden />
        </span>
      </label>
      {isOther && (
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-[var(--md-on-surface)]">Subject</span>
          <input
            required
            // Blank or spaces-only doesn't count as a subject
            pattern=".*\S.*"
            title="Please enter a subject"
            autoFocus
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Tell us what it's about"
            className={fieldCls}
          />
        </label>
      )}
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold text-[var(--md-on-surface)]">Message</span>
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={`${fieldCls} resize-y`} />
      </label>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Disabled on the demo site; the tooltip explains why on hover or focus */}
        <span className={`inline-flex self-start sm:self-auto ${demoTipHost}`}>
          <button
            type="button"
            aria-disabled="true"
            aria-describedby="send-disabled-tip"
            className={buttonStyles({ size: "lg", className: "aria-disabled:hover:bg-[var(--md-primary)]" })}
          >
            <Send className="w-4 h-4" aria-hidden />
            Send message
          </button>
          <DemoTip id="send-disabled-tip">{demoMessages.send}</DemoTip>
        </span>
        <p className="text-xs text-[var(--md-on-surface-variant)]">
          This opens your email app with the message ready to send to {CONTACT_EMAIL}.
        </p>
      </div>
    </form>
  );
}
