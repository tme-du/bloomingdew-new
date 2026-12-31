"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export function CustomEnquiryForm() {
  const [tab, setTab] = useState<"custom" | "made-to-order">("custom");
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
        kind: tab,
        email: String(data.get("email") ?? ""),
        message: String(data.get("vision") ?? ""),
        honeypot: String(data.get("company_website") ?? ""),
        startedAt,
      }),
    });
    const result = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(result.error ?? "Please try again.");
      return;
    }
    trackEvent("generate_lead", { form: "custom", tab });
    setSent(true);
  }

  if (sent) {
    return (
      <p className="text-center text-[0.95rem] text-[#5C5450]">
        Thank you. We&apos;ll be in touch to talk through your piece.
      </p>
    );
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit}>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mb-2 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="min-h-[72px] border px-4 text-left"
          style={{
            borderColor: tab === "custom" ? "#2C2C2C" : "#E8DDD3",
            background: tab === "custom" ? "#2C2C2C" : "transparent",
            color: tab === "custom" ? "#FAF7F4" : "#2C2C2C",
          }}
          onClick={() => setTab("custom")}
        >
          <span className="block text-[0.95rem]">Custom</span>
          <span className="text-[0.8rem] opacity-80">Designed from scratch</span>
        </button>
        <button
          type="button"
          className="min-h-[72px] border px-4 text-left"
          style={{
            borderColor: tab === "made-to-order" ? "#2C2C2C" : "#E8DDD3",
            background: tab === "made-to-order" ? "#2C2C2C" : "transparent",
            color: tab === "made-to-order" ? "#FAF7F4" : "#2C2C2C",
          }}
          onClick={() => setTab("made-to-order")}
        >
          <span className="block text-[0.95rem]">Made to Order</span>
          <span className="text-[0.8rem] opacity-80">Our pieces, your size</span>
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="form-field" name="firstName" placeholder="Jane" required aria-label="First Name" />
        <input className="form-field" name="lastName" placeholder="Doe" required aria-label="Last Name" />
      </div>
      <input className="form-field" type="email" name="email" placeholder="jane@example.com" required aria-label="Email" />
      <input className="form-field" name="occasion" placeholder="Occasion" aria-label="Occasion" />
      <textarea
        className="form-field min-h-32 py-3"
        name="vision"
        required
        minLength={12}
        placeholder="Describe the piece you have in mind — silhouette, colours, fabrics, anything that inspires you..."
        aria-label="Tell us about your vision"
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <input className="form-field" name="bust" placeholder="e.g. 88" aria-label="Bust" />
        <input className="form-field" name="waist" placeholder="e.g. 70" aria-label="Waist" />
        <input className="form-field" name="hips" placeholder="e.g. 96" aria-label="Hips" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <input className="form-field" name="height" placeholder="e.g. 165" aria-label="Height" />
        <input className="form-field" name="shoulder" placeholder="e.g. 38" aria-label="Shoulder Width" />
        <input className="form-field" name="inseam" placeholder="e.g. 74" aria-label="Inseam" />
      </div>
      <input className="form-field" name="budget" placeholder="A rough range, in your currency" aria-label="Budget" />
      {error ? <p className="text-[0.85rem] text-[#C0392B]">{error}</p> : null}
      <button type="submit" className="btn-dark self-start">
        Send Enquiry
      </button>
    </form>
  );
}
