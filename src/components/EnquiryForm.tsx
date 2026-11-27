"use client";

import { useState } from "react";
import { events, site } from "@/data/site";

// Sends the enquiry to the restaurant's WhatsApp — no backend needed.
export default function EnquiryForm({ defaultEvent = "" }: { defaultEvent?: string }) {
  const [form, setForm] = useState({ name: "", phone: "", event: defaultEvent, date: "", guests: "", note: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hello ${site.name}! I'd like to enquire.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.event && `Occasion: ${form.event}`,
      form.date && `Date: ${form.date}`,
      form.guests && `Guests: ${form.guests}`,
      form.note && `Note: ${form.note}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const field = "w-full rounded-lg border border-ink/15 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25";

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <input required placeholder="Your name" className={field} value={form.name} onChange={set("name")} />
      <input required type="tel" placeholder="Phone number" className={field} value={form.phone} onChange={set("phone")} />
      <select className={field} value={form.event} onChange={set("event")}>
        <option value="">Occasion (optional)</option>
        <option>Table booking</option>
        {events.map((ev) => (
          <option key={ev.title}>{ev.title}</option>
        ))}
      </select>
      <input type="date" className={field} value={form.date} onChange={set("date")} aria-label="Date" />
      <input type="number" min={1} placeholder="Approx. guests" className={field} value={form.guests} onChange={set("guests")} />
      <input placeholder="Anything else?" className={field} value={form.note} onChange={set("note")} />
      <button type="submit" className="rounded-full bg-ink px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-gold hover:text-ink sm:col-span-2">
        Send enquiry on WhatsApp
      </button>
    </form>
  );
}
