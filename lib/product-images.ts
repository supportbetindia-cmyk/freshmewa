import pudina from "@/public/images/products/pudina-jar.webp";
import saltPepper from "@/public/images/products/salt-pepper-jar.webp";
import periPeri from "@/public/images/products/peri-peri-jar.webp";
import trioCombo from "@/public/images/combos/trio-makhana-combo.webp";
import saltPepperPeriPeriCombo from "@/public/images/combos/salt-pepper-peri-peri-combo.webp";
import periPeriPudinaCombo from "@/public/images/combos/peri-peri-pudina-combo.webp";
import pudinaSaltPepperCombo from "@/public/images/combos/pudina-salt-pepper-combo.webp";
import pudinaSaltPepperGift from "@/public/images/combos/pudina-salt-pepper-combo-gift.webp";

/** Jar image for a flavour, or the jars of a combo (by combo slug). Cut-outs on a transparent background. */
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

/** A combo's photos for its page gallery: the jars first, then any extra shot. */
export const comboPhotos = (slug: string) => (slug === "pudina-salt-pepper-combo" ? [pudinaSaltPepperCombo, pudinaSaltPepperGift] : [productImage(slug)]);
