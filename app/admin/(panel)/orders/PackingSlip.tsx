import { formatINR } from "@/lib/content";
import { formatAddress, orderDiscount } from "@/lib/orders";
import type { OrderRow } from "@/lib/db/orders";
import Barcode from "./Barcode";

export default function PackingSlip({ order }: { order: OrderRow }) {
  const placed = order.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

  return (
    <article className="slip rounded-2xl border border-forest/20 bg-white p-6 text-black [&:not(:last-child)]:break-after-page print:rounded-none print:border-0 print:p-0">
      <header className="flex items-start justify-between gap-4 border-b-2 border-black pb-3">
        <div>
          <p className="font-poster text-2xl">Fresh Mewa</p>
          <p className="text-sm">Packing slip</p>
        </div>
        <div className="text-right text-sm">
          <p className="text-lg font-bold">{order.id}</p>
          <p>{placed}</p>
          <p className="capitalize">Status: {order.status}</p>
        </div>
      </header>

      <div className="mt-4"><Barcode value={order.id} /></div>

      <section className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider">Deliver to</p>
          <p className="mt-1 font-semibold">{order.name}</p>
          <p>+91 {order.phone}</p>
          <p className="mt-1 leading-relaxed">{formatAddress(order.address)}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider">Payment</p>
          <p className="mt-1">Cash on Delivery</p>
          <p className="mt-3 text-xl font-bold">Collect {formatINR(order.total)}</p>
        </div>
      </section>

      <table className="mt-5 w-full border-collapse text-sm">
        <thead>
          <tr className="border-y border-black text-left">
            <th className="w-8 py-2 font-bold">Pack</th>
            <th className="py-2 font-bold">Item</th>
            <th className="py-2 text-center font-bold">Qty</th>
            <th className="py-2 text-right font-bold">Amount</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((i) => (
            <tr key={`${i.slug}:${i.pack}`} className="border-b border-black/20">
              <td className="py-2"><span className="inline-block size-4 border border-black" aria-hidden /></td>
              <td className="py-2">{i.name} · {i.packLabel}</td>
              <td className="py-2 text-center text-base font-bold">{i.qty}</td>
              <td className="py-2 text-right tabular-nums">{formatINR(i.price * i.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="mt-3 ml-auto max-w-xs space-y-1 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatINR(order.subtotal)}</dd></div>
        {orderDiscount(order) > 0 && <div className="flex justify-between"><dt>Pack offer</dt><dd className="tabular-nums">−{formatINR(orderDiscount(order))}</dd></div>}
        <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular-nums">{order.delivery ? formatINR(order.delivery) : "Free"}</dd></div>
        <div className="flex justify-between border-t border-black pt-1 text-base font-bold"><dt>Total</dt><dd className="tabular-nums">{formatINR(order.total)}</dd></div>
      </dl>
    </article>
  );
}
