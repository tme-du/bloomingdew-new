"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
        honeypot: String(data.get("company_website") ?? ""),
        startedAt,
      }),
    });
    const result = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(result.error ?? "Please try again.");
      return;
    }
    trackEvent("generate_lead", { form: "contact" });
    setSent(true);
  }

  if (sent) {
    return <p className="text-[0.95rem] text-[#5C5450]">Thank you. We&apos;ll reply as soon as we can.</p>;
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit}>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="form-field" name="firstName" placeholder="First Name" required aria-label="First Name" />
        <input className="form-field" name="lastName" placeholder="Last Name" required aria-label="Last Name" />
      </div>
      <input className="form-field" type="email" name="email" placeholder="Email" required aria-label="Email" />
      <input className="form-field" name="subject" placeholder="Subject" aria-label="Subject" />
      <textarea className="form-field min-h-32 py-3" name="message" placeholder="Message" required minLength={12} aria-label="Message" />
      {error ? <p className="text-[0.85rem] text-[#C0392B]">{error}</p> : null}
      <button type="submit" className="btn-dark self-start">
        Send Message
      </button>
    </form>
  );
}
