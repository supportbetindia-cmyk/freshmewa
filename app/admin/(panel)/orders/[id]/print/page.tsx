import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder } from "@/lib/db/orders";
import PackingSlip from "../../PackingSlip";
import PrintButton from "../../PrintButton";

export default async function PrintOrder({ params }: PageProps<"/admin/orders/[id]/print">) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-4 print:hidden">
        <Link href={`/admin/orders/${order.id}`} className="text-sm font-semibold text-forest hover:underline">← Back to order</Link>
        <PrintButton label="Print slip" />
      </div>
      <PackingSlip order={order} />
    </>
  );
}
