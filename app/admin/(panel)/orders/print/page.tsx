import Link from "next/link";
import { orderStatuses, type OrderStatus } from "@/lib/orders";
import { listOrdersToPrint } from "@/lib/db/orders";
import PackingSlip from "../PackingSlip";
import PrintButton from "../PrintButton";

const tabs = ["placed", "shipped", "delivered", "cancelled", "all"] as const;

export default async function PrintOrders({ searchParams }: PageProps<"/admin/orders/print">) {
  const { status } = await searchParams;
  const current = tabs.find((t) => t === status) ?? "placed";
  const filter: OrderStatus | undefined = current === "all" ? undefined : orderStatuses.find((s) => s === current);
  const rows = await listOrdersToPrint(filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <Link href="/admin/orders" className="text-sm font-semibold text-forest hover:underline">← All orders</Link>
          <h1 className="mt-2 font-poster text-4xl text-forest">Print slips</h1>
          <p className="mt-1 text-ink-muted">{rows.length} {rows.length === 1 ? "order" : "orders"}, oldest first. One slip per page.</p>
        </div>
        <PrintButton label="Print all" />
      </div>

      <nav className="mt-4 flex flex-wrap gap-2 text-sm font-semibold print:hidden">
        {tabs.map((t) => (
          <Link
            key={t}
            href={`/admin/orders/print?status=${t}`}
            className={`rounded-full px-4 py-1.5 capitalize ${t === current ? "bg-forest text-cream" : "bg-white text-forest hover:bg-cream"}`}
          >
            {t}
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p className="mt-10 text-center text-ink-muted print:hidden">No orders here yet.</p>
      ) : (
        <div className="mt-6 space-y-6 print:mt-0 print:space-y-0">
          {rows.map((o) => (
            <PackingSlip key={o.id} order={o} />
          ))}
        </div>
      )}
    </>
  );
}
