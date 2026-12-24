import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatINR, routes } from "@/lib/content";
import type { OrderRow } from "@/lib/db/orders";
import { orderDiscount } from "@/lib/orders";

/** Loaded on the server from the database, so it works on any device. */
export default function OrderConfirmation({ order }: { order: OrderRow | undefined }) {
  if (!order) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-2xl italic text-forest">We couldn&apos;t find that order.</p>
        <Link href="/account" className="btn btn-primary mt-5">
          My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-forest bg-cream p-6 text-center shadow-[6px_6px_0_0_var(--color-forest)] sm:p-9">
      <CheckCircle2 className="mx-auto size-14 text-pista" strokeWidth={1.6} />
      <h1 className="poster-h2 mt-3 text-forest">Thank you!</h1>
      <p className="mt-2 break-words font-display text-xl italic text-gold">{order.name}, your order is placed.</p>
      <p className="mx-auto mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink">
        Thanks for snacking with Fresh Mewa.{" "}
        {order.payment === "online" ? "We've received your payment." : `Please keep ${formatINR(order.total)} ready to pay on delivery.`}
      </p>
      <p className="mt-4 text-sm text-ink-muted">
        Order <span className="font-semibold text-forest">{order.id}</span> · {order.payment === "online" ? "Paid online" : "Cash on Delivery"} ·{" "}
        <span className="font-semibold text-forest">{formatINR(order.total)}</span>
      </p>
      <ul className="mt-5 space-y-1 text-left text-[0.95rem] text-forest">
        {order.items.map((i) => (
          <li key={`${i.slug}:${i.pack}`} className="flex justify-between gap-3 border-b border-forest/10 pb-1">
            <span>
              {i.name} · {i.packLabel} × {i.qty}
            </span>
            <span className="tabular-nums">{formatINR(i.price * i.qty)}</span>
          </li>
        ))}
        {orderDiscount(order) > 0 && (
          <li className="flex justify-between gap-3 font-semibold text-pista">
            <span>Pack offer</span>
            <span className="tabular-nums">−{formatINR(orderDiscount(order))}</span>
          </li>
        )}
      </ul>
      <p className="mt-4 text-left text-sm text-ink-muted">
        Delivering to {order.name}, {order.address.line}, {order.address.city}, {order.address.state} {order.address.pincode}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/account" className="btn btn-primary">
          View my orders
        </Link>
        <Link href={routes.shop} className="btn btn-outline text-forest">
          Keep shopping
        </Link>
      </div>
    </div>
  );
}
