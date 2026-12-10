import React from 'react';
import { ShoppingBag, IndianRupee, Percent, Sparkles } from 'lucide-react';
import type { BundleEconomics } from '../engine/types';
import { formatInr } from '../engine/merchEngine';

interface MerchKpiStripProps {
  economics: BundleEconomics;
  freeGiftThresholdInr: number;
}

export const MerchKpiStrip: React.FC<MerchKpiStripProps> = ({
  economics,
  freeGiftThresholdInr,
}) => {
  const marginTone =
    economics.contributionMarginPct >= 45
      ? 'text-emerald-400'
      : economics.contributionMarginPct >= 30
      ? 'text-amber-300'
      : 'text-rose-400';

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div className="glass-atelier rounded-2xl border border-amber-400/25 p-4">
        <div className="flex items-center justify-between text-xs text-amber-300">
          <span>Bundle Selling Price</span>
          <ShoppingBag className="h-4 w-4 text-amber-400" />
        </div>
        <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
          {formatInr(economics.netSellingPriceInr)}
        </div>
        <p className="mt-1 text-[11px] text-stone-400 tabular-nums">
          {economics.totalUnits} SKU(s) · MRP {formatInr(economics.grossMrpInr)}
        </p>
      </div>

      <div className="glass-atelier rounded-2xl border border-white/[0.08] p-4">
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>Contribution Margin</span>
          <Percent className="h-4 w-4 text-emerald-400" />
        </div>
        <div className={`mt-2 text-2xl font-bold font-mono tabular-nums ${marginTone}`}>
          {economics.contributionMarginPct}%
        </div>
        <p className="mt-1 text-[11px] text-stone-400 tabular-nums">
          {formatInr(economics.contributionMarginInr)} net after COGS &amp; pack
        </p>
      </div>

      <div className="glass-atelier rounded-2xl border border-white/[0.08] p-4">
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>COGS + Fragile Pack + Ship</span>
          <IndianRupee className="h-4 w-4 text-orange-400" />
        </div>
        <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
          {formatInr(economics.totalCogsAndPackInr + economics.shippingCostInr)}
        </div>
        <p className="mt-1 text-[11px] text-stone-400 tabular-nums">
          Includes ₹{economics.shippingCostInr} courier + honeycomb wrap
        </p>
      </div>

      <div className="glass-atelier rounded-2xl border border-white/[0.08] p-4">
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>Complimentary Gift Box</span>
          <Sparkles className="h-4 w-4 text-amber-400" />
        </div>
        <div className="mt-2 text-lg font-bold text-white">
          {economics.unlockedFreeGiftBox ? (
            <span className="text-emerald-400">Unlocked ✓</span>
          ) : (
            <span className="font-mono tabular-nums text-amber-300">
              +{formatInr(economics.amountToGiftBoxInr)} away
            </span>
          )}
        </div>
        <p className="mt-1 text-[11px] text-stone-400 tabular-nums">
          Threshold: {formatInr(freeGiftThresholdInr)} AOV
        </p>
      </div>
    </section>
  );
};
