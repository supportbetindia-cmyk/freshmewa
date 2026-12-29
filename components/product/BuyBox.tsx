"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Sprout, Truck } from "lucide-react";
import { checkoutSettings, type Flavour, formatINR, offerDiscount, offPercent, packs, productDetails, routes, tones } from "@/lib/content";
import { trackMeta } from "@/lib/pixel";
import CartButtons from "../CartButtons";
import QtyPicker from "./QtyPicker";
import { useStock } from "../stock/useStock";

export default function BuyBox({ flavour: f }: { flavour: Flavour }) {
  const [packId, setPackId] = useState(packs[0].id);
  const [qty, setQty] = useState(1);
  const pack = packs.find((p) => p.id === packId) ?? packs[0];
  const price = pack.price * qty - offerDiscount([{ slug: f.slug, pack: pack.id, qty }], "online");
  const off = offPercent(price, pack.mrp * qty);
  const t = tones[f.tone];
  const pairPrice = pack.price * 2 - offerDiscount([{ slug: f.slug, pack: pack.id, qty: 2 }], "online");
  const tile = (on: boolean) =>
    `cursor-pointer rounded-2xl border-2 px-3 py-2.5 text-center transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold has-[:disabled]:cursor-not-allowed ${
      on ? "border-forest bg-forest text-cream" : "border-forest/15 bg-cream text-forest hover:border-forest/40"
    }`;
  const { soldOut } = useStock();

  useEffect(() => {
    trackMeta("ViewContent", [{ slug: f.slug, pack: packs[0].id, qty: 1 }]);
  }, [f.slug]);

  return (
    <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-poster text-5xl leading-none text-forest">{formatINR(price)}</span>
        <span className="text-lg text-ink-muted line-through">{formatINR(pack.mrp * qty)}</span>
        {off > 0 && (
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-cream ${t.solid}`}>
            {off}% off
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-ink-muted">MRP inclusive of all taxes</p>

      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">Pack size</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {packs.map((p) => (
            <label key={p.id} className={tile(p.id === packId && qty !== 2)}>
              <input
                type="radio"
                name="pack"
                value={p.id}
                checked={p.id === packId && qty !== 2}
                disabled={soldOut(f.slug, p.id)}
                onChange={() => {
                  setPackId(p.id);
                  setQty(1);
                }}
                className="sr-only"
              />
              <span className="block font-poster text-xl leading-none">{p.label}</span>
              <span className="mt-1 block text-xs font-semibold opacity-80">
                {soldOut(f.slug, p.id) ? "Sold out" : formatINR(p.price)}
              </span>
            </label>
          ))}
          {/* Pack of 2 = two jars of this flavour, so the 2-pack offer prices it. */}
          <label className={tile(qty === 2)}>
            <input type="radio" name="pack" value="pair" checked={qty === 2} disabled={soldOut(f.slug, packId)} onChange={() => setQty(2)} className="sr-only" />
            <span className="block font-poster text-xl leading-none">Pack of 2</span>
            <span className="mt-1 block text-xs font-semibold opacity-80">
              {soldOut(f.slug, packId) ? "Sold out" : `2 × ${pack.label} · ${formatINR(pairPrice)}`}
            </span>
          </label>
        </div>
      </fieldset>

      <QtyPicker qty={qty} onChange={setQty} />

      <dl className="mt-5 overflow-hidden rounded-2xl border border-forest/10 bg-cream/80 text-sm">
        <div className="grid grid-cols-2 divide-x divide-forest/10 border-b border-forest/10">
          <div className="p-4">
            <dt className="flex items-center gap-2 font-semibold text-forest">
              <Package aria-hidden="true" className="size-4 shrink-0 text-gold" /> Your pack
            </dt>
            <dd className="mt-1.5 text-ink-muted" aria-live="polite">
              {qty} × {pack.label} <span className="block text-xs">{f.short} flavour</span>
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
        </div>
        <div className="p-4">
          <dt className="flex items-center gap-2 font-semibold text-forest">
            <Sprout aria-hidden="true" className="size-4 shrink-0 text-gold" /> Ingredients
          </dt>
          <dd className="mt-1.5 leading-relaxed text-ink-muted">{productDetails[f.slug].ingredients}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <CartButtons slug={f.slug} name={f.name} pack={packId} qty={qty} large />
      </div>
      <Link href={routes.shipping} className="mt-3 inline-block text-xs text-ink-muted underline decoration-forest/25 underline-offset-4 hover:text-forest">
        Shipping & returns details
      </Link>
    </div>
  );
}
