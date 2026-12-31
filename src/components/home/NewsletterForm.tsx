"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      className="newsletter-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!email) return;
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder={done ? "Thank you — you're on the list." : "Your email address"}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="min-h-[52px] min-w-0 flex-1 border border-[#9A8F8750] bg-[#ffffff08] px-5 text-[#FAF7F4] outline-none"
      />
      <button
        type="submit"
        className="min-h-[52px] whitespace-nowrap bg-[var(--accent)] px-6 text-[0.72rem] font-medium uppercase tracking-[0.15em] text-[#1A1208]"
      >
        {done ? "Signed Up" : "Sign Up"}
      </button>
    </form>
  );
}
