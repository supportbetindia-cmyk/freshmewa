"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Truck } from "lucide-react";
import { checkoutSettings, COMBO_PACK, type Combo, formatINR, offerDiscount, packs, routes, tones } from "@/lib/content";
import { trackMeta } from "@/lib/pixel";
import CartButtons from "../CartButtons";
import QtyPicker from "./QtyPicker";

export default function ComboBuyBox({ combo: c }: { combo: Combo }) {
  const [qty, setQty] = useState(1);
  // Same as BuyBox: shows the online price, with the pack offer (a combo counts as its jars).
  const price = c.price * qty - offerDiscount([{ slug: c.slug, pack: COMBO_PACK, qty }], "online");
  const off = Math.round((1 - price / (c.mrp * qty)) * 100);
  const t = tones[c.tone];

  useEffect(() => {
    trackMeta("ViewContent", [{ slug: c.slug, pack: COMBO_PACK, qty: 1 }]);
  }, [c.slug]);

  return (
    <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-poster text-5xl leading-none text-forest">{formatINR(price)}</span>
        <span className="text-lg text-ink-muted line-through">{formatINR(c.mrp * qty)}</span>
        {off > 0 && (
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-cream ${t.solid}`}>{off}% off</span>
        )}
      </div>
      <p className="mt-1 text-xs text-ink-muted">MRP inclusive of all taxes</p>

      <QtyPicker qty={qty} onChange={setQty} />

      <dl className="mt-5 grid grid-cols-2 divide-x divide-forest/10 overflow-hidden rounded-2xl border border-forest/10 bg-cream/80 text-sm">
        <div className="p-4">
          <dt className="flex items-center gap-2 font-semibold text-forest">
            <Package aria-hidden="true" className="size-4 shrink-0 text-gold" /> Your box
          </dt>
          <dd className="mt-1.5 text-ink-muted" aria-live="polite">
            {qty * c.flavours.length} jars × {packs[0].label}
            <span className="block text-xs">{qty > 1 ? `${qty} combos` : "1 combo"}</span>
          </dd>
        </div>
        <div className="p-4">
          <dt className="flex items-center gap-2 font-semibold text-forest">
            <Truck aria-hidden="true" className="size-4 shrink-0 text-gold" /> Delivery
          </dt>
          <dd className="mt-1.5 text-ink-muted">
            {checkoutSettings.deliveryFee === 0 ? "Free delivery" : `${formatINR(checkoutSettings.deliveryFee)} delivery`}
            <span className="block text-xs">Included in your checkout total</span>
          </dd>
        </div>
      </dl>

      <div className="mt-4">
        <CartButtons slug={c.slug} name={c.name} pack={COMBO_PACK} qty={qty} large />
      </div>
      <Link href={routes.shipping} className="mt-3 inline-block text-xs text-ink-muted underline decoration-forest/25 underline-offset-4 hover:text-forest">
        Shipping & returns details
      </Link>
    </div>
  );
}
