import "server-only";
import { and, eq, gte, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/users";
import { flavours, lineInfo, packs } from "@/lib/content";
import { db } from ".";
import { inventory } from "./schema";

export const LOW_STOCK = 10;

export const skuOf = (slug: string, pack: string) => `${slug}:${pack}`;
export const allSkus = () => flavours.flatMap((f) => packs.map((p) => skuOf(f.slug, p.id)));

type Line = { sku: string; qty: number };

/**
 * The stock an order takes: each line's jars (a combo is one jar of each of its flavours), with the same sku added up.
 * A line we no longer sell (an old order) falls back to its own sku.
 */
export function stockLinesFor(items: { slug: string; pack: string; qty: number }[]): Line[] {
  const qty = new Map<string, number>();
  for (const i of items) {
    for (const j of lineInfo(i.slug, i.pack)?.jars ?? [{ slug: i.slug, pack: i.pack }]) {
      const sku = skuOf(j.slug, j.pack);
      qty.set(sku, (qty.get(sku) ?? 0) + i.qty);
    }
  }
  return [...qty].map(([sku, n]) => ({ sku, qty: n }));
}

/** Public, for the storefront: sku → packs left. */
export async function getStock() {
  const rows = await db.select().from(inventory);
  return Object.fromEntries(rows.map((r) => [r.sku, r.quantity]));
}

/** Admin list: creates a row (at 0) for any product that doesn't have one yet. */
export async function listStock() {
  await requireAdmin();
  const have = await getStock();
  const missing = allSkus().filter((sku) => !(sku in have));
  if (missing.length === 0) return have; // normal case: one query, no write
  await db.insert(inventory).values(missing.map((sku) => ({ sku, quantity: 0 }))).onConflictDoNothing();
  return getStock();
}

export async function setStock(sku: string, quantity: number) {
  await requireAdmin();
  await db
    .insert(inventory)
    .values({ sku, quantity, updatedAt: new Date() })
    .onConflictDoUpdate({ target: inventory.sku, set: { quantity, updatedAt: new Date() } });
}

/** Takes the packs for every line, or none. Returns the sku that ran short, or null when all were taken. */
export async function takeStock(lines: Line[]): Promise<string | null> {
  const taken: Line[] = [];
  let short: string | null = null;
  try {
    for (const line of lines) {
      // Only decrements when enough is left, so two orders can't both take the last pack.
      const [row] = await db
        .update(inventory)
        .set({ quantity: sql`${inventory.quantity} - ${line.qty}`, updatedAt: new Date() })
        .where(and(eq(inventory.sku, line.sku), gte(inventory.quantity, line.qty)))
        .returning({ sku: inventory.sku });
      if (!row) {
        short = line.sku;
        break;
      }
      taken.push(line);
    }
  } catch (err) {
    // A database error mid-way must not leave the lines already taken missing from stock.
    await giveBack(taken);
    throw err;
  }
  if (short) await giveBack(taken);
  return short;
}

export async function giveBack(lines: Line[]) {
  for (const line of lines) {
    await db
      .update(inventory)
      .set({ quantity: sql`${inventory.quantity} + ${line.qty}`, updatedAt: new Date() })
      .where(eq(inventory.sku, line.sku));
  }
}
