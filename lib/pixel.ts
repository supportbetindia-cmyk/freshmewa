import type { CartLine } from "./cart";

type Fbq = (command: "track", event: string, params: Record<string, unknown>, options?: { eventID: string }) => void;
type PixelEvent = "ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase";

/** Sends a shopping event to the Meta Pixel loaded in app/layout.tsx. Never pass customer details (name, phone, address). */
export function trackPixel(event: PixelEvent, lines: CartLine[], value: number, eventID?: string, tries = 20) {
  const { fbq } = window as unknown as { fbq?: Fbq };
  if (!fbq) {
    // On a fresh page load this can run just before the pixel script does.
    if (tries > 0) setTimeout(() => trackPixel(event, lines, value, eventID, tries - 1), 250);
    return;
  }
  const params = {
    content_type: "product",
    content_ids: lines.map((l) => `${l.slug}:${l.pack}`),
    contents: lines.map((l) => ({ id: `${l.slug}:${l.pack}`, quantity: l.qty })),
    num_items: lines.reduce((n, l) => n + l.qty, 0),
    value,
    currency: "INR",
  };
  if (eventID) fbq("track", event, params, { eventID });
  else fbq("track", event, params);
}
