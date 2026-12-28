import pudina from "@/public/images/products/pudina-jar.webp";
import saltPepper from "@/public/images/products/salt-pepper-jar.webp";
import periPeri from "@/public/images/products/peri-peri-jar.webp";
import trioCombo from "@/public/images/combos/trio-makhana-combo.webp";
import saltPepperPeriPeriCombo from "@/public/images/combos/salt-pepper-peri-peri-combo.webp";
import periPeriPudinaCombo from "@/public/images/combos/peri-peri-pudina-combo.webp";
import pudinaSaltPepperCombo from "@/public/images/combos/pudina-salt-pepper-combo.webp";
import trioPack from "@/public/images/combos/trio-makhana-combo-pack.webp";
import trioScene from "@/public/images/combos/trio-makhana-combo-scene.webp";
import saltPepperPeriPeriPack from "@/public/images/combos/salt-pepper-peri-peri-combo-pack.webp";
import periPeriPudinaPack from "@/public/images/combos/peri-peri-pudina-combo-pack.webp";
import pudinaSaltPepperPack from "@/public/images/combos/pudina-salt-pepper-combo-pack.webp";
import type { StaticImageData } from "next/image";

/** Jar image for a flavour, or the plain white-background jars for a combo (by combo slug). Used for small cart thumbnails. */
export function productImage(slug?: string) {
  switch (slug) {
    case "pudina": return pudina;
    case "peri-peri": return periPeri;
    case "trio-makhana-combo": return trioCombo;
    case "salt-pepper-peri-peri-combo": return saltPepperPeriPeriCombo;
    case "peri-peri-pudina-combo": return periPeriPudinaCombo;
    case "pudina-salt-pepper-combo": return pudinaSaltPepperCombo;
    default: return saltPepper;
  }
}

const comboScenes: Record<string, StaticImageData[]> = {
  "trio-makhana-combo": [trioPack, trioScene],
  "salt-pepper-peri-peri-combo": [saltPepperPeriPeriPack],
  "peri-peri-pudina-combo": [periPeriPudinaPack],
  "pudina-salt-pepper-combo": [pudinaSaltPepperPack],
};

/** A combo's photos for its page and card: the "Combo Pack" photo first, then any extra scene, then the plain jars. */
export const comboPhotos = (slug: string) => [...(comboScenes[slug] ?? []), productImage(slug)];
