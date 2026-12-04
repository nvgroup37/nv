"use client";

import { useState, type FormEvent } from "react";
import { toast } from "@/components/ui/Toast";

/** Frontend-only in Phase 1: validates input; no email is stored or sent yet. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setEmail("");
    toast("Thanks! Newsletter sign-up opens soon.", "info");
  };

  return (
    <form onSubmit={submit} noValidate className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex h-11 overflow-hidden rounded-lg ring-1 ring-line focus-within:ring-blue/50">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 bg-white px-3.5 text-[14px] outline-none"
        />
        <button type="submit" className="bg-navy px-4 text-[13px] font-semibold text-white transition hover:bg-blue">
          Subscribe
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </form>
  );
}
