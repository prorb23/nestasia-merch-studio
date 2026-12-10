import React, { useState } from 'react';
import { Warehouse, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { InventoryHealthItem } from '../engine/types';

interface InventoryHealthPanelProps {
  items: InventoryHealthItem[];
}

export const InventoryHealthPanel: React.FC<InventoryHealthPanelProps> = ({
  items,
}) => {
  const [poDrafted, setPoDrafted] = useState<Record<string, boolean>>({});

  return (
    <section className="glass-atelier rounded-2xl border border-white/[0.08] p-5 space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Warehouse className="h-4 w-4 text-orange-400" />
          <h2 className="text-sm font-semibold text-white">
            Inventory Cover &amp; Stockout Radar
          </h2>
        </div>
        <span className="text-[11px] font-mono text-stone-400">30-day target</span>
      </div>

      <div className="space-y-2.5">
        {items.map(({ sku, daysOfCover, stockoutRisk, recommendedReorderUnits }) => {
          const isCritical = stockoutRisk === 'Critical (<10d)';
          const isWatch = stockoutRisk === 'Watch (10-20d)';
          const drafted = Boolean(poDrafted[sku.id]);

          return (
            <div
              key={sku.id}
              className="rounded-xl border border-white/[0.07] bg-[#0B090A]/75 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white truncate">
                  {sku.name}
                </span>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isCritical
                      ? 'bg-rose-500/20 text-rose-300'
                      : isWatch
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {isCritical ? (
                    <AlertTriangle className="h-3 w-3" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {daysOfCover}d cover
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-400 font-mono tabular-nums">
                <span>
                  Stock: {sku.stockUnits} · {sku.dailyVelocityUnits}/day
                </span>
                {recommendedReorderUnits > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPoDrafted((prev) => ({
                        ...prev,
                        [sku.id]: !prev[sku.id],
                      }))
                    }
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-sans font-semibold transition-colors ${
                      drafted
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-400/30 hover:bg-amber-500/25'
                    }`}
                  >
                    {drafted
                      ? `PO Drafted (${recommendedReorderUnits} u) ✓`
                      : `Draft PO +${recommendedReorderUnits} u`}
                  </button>
                ) : (
                  <span className="text-emerald-400">Stocked ✓</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
