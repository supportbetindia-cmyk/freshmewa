"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";

/** Main photo with thumbnails underneath. All combo photos are square. */
export default function ComboGallery({ photos, alt }: { photos: StaticImageData[]; alt: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-[2rem] bg-white ring-1 ring-forest/10">
        <Image
          key={active}
          src={photos[active]}
          alt={alt}
          priority={active === 0}
          sizes="(min-width: 1024px) 38rem, 100vw"
          className="aspect-square w-full object-contain p-4 sm:p-6"
        />
      </div>
      {photos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" role="group" aria-label="Combo images">
          {photos.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${photos.length}`}
              aria-pressed={active === i}
              className={`relative aspect-square overflow-hidden rounded-2xl ring-2 transition-shadow duration-300 ${active === i ? "ring-forest" : "ring-transparent hover:ring-forest/20"}`}
            >
              <Image src={p} alt="" fill sizes="(min-width: 1024px) 9rem, 22vw" className="bg-white object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
