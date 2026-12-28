"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/orders";

/** "Quantity  − 1 +" stepper used by the product and combo buy boxes. */
export default function QtyPicker({ qty, onChange }: { qty: number; onChange: (qty: number) => void }) {
  return (
    <div className="mt-5 flex items-center gap-4">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">Quantity</span>
      <div className="flex items-center rounded-full border border-forest/15 bg-cream">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, qty - 1))}
          disabled={qty <= 1}
          aria-label="Decrease quantity"
          className="grid size-10 place-items-center rounded-full text-forest hover:bg-forest/5 disabled:opacity-30"
        >
          <Minus className="size-4" />
        </button>
        <span className="w-10 text-center font-semibold tabular-nums text-forest" aria-live="polite">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(MAX_QTY, qty + 1))}
          aria-label="Increase quantity"
          className="grid size-10 place-items-center rounded-full text-forest hover:bg-forest/5"
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}
