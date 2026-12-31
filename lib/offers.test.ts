import assert from "node:assert/strict";
import { COMBO_PACK, offerDiscount, offPercent, packById, packOffers } from "./content.ts";

const line = (qty: number) => ({ slug: "pudina", pack: "75g", qty });
const online = (...qtys: number[]) => qtys.reduce((s, q) => s + q * packById("75g").price, 0) - offerDiscount(qtys.map(line), "online");

assert.equal(online(1), 239, "single pack: normal price");
assert.equal(online(2), 459);
assert.equal(online(1, 1), 459, "flavours can be mixed");
assert.equal(online(3), 649);
assert.equal(online(1, 2), 649);
assert.equal(online(1, 1, 1), 649);
assert.equal(online(4), 956, "no offer above three packs");
for (const q of [1, 2, 3, 4]) assert.equal(offerDiscount([line(q)], "cod"), 0, "offers are for online payment only");
assert.equal(offerDiscount([], "online"), 0);
assert.equal(offerDiscount([line(1), { slug: "pudina", pack: "other", qty: 1 }], "online"), 0, "offer is for 75 g packs only");

// Combos count as their jars, so they cost the same as picking the jars one by one.
const jar = packById("75g").price;
const combo = (slug: string, qty = 1) => ({ slug, pack: COMBO_PACK, qty });
assert.equal(2 * jar - offerDiscount([combo("peri-peri-pudina-combo")], "online"), 459, "2-jar combo = 2-pack offer");
assert.equal(3 * jar - offerDiscount([combo("trio-makhana-combo")], "online"), 649, "trio combo = 3-pack offer");
assert.equal(3 * jar - offerDiscount([combo("pudina-salt-pepper-combo"), line(1)], "online"), 649, "2-jar combo + a single = 3-pack offer");
assert.equal(offerDiscount([combo("trio-makhana-combo"), line(1)], "online"), 0, "4 jars: no offer");
assert.equal(offerDiscount([combo("trio-makhana-combo")], "cod"), 0, "combos: online only, like the offer");

console.log("offers: all checks passed");

// "% off" badges round to the nearest percent, and the offer bar must quote the same percentages.
const { mrp } = packById("75g");
assert.equal(offPercent(jar, mrp), 15, "single jar badge");
for (const o of packOffers) {
  const pct = offPercent(o.price ?? jar * o.qty, mrp * o.qty);
  // "15% + 8% Extra" counts as 23%.
  const quoted = [...`${o.title} ${o.detail}`.matchAll(/(\d+)%/g)].reduce((n, m) => n + Number(m[1]), 0);
  assert.equal(quoted, pct, `offer bar for ${o.qty} should add up to ${pct}%`);
}
assert.equal(offPercent(90, 100), 10, "exact 10% stays 10");
assert.equal(offPercent(100, 100), 0, "no discount");
