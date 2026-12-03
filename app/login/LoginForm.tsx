"use client";

import { useActionState, useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";
import { authAction } from "./actions";

const field = "mt-1.5 h-12 w-full rounded-xl border border-forest/20 bg-white px-4 outline-none focus:border-forest focus:ring-4 focus:ring-gold-soft/50";
const link = "text-forest hover:underline";

export default function LoginForm({ next, signup = false }: { next: string; signup?: boolean }) {
  const [state, action, pending] = useActionState(authAction, null);
  const [mode, setMode] = useState<"login" | "signup">(signup ? "signup" : "login");
  const [googleError, setGoogleError] = useState("");
  const step = state?.step ?? mode;
  const email = state?.email ?? "";

  // Full page load (not an in-app navigation), so the navbar re-checks the login state.
  useEffect(() => {
    if (state?.redirectTo) window.location.assign(state.redirectTo);
  }, [state]);

  async function google() {
    setGoogleError("");
    try {
      const { error } = await authClient.signIn.social({ provider: "google", callbackURL: next });
      if (error) setGoogleError("Google sign-in didn't work. Try again or use your email.");
    } catch {
      setGoogleError("Google sign-in didn't work. Try again or use your email.");
    }
  }

  const alerts = (
    <>
      {state?.error && <p role="alert" className="mt-3 text-sm font-medium text-chilli">{state.error}</p>}
      {state?.info && !state?.error && <p role="status" className="mt-3 text-sm text-forest">{state.info}</p>}
    </>
  );
  const submit = (intent: string, label: string) => (
    <button type="submit" name="intent" value={intent} disabled={pending} className="btn btn-primary mt-5 w-full disabled:opacity-60">
      {pending ? "Please wait…" : label}
    </button>
  );
  const hiddenNext = <input type="hidden" name="next" value={next} />;

  // Enter the 6-digit code (after sign-up, or after logging in with an unverified email).
  if (step === "verify") {
    return (
      <Card title="Check your email" text={<>Enter the 6-digit code sent to <strong className="text-forest">{email}</strong>.</>}>
        <form action={action}>
          {hiddenNext}
          <input type="hidden" name="email" value={email} />
          <CodeInput />
          {alerts}
          {submit("verify", "Verify email")}
          <div className="mt-3 flex justify-between text-sm">
            <a href="/login" className={link}>Use another email</a>
            <button name="intent" value="resend" formNoValidate disabled={pending} className={link}>Resend code</button>
          </div>
        </form>
      </Card>
    );
  }

  // Set a new password with the code from "Forgot password?".
  if (step === "reset") {
    return (
      <Card title="Reset password" text={<>Enter the code sent to <strong className="text-forest">{email}</strong> and choose a new password.</>}>
        <form action={action}>
          {hiddenNext}
          <input type="hidden" name="email" value={email} />
          <CodeInput />
          <PasswordInput label="New password" autoComplete="new-password" />
          {alerts}
          {submit("reset", "Save password and log in")}
          <div className="mt-3 flex justify-between text-sm">
            <button name="intent" value="forgot" formNoValidate disabled={pending} className={link}>Resend code</button>
            <a href="/login" className={link}>Back to log in</a>
          </div>
        </form>
      </Card>
    );
  }

  // Enter the code for "Log in with a code instead".
  if (step === "code-verify") {
    return (
      <Card title="Log in with a code" text={<>Enter the 6-digit code sent to <strong className="text-forest">{email}</strong>.</>}>
        <form action={action}>
          {hiddenNext}
          <input type="hidden" name="email" value={email} />
          <CodeInput />
          {alerts}
          {submit("code-verify", "Log in")}
          <div className="mt-3 flex justify-between text-sm">
            <a href="/login" className={link}>Use another email</a>
            <button name="intent" value="code-send" formNoValidate disabled={pending} className={link}>Resend code</button>
          </div>
        </form>
      </Card>
    );
  }

  // Forgot password: ask for the email, then send the code.
  if (step === "forgot") {
    return (
      <Card title="Forgot password?" text="We'll email you a 6-digit code to set a new password.">
        <form action={action}>
          {hiddenNext}
          <EmailInput defaultValue={email} />
          {alerts}
          {submit("forgot", "Send code")}
          <p className="mt-3 text-sm"><a href="/login" className={link}>Back to log in</a></p>
        </form>
      </Card>
    );
  }

  const isSignup = mode === "signup";
  return (
    <Card
      title={isSignup ? "Sign up" : "Log in"}
      text={isSignup ? "Create your account with an email and password. We'll send a code to confirm your email." : "See your orders and saved addresses on any device."}
    >
      <button type="button" onClick={google} className="btn btn-outline w-full">
        Continue with Google
      </button>
      {googleError && <p role="alert" className="mt-2 text-sm font-medium text-chilli">{googleError}</p>}

      <p className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-ink-muted before:h-px before:flex-1 before:bg-forest/15 after:h-px after:flex-1 after:bg-forest/15">
        or
      </p>

      <form action={action}>
        {hiddenNext}
        {isSignup && (
          <label className="mb-4 block text-sm font-semibold text-forest">
            Full name
            <input name="name" autoComplete="name" required minLength={2} className={field} />
          </label>
        )}
        <EmailInput defaultValue={email} />
        {!isSignup && <PasswordInput label="Password" autoComplete="current-password" />}
        {isSignup && <PasswordInput label="Create a password (8+ characters)" autoComplete="new-password" />}
        {alerts}
        {submit(isSignup ? "signup" : "login", isSignup ? "Create account" : "Log in")}
        {!isSignup && (
          <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
            <button name="intent" value="forgot" formNoValidate disabled={pending} className={link}>Forgot password?</button>
            <button name="intent" value="code-send" formNoValidate disabled={pending} className={link}>Log in with a code</button>
          </div>
        )}
      </form>

      <div className="mt-4 text-sm">
        {isSignup ? (
          <button type="button" onClick={() => setMode("login")} className={`${link} text-left`}>Already have an account? Log in</button>
        ) : (
          <button type="button" onClick={() => setMode("signup")} className={`${link} text-left`}>New here? Create an account</button>
        )}
      </div>
    </Card>
  );
}

function Card({ title, text, children }: { title: string; text: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="w-full max-w-sm rounded-[1.75rem] border border-forest/10 bg-white p-6 sm:p-8">
      <h1 className="font-poster text-4xl text-forest">{title}</h1>
      <p className="mt-1 text-ink-muted">{text}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function EmailInput({ defaultValue }: { defaultValue: string }) {
  return (
    <label className="block text-sm font-semibold text-forest">
      Email
      <input name="email" type="email" required autoComplete="email" defaultValue={defaultValue} className={field} />
    </label>
  );
}

function PasswordInput({ label, autoComplete }: { label: string; autoComplete: string }) {
  return (
    <label className="mt-4 block text-sm font-semibold text-forest">
      {label}
      <input name="password" type="password" required minLength={8} autoComplete={autoComplete} className={field} />
    </label>
  );
}

function CodeInput() {
  return (
    <label className="mt-4 block text-sm font-semibold text-forest">
      Code
      <input name="otp" required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6}
        className={`${field} tracking-[0.5em]`} />
    </label>
  );
}
