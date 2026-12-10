import React from 'react';
import { Plus, Minus, Package } from 'lucide-react';
import type { CatalogSku } from '../engine/types';
import { formatInr } from '../engine/merchEngine';

interface BundleBuilderPanelProps {
  skus: CatalogSku[];
  quantities: Record<string, number>;
  onAdjustQty: (skuId: string, delta: number) => void;
  discountPct: number;
  onDiscountChange: (pct: number) => void;
}

export const BundleBuilderPanel: React.FC<BundleBuilderPanelProps> = ({
  skus,
  quantities,
  onAdjustQty,
  discountPct,
  onDiscountChange,
}) => {
  return (
    <section className="glass-atelier rounded-2xl border border-white/[0.08] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-white">
            Curated Bundle &amp; Promo Margin Builder
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-stone-400">Bundle Discount:</span>
          <input
            type="range"
            min={0}
            max={25}
            step={5}
            value={discountPct}
            onChange={(e) => onDiscountChange(Number(e.target.value))}
            aria-label="Bundle discount percentage"
            className="w-28 h-1.5 rounded-lg bg-stone-800 appearance-none cursor-pointer accent-amber-500"
          />
          <span className="font-mono tabular-nums text-xs font-semibold text-amber-300 w-9">
            {discountPct}%
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {skus.map((sku) => {
          const qty = quantities[sku.id] ?? 0;
          return (
            <div
              key={sku.id}
              className={`rounded-xl border p-3.5 transition-all flex items-center justify-between gap-3 ${
                qty > 0
                  ? 'border-amber-400/35 bg-amber-500/[0.05]'
                  : 'border-white/[0.06] bg-white/[0.02]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-semibold text-white truncate">
                    {sku.name}
                  </span>
                  <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-mono text-stone-300">
                    {sku.category}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-mono text-stone-400 tabular-nums">
                  {sku.skuCode} · MRP {formatInr(sku.mrpInr)} · COGS+Pack{' '}
                  {formatInr(sku.cogsInr + sku.fragilePackCostInr)}
                </p>
              </div>

              <div className="shrink-0 inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0B090A]/80 p-1">
                <button
                  type="button"
                  onClick={() => onAdjustQty(sku.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Remove ${sku.name}`}
                  className="h-7 w-7 rounded-lg flex items-center justify-center text-stone-300 hover:bg-white/[0.08] disabled:opacity-30 transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center font-mono tabular-nums text-xs font-semibold text-white">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => onAdjustQty(sku.id, 1)}
                  aria-label={`Add ${sku.name}`}
                  className="h-7 w-7 rounded-lg flex items-center justify-center text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
