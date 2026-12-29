import Image from "next/image";
import { productImage } from "@/lib/product-images";

export default function MakhanaPouch({
  flavour, sizes, priority = false, className = "",
}: {
  flavour?: { slug: string; name: string };
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={productImage(flavour?.slug)}
        alt={`Fresh Mewa ${flavour?.name ?? "Salt & Pepper Makhana"}${flavour && "flavours" in flavour ? "" : " jar"}`}
        sizes={sizes}
        quality={75}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="h-auto w-full drop-shadow-[0_26px_26px_rgba(30,52,24,0.25)]"
        draggable={false}
      />
    </div>
  );
}
