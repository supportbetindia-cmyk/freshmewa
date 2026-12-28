"use server";

import { and, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth/users";
import { db } from "@/lib/db";
import { giveBack, stockLinesFor, takeStock } from "@/lib/db/inventory";
import { orders } from "@/lib/db/schema";
import type { CartLine } from "@/lib/cart";
import { checkoutSettings, lineInfo, offerDiscount, priceFor } from "@/lib/content";
import { sendToMeta } from "@/lib/meta-capi";
import { shoppingData } from "@/lib/meta-events";
import { razorpay, signatureMatches } from "@/lib/razorpay";
import { MAX_QTY, newOrderId, validateCheckout, type CheckoutForm, type Order, type OrderItem } from "@/lib/orders";

type Result =
  | { ok: true; order: Order }
  | { ok: false; error: string; errors?: Partial<Record<keyof CheckoutForm, string>> };

export type Payment =
  | { method: "cod" }
  | { method: "online"; razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string };

export type OnlineStart =
  | { ok: true; keyId: string; orderId: string; amount: number; currency: "INR" }
  | { ok: false; error: string; errors?: Partial<Record<keyof CheckoutForm, string>> };

const KEY = /^[A-Za-z0-9-]{16,64}$/;
const RZ_ID = /^[A-Za-z0-9_]{4,64}$/;
const MIN_PAISE = 100;

/** This user's order whose `column` equals `value` (idempotency key or Razorpay order ID). */
async function findMine(userId: string, column: typeof orders.idempotencyKey | typeof orders.razorpayOrderId, value: string) {
  const [row] = await db
    .select()
    .from(orders)
    .where(and(eq(column, value), eq(orders.userId, userId)))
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
    payment: row.payment,
    status: "Placed",
    name: row.name,
    phone: row.phone,
    address: row.address,
  };
}


type Priced = { items: OrderItem[]; subtotal: number; savings: number; delivery: number; total: number };
function priceCart(lines: CartLine[], method: "cod" | "online"): Priced | { error: string } {
  if (!Array.isArray(lines) || lines.length === 0) return { error: "Your cart is empty." };
  const items: OrderItem[] = [];
  for (const l of lines) {
    const info = lineInfo(l.slug, l.pack); // single flavour or combo, priced from our list
    if (!info || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) {
      return { error: "Something in your cart isn't available. Please refresh and try again." };
    }
    items.push({ slug: l.slug, pack: l.pack, qty: l.qty, name: info.name, packLabel: info.label, price: priceFor(info, method), mrp: info.mrp });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = offerDiscount(items, method);
  const savings = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0) + discount;
  const delivery = checkoutSettings.deliveryFee;
  return { items, subtotal, savings, delivery, total: subtotal - discount + delivery };
}


export async function startOnlinePayment(form: CheckoutForm, lines: CartLine[]): Promise<OnlineStart> {
  await requireUser("/checkout");

  const errors = validateCheckout(form);
  if (Object.keys(errors).length) return { ok: false, error: "Please fix the highlighted fields.", errors };

  const priced = priceCart(lines, "online");
  if ("error" in priced) return { ok: false, error: priced.error };

  const amount = priced.total * 100; // paise
  if (amount < MIN_PAISE) return { ok: false, error: "The order total is too small to pay online." };
  if (!razorpay || !process.env.RAZORPAY_KEY_ID) return { ok: false, error: "Online payment isn't available right now. Please choose Cash on Delivery." };

  try {
    const order = await razorpay.orders.create({ amount, currency: "INR", receipt: newOrderId() });
    return { ok: true, keyId: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount, currency: "INR" };
  } catch (err) {
    console.error("razorpay create order failed", err);
    return { ok: false, error: "Couldn't start the payment. Please try again." };
  }
}

/** Refunds a payment we took but can't deliver. Logs loudly if the refund itself fails so it can be done by hand. */
async function refund(paymentId: string) {
  try {
    await razorpay!.payments.refund(paymentId, {});
    return true;
  } catch (err) {
    console.error("REFUND NEEDED - automatic refund failed", paymentId, err);
    return false;
  }
}

function refundMessage(base: string, refunded: boolean, paymentId: string) {
  return refunded
    ? `${base} Your payment has been refunded and will reach your account in a few days.`
    : `${base} We couldn't refund your payment automatically. Please contact us and quote payment ${paymentId}.`;
}

