import type { CartLine } from "@/lib/cart";
import { lineInfo } from "@/lib/content";
import { sendToMeta } from "@/lib/meta-capi";
import { browserEventData, browserEvents, type BrowserEvent } from "@/lib/meta-events";
import { MAX_QTY } from "@/lib/orders";

const EVENT_ID = /^[A-Za-z0-9-]{16,64}$/;
const MAX_BODY = 4000;

// Best effort: each server instance keeps its own count.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 120;
let windowStart = 0;
const hits = new Map<string, number>();

function tooMany(ip: string) {
  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    windowStart = now;
    hits.clear();
  }
  const n = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, n);
  return n > MAX_PER_WINDOW;
}

function sameSite(req: Request) {
  try {
    return new URL(req.headers.get("origin") ?? "").host === req.headers.get("host");
  } catch {
    return false;
  }
}

// A product we sell (single flavour or combo) in a sensible quantity.
const validLine = (l: CartLine | null) =>
  typeof l?.slug === "string" && typeof l.pack === "string" && !!lineInfo(l.slug, l.pack) && Number.isInteger(l.qty) && l.qty >= 1 && l.qty <= MAX_QTY;

/** Server copy of the browser pixel's events. Prices come from our catalogue, and Purchase is refused (placeOrder sends it). */
export async function POST(req: Request) {
  if (!sameSite(req)) return new Response(null, { status: 403 });
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "")) return new Response(null, { status: 429 });

  const text = await req.text();
  let body: { event?: BrowserEvent; eventId?: unknown; lines?: CartLine[] } | null = null;
  try {
    if (text.length <= MAX_BODY) body = JSON.parse(text);
  } catch {}

  const { event, eventId, lines } = body ?? {};
  if (!event || !browserEvents.includes(event) || typeof eventId !== "string" || !EVENT_ID.test(eventId) || !Array.isArray(lines)) {
    return new Response(null, { status: 400 });
  }
  if (!lines.every(validLine) || (event !== "PageView" && lines.length === 0)) return new Response(null, { status: 400 });

  await sendToMeta({ name: event, id: eventId, data: browserEventData(event, lines) });
  return new Response(null, { status: 204 });
}
