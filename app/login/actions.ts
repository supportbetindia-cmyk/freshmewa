"use server";

import { auth } from "@/lib/auth/server";
import { sendToMeta } from "@/lib/meta-capi";
import { safeNext } from "@/lib/safe-next";
import { isEmail } from "@/lib/orders";

export type Step = "login" | "signup" | "verify" | "forgot" | "reset" | "code-verify";
/** `redirectTo` is set on success. The browser then does a full page load, so the navbar and every page read the new login state. */
export type AuthState = { step: Step; email?: string; error?: string; info?: string; redirectTo?: string } | null;

const MIN_PASSWORD = 8;
const CODE = /^\d{6}$/;

/** The screen to show again when an action fails, by what the user just submitted. */
const STEP_FOR: Record<string, Step> = {
  signup: "signup",
  login: "login",
  verify: "verify",
  resend: "verify",
  forgot: "forgot",
  reset: "reset",
  "code-send": "login",
  "code-verify": "code-verify",
};

const codeOf = (e: unknown) => (e as { code?: string } | null)?.code;

type Outcome = { state: AuthState } | { redirectTo: string };

/**
 * One action for every login step, so the form only needs one state.
 * Sign-up: email + password, then a code to verify the email. Login: email + password.
 * Forgot password: code to the email, then a new password. Code login is kept for accounts made before passwords.
 */
export async function authAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const intent = String(formData.get("intent") ?? "");
  const step = STEP_FOR[intent];
  if (!step) return { step: "login", error: "Something went wrong. Please try again." };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const otp = String(formData.get("otp") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const next = safeNext(formData.get("next"));
  const fail = (error: string): Outcome => ({ state: { step, email, error } });

  if (!isEmail(email)) return { step, email, error: "Enter a valid email address." };

  let outcome: Outcome;
  try {
    outcome = await run(intent, { email, password, otp, name, next, fail });
  } catch (err) {
    console.error("auth action failed", intent, err);
    outcome = fail("Couldn't reach the login service. Please try again.");
  }
  if ("redirectTo" in outcome) return { step, redirectTo: outcome.redirectTo };
  return outcome.state;
}

async function run(
  intent: string,
  v: { email: string; password: string; otp: string; name: string; next: string; fail: (e: string) => Outcome },
): Promise<Outcome> {
  const { email, password, otp, name, next, fail } = v;
  const needPassword = () => (password.length >= MIN_PASSWORD ? null : fail(`Password must be at least ${MIN_PASSWORD} characters.`));
  const needCode = () => (CODE.test(otp) ? null : fail("Enter the 6-digit code from your email."));

  switch (intent) {
    case "signup": {
      if (name.length < 2) return fail("Enter your name.");
      const bad = needPassword();
      if (bad) return bad;
      const { error } = await auth.signUp.email({ email, password, name });
      if (error) {
        if (codeOf(error) === "user_already_exists") {
          return { state: { step: "login", email, error: "An account already exists for this email. Log in instead." } };
        }
        console.error("sign up failed", error);
        return fail("Couldn't create your account. Please try again.");
      }
      const sent = await auth.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
      if (sent.error) return { state: { step: "verify", email, error: "Account created, but we couldn't send the code. Tap Resend code." } };
      return { state: { step: "verify", email, info: "We sent a 6-digit code to your email." } };
    }

    case "verify": {
      const bad = needCode();
      if (bad) return bad;
      const { error } = await auth.emailOtp.verifyEmail({ email, otp });
      if (error) return { state: { step: "verify", email, error: "That code is wrong or has expired." } };
      await sendToMeta({ name: "CompleteRegistration", id: crypto.randomUUID(), email });
      return { redirectTo: next };
    }

    case "resend": {
      const { error } = await auth.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
      if (error) return fail("Couldn't send the code. Please try again in a minute.");
      return { state: { step: "verify", email, info: "New code sent." } };
    }

    case "login": {
      if (!password) return fail("Enter your password.");
      const { error } = await auth.signIn.email({ email, password });
      if (error) {
        const code = codeOf(error);
        if (code === "email_not_confirmed") {
          // Signed up but never finished the code step: send a new code and show it.
          await auth.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
          return { state: { step: "verify", email, info: "Your email isn't verified yet. We sent you a code." } };
        }
        if (code === "invalid_credentials") return fail("Email or password is wrong.");
        console.error("login failed", error);
        return fail("Couldn't log you in. Please try again.");
      }
      return { redirectTo: next };
    }

    case "forgot": {
      const { error } = await auth.emailOtp.sendVerificationOtp({ email, type: "forget-password" });
      if (error) return fail("Couldn't send the code. Please try again in a minute.");
      return { state: { step: "reset", email, info: "We sent a 6-digit code to your email." } };
    }

    case "reset": {
      const bad = needPassword() ?? needCode();
      if (bad) return bad;
      const { error } = await auth.emailOtp.resetPassword({ email, otp, password });
      if (error) return { state: { step: "reset", email, error: "That code is wrong or has expired." } };
      const login = await auth.signIn.email({ email, password });
      if (login.error) return { state: { step: "login", email, info: "Password saved. Log in with it." } };
      return { redirectTo: next };
    }

    case "code-send": {
      const { error } = await auth.emailOtp.sendVerificationOtp({ email, type: "sign-in" });
      if (error) return fail("Couldn't send the code. Please try again in a minute.");
      return { state: { step: "code-verify", email, info: "We sent a 6-digit code to your email." } };
    }

    case "code-verify": {
      const bad = needCode();
      if (bad) return bad;
      const { error } = await auth.signIn.emailOtp({ email, otp });
      if (error) return { state: { step: "code-verify", email, error: "That code is wrong or has expired." } };
      return { redirectTo: next };
    }
  }
  return fail("Something went wrong. Please try again.");
}