/** Checks a Razorpay payment before any stock is taken. */
async function verifyOnline(payment: Extract<Payment, { method: "online" }>, totalRupees: number) {
  const { razorpayOrderId: orderId, razorpayPaymentId: paymentId, razorpaySignature: signature } = payment;
  // The signature proves Razorpay signed this payment with our secret. Without it we can't trust the payment ID at all.
  if (!signatureMatches(orderId, paymentId, signature)) {
    return { ok: false as const, error: "Payment couldn't be verified. Nothing was charged.", refund: false };
  }
  try {
    const rzOrder = await razorpay!.orders.fetch(orderId);
    const rzPayment = await razorpay!.payments.fetch(paymentId);
    if (rzPayment.order_id !== orderId || rzPayment.status !== "captured") {
      return { ok: false as const, error: "Payment isn't complete yet. Please try again.", refund: false };
    }
    // The amount is the one we set when the payment started. A different total means the cart changed mid-payment.
    if (rzOrder.amount !== totalRupees * 100) {
      return { ok: false as const, error: "Your cart changed while paying.", refund: true };
    }
    return { ok: true as const };
  } catch (err) {
    console.error("razorpay verification failed", err);
    return { ok: false as const, error: "We couldn't confirm your payment.", refund: true };
  }
}

/**
 * Places the order. `key` is one per checkout attempt; a retry with the same key returns the order it already placed.
 * Online payments are verified before stock is taken, and refunded if the order can't be completed after payment.
 */
export async function placeOrder(form: CheckoutForm, lines: CartLine[], key: string, payment: Payment): Promise<Result> {
  const user = await requireUser("/checkout");

  if (typeof key !== "string" || !KEY.test(key)) return { ok: false, error: "Something went wrong. Please try again." };
  const placed = await findMine(user.id, orders.idempotencyKey, key);
  if (placed) return { ok: true, order: toOrder(placed) };
  if (payment?.method === "online") {
    const paid = await findMine(user.id, orders.razorpayOrderId, payment.razorpayOrderId);
    if (paid) return { ok: true, order: toOrder(paid) };
  }

  const errors = validateCheckout(form);
  if (Object.keys(errors).length) return { ok: false, error: "Please fix the highlighted fields.", errors };

  const isOnline = payment?.method === "online";
  const priced = priceCart(lines, isOnline ? "online" : "cod");
  if ("error" in priced) return { ok: false, error: priced.error };
  const { items, subtotal, savings, delivery, total } = priced;

  if (isOnline && (!RZ_ID.test(payment.razorpayOrderId) || !RZ_ID.test(payment.razorpayPaymentId) || typeof payment.razorpaySignature !== "string")) {
    return { ok: false, error: "Payment couldn't be verified. Nothing was charged." };
  }
  if (!isOnline && payment?.method !== "cod") return { ok: false, error: "Please choose a payment method." };

  if (isOnline) {
    const check = await verifyOnline(payment, total);
    if (!check.ok) {
      if (check.refund) return { ok: false, error: refundMessage(check.error, await refund(payment.razorpayPaymentId), payment.razorpayPaymentId) };
      return { ok: false, error: check.error };
    }
  }

  const order: Order = {
    id: newOrderId(),
    placedAt: new Date().toISOString(),
    items,
    subtotal,
    savings,
    delivery,
    total,
    payment: isOnline ? "online" : "cod",
    status: "Placed",
    name: form.name.trim(),
    phone: form.phone.trim(),
    address: { id: crypto.randomUUID(), line: form.line.trim(), city: form.city.trim(), state: form.state, pincode: form.pincode.trim() },
  };

  const stockLines = stockLinesFor(items); // a combo takes one jar of each of its flavours
  const short = await takeStock(stockLines);
  if (short) {
    const [shortSlug, shortPack] = short.split(":");
    const gone = lineInfo(shortSlug, shortPack);
    const base = `Sorry, ${gone ? `${gone.name} (${gone.label})` : "an item in your cart"} just sold out.`;
    if (isOnline) return { ok: false, error: refundMessage(base, await refund(payment.razorpayPaymentId), payment.razorpayPaymentId) };
    return { ok: false, error: `${base} Please update your cart.` };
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
      payment: order.payment,
      razorpayOrderId: isOnline ? payment.razorpayOrderId : null,
      razorpayPaymentId: isOnline ? payment.razorpayPaymentId : null,
    });
  } catch (err) {
    console.error("placeOrder failed", err);
    // The insert may have committed even though the call failed. Only give stock back if our order isn't there.
    const [mine] = await db.select({ id: orders.id }).from(orders).where(eq(orders.id, order.id)).limit(1);
    if (!mine) {
      await giveBack(stockLines);
      // A parallel request with the same key or Razorpay order may have won. Its order is the one to show.
      const existing = (await findMine(user.id, orders.idempotencyKey, key)) ?? (isOnline ? await findMine(user.id, orders.razorpayOrderId, payment.razorpayOrderId) : undefined);
      if (existing) return { ok: true, order: toOrder(existing) };
      if (isOnline) return { ok: false, error: refundMessage("Couldn't place your order.", await refund(payment.razorpayPaymentId), payment.razorpayPaymentId) };
      return { ok: false, error: "Couldn't place your order. Please try again." };
    }
  }

  // Only reached by a newly saved order, so retries never report the sale again.
  await sendToMeta({ name: "Purchase", id: order.id, data: { ...shoppingData(items, total), order_id: order.id }, email: form.email.trim() || user.email, phone: order.phone });

  return { ok: true, order };
}
