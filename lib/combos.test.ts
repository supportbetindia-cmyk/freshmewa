import assert from "node:assert/strict";
import { COMBO_PACK, combos, lineInfo, packs, priceFor } from "./content.ts";

const jar = packs[0];

// A single flavour line takes its own jar.
const single = lineInfo("pudina", jar.id)!;
assert.equal(single.combo, false);
assert.deepEqual(single.jars, [{ slug: "pudina", pack: jar.id }]);

// The trio costs three jars and takes one jar of each flavour.
const trio = lineInfo("trio-makhana-combo", COMBO_PACK)!;
assert.equal(trio.price, jar.price * 3);
assert.equal(priceFor(trio, "cod"), jar.cod * 3, "COD price for combos too");
assert.deepEqual(trio.jars.map((j) => j.slug).sort(), ["peri-peri", "pudina", "salt-pepper"]);
assert.match(trio.label, /Peri Peri \+ Pudina \+ Salt & Pepper/, "packing slip label lists the flavours");

// Every combo is made of flavours we sell, so stock can always be taken.
for (const c of combos) for (const j of lineInfo(c.slug, COMBO_PACK)!.jars) assert.ok(lineInfo(j.slug, j.pack), `${c.slug}: ${j.slug}`);

// Unknown products are rejected, including a combo slug with a normal pack or a flavour as a combo.
assert.equal(lineInfo("nope", jar.id), undefined);
assert.equal(lineInfo("trio-makhana-combo", jar.id), undefined);
assert.equal(lineInfo("pudina", COMBO_PACK), undefined);

console.log("combos: all checks passed");
