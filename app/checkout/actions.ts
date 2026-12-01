"use server";

import { and, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth/users";
import { db } from "@/lib/db";
import { giveBack, skuOf, takeStock } from "@/lib/db/inventory";
import { orders } from "@/lib/db/schema";
import type { CartLine } from "@/lib/cart";
import { checkoutSettings, flavours, packs } from "@/lib/content";
import { MAX_QTY, newOrderId, validateCheckout, type CheckoutForm, type Order, type OrderItem } from "@/lib/orders";

type Result =
  | { ok: true; order: Order }
  | { ok: false; error: string; errors?: Partial<Record<keyof CheckoutForm, string>> };

const KEY = /^[A-Za-z0-9-]{16,64}$/;

async function findByKey(userId: string, key: string) {
  const [row] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.idempotencyKey, key), eq(orders.userId, userId)))
    .limit(1);
  return row;
}

function toOrder(row: typeof orders.$inferSelect): Order {
  return {
    id: row.id,
    placedAt: row.createdAt.toISOString(),
    items: row.items,
    subtotal: row.subtotal,
    savings: row.savings,
    delivery: row.delivery,
    total: row.total,
    payment: "cod",
    status: "Placed",
    name: row.name,
    phone: row.phone,
    address: row.address,
  };
}

/** `key` is one per checkout attempt. A retry with the same key returns the order it already placed, instead of a second one. */
export async function placeOrder(form: CheckoutForm, lines: CartLine[], key: string): Promise<Result> {
  const user = await requireUser("/checkout");

  if (typeof key !== "string" || !KEY.test(key)) return { ok: false, error: "Something went wrong. Please try again." };
  const placed = await findByKey(user.id, key);
  if (placed) return { ok: true, order: toOrder(placed) };

  const errors = validateCheckout(form);
  if (Object.keys(errors).length) return { ok: false, error: "Please fix the highlighted fields.", errors };

  if (!Array.isArray(lines) || lines.length === 0) return { ok: false, error: "Your cart is empty." };

  const items: OrderItem[] = [];
  for (const l of lines) {
    const flavour = flavours.find((f) => f.slug === l.slug);
    const pack = packs.find((p) => p.id === l.pack);
    if (!flavour || !pack || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) {
      return { ok: false, error: "Something in your cart isn't available. Please refresh and try again." };
    }
    items.push({ slug: flavour.slug, pack: pack.id, qty: l.qty, name: flavour.name, packLabel: pack.label, price: pack.price, mrp: pack.mrp });
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const savings = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);
  const delivery = checkoutSettings.deliveryFee;

  const order: Order = {
    id: newOrderId(),
    placedAt: new Date().toISOString(),
    items,
    subtotal,
    savings,
    delivery,
    total: subtotal + delivery,
    payment: "cod",
    status: "Placed",
    name: form.name.trim(),
    phone: form.phone.trim(),
    address: { id: crypto.randomUUID(), line: form.line.trim(), city: form.city.trim(), state: form.state, pincode: form.pincode.trim() },
  };

  const stockLines = items.map((i) => ({ sku: skuOf(i.slug, i.pack), qty: i.qty }));
  const short = await takeStock(stockLines);
  if (short) {
    const item = items.find((i) => skuOf(i.slug, i.pack) === short)!;
    return { ok: false, error: `Sorry, ${item.name} (${item.packLabel}) just sold out. Please update your cart.` };
  }

  try {
    await db.insert(orders).values({
      stockTaken: true,
      id: order.id,
      idempotencyKey: key,
      userId: user.id,
      name: order.name,
      phone: order.phone,
      email: form.email.trim() || user.email,
      address: order.address,
      items,
      subtotal,
      savings,
      delivery,
      total: order.total,
    });
  } catch (err) {
    console.error("placeOrder failed", err);
    // The insert may have committed even though the call failed. Only give stock back if our order isn't there.
    const [mine] = await db.select({ id: orders.id }).from(orders).where(eq(orders.id, order.id)).limit(1);
    if (!mine) {
      await giveBack(stockLines);
      const existing = await findByKey(user.id, key); // a parallel request with the same key may have won
      if (existing) return { ok: true, order: toOrder(existing) };
      return { ok: false, error: "Couldn't place your order. Please try again." };
    }
  }

  return { ok: true, order };
}
