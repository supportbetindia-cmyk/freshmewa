"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { formatINR, packOffers } from "@/lib/content";
import { ease } from "@/lib/motion";

const ROTATE_MS = 3000;

/**
 * Rotating pack offers under the navbar; hovering pauses them. Its height is `--offer-h` in globals.css.
 * With reduced motion on, MotionConfig in the layout drops the slide and the offers only fade.
 */
export default function OfferBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const offer = packOffers[index];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % packOffers.length), ROTATE_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      aria-label="Pack offers"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-(--offer-h) overflow-hidden bg-forest text-cream"
    >
      <AnimatePresence initial={false}>
        <m.p
          key={index}
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-x-3 whitespace-nowrap px-4 text-xs font-semibold leading-tight sm:flex-row sm:text-sm"
        >
          <span className="font-poster text-base font-normal tracking-[0.06em] text-gold-soft sm:text-lg">
            {offer.price ? `${offer.title} at ${formatINR(offer.price)}` : offer.title}
          </span>
          <span>
            {offer.price && <span className="max-sm:hidden">– </span>}
            {offer.detail}
          </span>
        </m.p>
      </AnimatePresence>
    </section>
  );
}
