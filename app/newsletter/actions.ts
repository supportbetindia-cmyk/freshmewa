"use server";

import { db } from "@/lib/db";
import { subscribers } from "@/lib/db/schema";

export type SubscribeState = { ok: boolean; message: string } | null;

/** Footer newsletter form. Saving the same email twice is fine (kept once). */
export async function subscribe(_: SubscribeState, form: FormData): Promise<SubscribeState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please enter a valid email address." };
  try {
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return { ok: true, message: "Thanks! You're on the list." };
  } catch (e) {
    console.error("subscribe failed", e);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
