import type { CartLine } from "./cart";
import { browserEventData, shoppingData, type BrowserEvent } from "./meta-events";
import type { Order } from "./orders";

type Fbq = (command: "track", event: string, params: Record<string, unknown>, options: { eventID: string }) => void;

function sendPixel(event: string, params: Record<string, unknown>, eventID: string, tries = 20) {
  const { fbq } = window as unknown as { fbq?: Fbq };
  if (fbq) fbq("track", event, params, { eventID });
  // On a fresh page load this can run just before the pixel script does.
  else if (tries > 0) setTimeout(() => sendPixel(event, params, eventID, tries - 1), 250);
}

/** Reports an event through the browser pixel and our server. Meta counts the pair once because they share an ID. */
export function trackMeta(event: BrowserEvent, lines: CartLine[] = []) {
  const eventId = crypto.randomUUID();
  sendPixel(event, browserEventData(event, lines), eventId);
  fetch("/api/meta-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, eventId, lines: lines.map(({ slug, pack, qty }) => ({ slug, pack, qty })) }),
    keepalive: true,
  }).catch(() => {});
}

/** Browser half of a sale. The server half is sent by placeOrder with the same ID (the order number). */
export const trackPurchase = (order: Order) => sendPixel("Purchase", shoppingData(order.items, order.total), order.id);
