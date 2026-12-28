import Link from "next/link";
import Image from "next/image";
import { COMBO_PACK, comboPath, formatINR, offerDiscount, tones, type Combo } from "@/lib/content";
import { comboPhotos } from "@/lib/product-images";
import CartButtons from "./CartButtons";
import Reveal from "./ui/Reveal";

export default function ComboCard({ combo: c, index = 0, className = "" }: { combo: Combo; index?: number; className?: string }) {
  const price = c.price - offerDiscount([{ slug: c.slug, pack: COMBO_PACK, qty: 1 }], "online"); // online price, like the product cards
  return (
    <Reveal
      delay={index * 0.08}
      className={`group flex flex-col overflow-hidden rounded-[2rem] bg-white/70 ring-1 ring-forest/10 transition-[translate,box-shadow] duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-30px_rgba(30,52,24,0.5)] ${className}`}
    >
      <Link href={comboPath(c.slug)} className="block aspect-square overflow-hidden bg-white" tabIndex={-1} aria-hidden>
        <Image
          src={comboPhotos(c.slug)[0]}
          alt=""
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 86vw"
          className="size-full object-cover transition-transform duration-700 ease-premium motion-safe:group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Combo · {c.flavours.length} jars</p>
        <h3 className="mt-1 font-poster text-2xl uppercase leading-tight text-forest">
          <Link href={comboPath(c.slug)} className="hover:underline">{c.name}</Link>
        </h3>
        <p className="mt-1 font-display italic text-gold">{c.tagline}</p>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="font-poster text-3xl leading-none text-forest">{formatINR(price)}</span>
          {c.mrp > price && (
            <>
              <span className="text-sm text-ink-muted line-through">{formatINR(c.mrp)}</span>
              <span className={`ml-auto self-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-cream ${tones[c.tone].solid}`}>
                Save {Math.round((1 - price / c.mrp) * 100)}%
              </span>
            </>
          )}
        </p>
        <div className="mt-auto pt-4">
          <CartButtons slug={c.slug} name={c.name} pack={COMBO_PACK} />
        </div>
      </div>
    </Reveal>
  );
}
