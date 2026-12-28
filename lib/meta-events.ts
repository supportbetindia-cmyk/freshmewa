import type { CartLine } from "./cart";
import { checkoutSettings, lineInfo, offerDiscount } from "./content.ts";

/** Events the browser may report. Purchase isn't here: only the server sends it, after the order is saved. */
export const browserEvents = ["PageView", "ViewContent", "AddToCart", "InitiateCheckout"] as const;
export type BrowserEvent = (typeof browserEvents)[number];

export const shoppingData = (lines: CartLine[], value: number) => ({
  content_type: "product",
  content_ids: lines.map((l) => `${l.slug}:${l.pack}`),
  contents: lines.map((l) => ({ id: `${l.slug}:${l.pack}`, quantity: l.qty })),
  num_items: lines.reduce((n, l) => n + l.qty, 0),
  value,
  currency: "INR",
});

/** Used by both the browser and the server, so the two copies of an event always carry the same value. */
export function browserEventData(event: BrowserEvent, lines: CartLine[]) {
  if (event === "PageView") return {};
  const subtotal = lines.reduce((s, l) => s + (lineInfo(l.slug, l.pack)?.price ?? 0) * l.qty, 0); // combos priced as combos
  // Checkout opens with online payment selected, so its value includes the online pack offer.
  const value = event === "InitiateCheckout" ? subtotal - offerDiscount(lines, "online") + checkoutSettings.deliveryFee : subtotal;
  return shoppingData(lines, value);
}
