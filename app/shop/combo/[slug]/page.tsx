import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Leaf, PackageCheck, Truck } from "lucide-react";
import FlavourCard from "@/components/FlavourCard";
import JsonLd from "@/components/JsonLd";
import ComboBuyBox from "@/components/product/ComboBuyBox";
import ComboGallery from "@/components/product/ComboGallery";
import Reveal from "@/components/ui/Reveal";
import { comboPath, combos, flavours, packs, pageMeta, productDetails, productPath, routes, siteUrl, tones } from "@/lib/content";
import { comboPhotos } from "@/lib/product-images";

const bySlug = (slug: string) => combos.find((c) => c.slug === slug);

export function generateStaticParams() {
  return combos.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/shop/combo/[slug]">): Promise<Metadata> {
  const c = bySlug((await params).slug);
  if (!c) return {};
  const meta = pageMeta({ title: `${c.name} | Roasted Makhana Combo – Fresh Mewa`, description: c.description }, comboPath(c.slug));
  return { ...meta, openGraph: { ...meta.openGraph, images: comboPhotos(c.slug)[0].src } };
}

export default async function ComboPage({ params }: PageProps<"/shop/combo/[slug]">) {
  const c = bySlug((await params).slug);
  if (!c) notFound();
  const t = tones[c.tone];
  const inside = c.flavours.map((s) => flavours.find((f) => f.slug === s)!);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: c.name,
    image: comboPhotos(c.slug).map((p) => siteUrl + p.src),
    description: c.description,
    brand: { "@type": "Brand", name: "Fresh Mewa" },
    offers: { "@type": "Offer", price: c.price, priceCurrency: "INR", url: siteUrl + comboPath(c.slug) },
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      <section className="pb-12 pt-24 lg:pb-16 lg:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-sm text-ink-muted">
            <Link href={routes.shop} className="hover:text-forest">Shop</Link>
            <ChevronRight className="size-3.5" />
            <Link href={`${routes.shop}#combos`} className="hover:text-forest">Combos</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page" className="font-semibold text-forest">{c.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
            <ComboGallery photos={comboPhotos(c.slug)} alt={`${c.name}: ${inside.map((f) => f.name).join(", ")} jars`} />

            <div>
              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest ${t.soft}`}>
                <span className={`size-2 rounded-full ${t.solid}`} />
                Combo · {c.flavours.length} jars
              </span>
              <h1 className="mt-3 font-poster text-[clamp(2.6rem,5vw,4.4rem)] font-normal uppercase leading-[0.9] text-forest">{c.name}</h1>
              <p className={`mt-3 font-display text-2xl italic ${t.text}`}>{c.tagline}</p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">{c.description}</p>

              <div className="mt-6">
                <ComboBuyBox combo={c} />
              </div>

              <ul className="mt-5 grid gap-2 text-sm text-ink sm:grid-cols-3">
                <li className="flex items-center gap-2"><Leaf className="size-4 text-pista" /> Roasted for the Right Crunch</li>
                <li className="flex items-center gap-2"><PackageCheck className="size-4 text-pista" /> Packed to preserve freshness</li>
                <li className="flex items-center gap-2"><Truck className="size-4 text-pista" /> Delivered to your doorstep</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="poster-h2 text-forest">What&apos;s Inside</h2>
          </Reveal>
          <div className={`mt-8 grid gap-4 ${inside.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {inside.map((f, i) => (
              <Reveal key={f.slug} delay={i * 0.06} className="flex flex-col rounded-[1.5rem] bg-cream p-6 text-[0.95rem] leading-relaxed text-ink-muted">
                <span className={`mb-2 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest ${tones[f.tone].soft}`}>
                  <span className={`size-2 rounded-full ${tones[f.tone].solid}`} /> 1 × {packs[0].label}
                </span>
                <h3 className="font-poster text-2xl uppercase text-forest">{f.name}</h3>
                <p className="mt-1">{f.tagline}</p>
                <p className="mt-3"><span className="font-semibold text-forest">Ingredients:</span> {productDetails[f.slug].ingredients}</p>
                <Link href={productPath(f.slug)} className="mt-auto pt-4 font-semibold text-forest underline underline-offset-4">View {f.short} details</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="poster-h2 text-forest">More Combos</h2>
          </Reveal>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-8 lg:gap-5">
          {combos
            .filter((x) => x.slug !== c.slug)
            .map((x, i) => (
              <FlavourCard
                key={x.slug}
                flavour={x}
                index={i}
                tagline={x.tagline}
                description={x.description}
                cta="View Combo"
                href={comboPath(x.slug)}
                shop
                className="w-[86%] shrink-0 snap-center sm:w-auto"
              />
            ))}
        </div>
      </section>
    </main>
  );
}
