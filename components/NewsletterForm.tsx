"use client";

import { useActionState, useId } from "react";
import { subscribe } from "@/app/newsletter/actions";

export default function NewsletterForm() {
  const id = useId();
  const [state, action, pending] = useActionState(subscribe, null);
  return (
    <form action={action} className="mt-5">
      <label htmlFor={id} className="sr-only">Email address</label>
      <input
        id={id}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Enter your email"
        className="h-13 w-full rounded-full border-2 border-forest bg-cream px-5 text-base text-forest placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      />
      <button type="submit" disabled={pending} className="btn btn-primary mt-2.5 w-full focus-visible:outline-current disabled:opacity-60">
        {pending ? "Submitting…" : "Submit"}
      </button>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold">
        {state?.message}
      </p>
    </form>
  );
}
