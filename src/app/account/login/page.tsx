"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Accounts will connect to the live store backend in a later step. You can still shop as a guest.");
  }

  return (
    <div className="mx-auto max-w-md px-[var(--gutter)] py-[clamp(3rem,7vw,5rem)]">
      <h1 className="mb-2 text-[clamp(2rem,4vw,2.6rem)]">Sign In</h1>
      <p className="mb-8 text-[var(--muted)]">Welcome back</p>
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        <input className="form-field" type="email" name="email" placeholder="Email" required aria-label="Email" />
        <input className="form-field" type="password" name="password" placeholder="Password" required aria-label="Password" />
        <button type="submit" className="btn-dark">
          Sign In
        </button>
      </form>
      {message ? <p className="mt-4 text-[0.9rem] text-[#5C5450]">{message}</p> : null}
    </div>
  );
}
