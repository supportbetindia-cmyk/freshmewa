import assert from "node:assert/strict";
import { offerDiscount, packById } from "./content.ts";

const line = (qty: number) => ({ pack: "75g", qty });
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
assert.equal(offerDiscount([line(1), { pack: "other", qty: 1 }], "online"), 0, "offer is for 75 g packs only");

console.log("offers: all checks passed");
