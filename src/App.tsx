import { useMemo, useState } from 'react';
import { CATALOG_SKUS, MERCH_CAMPAIGNS } from './data/catalogSkus';
import {
  evaluateBundleEconomics,
  evaluateInventoryHealth,
} from './engine/merchEngine';
import type { CampaignId } from './engine/types';
import { AtelierHeader } from './components/AtelierHeader';
import { MerchKpiStrip } from './components/MerchKpiStrip';
import { BundleBuilderPanel } from './components/BundleBuilderPanel';
import { InventoryHealthPanel } from './components/InventoryHealthPanel';

export function App() {
  const [selectedCampaignId, setSelectedCampaignId] = useState<CampaignId>(
    MERCH_CAMPAIGNS[0].id
  );
  const [quantities, setQuantities] = useState<Record<string, number>>(
    MERCH_CAMPAIGNS[0].defaultBundleQty
  );
  const [discountPct, setDiscountPct] = useState<number>(10);

  const activeCampaign = useMemo(
    () =>
      MERCH_CAMPAIGNS.find((c) => c.id === selectedCampaignId) ??
      MERCH_CAMPAIGNS[0],
    [selectedCampaignId]
  );

  const campaignSkus = useMemo(
    () => CATALOG_SKUS.filter((s) => s.campaignId === selectedCampaignId),
    [selectedCampaignId]
  );

  const economics = useMemo(
    () =>
      evaluateBundleEconomics(
        campaignSkus,
        quantities,
        discountPct,
        activeCampaign.freeGiftThresholdInr
      ),
    [campaignSkus, quantities, discountPct, activeCampaign.freeGiftThresholdInr]
  );

  const inventoryHealth = useMemo(
    () => evaluateInventoryHealth(campaignSkus),
    [campaignSkus]
  );

  const handleSelectCampaign = (id: CampaignId) => {
    const next = MERCH_CAMPAIGNS.find((c) => c.id === id) ?? MERCH_CAMPAIGNS[0];
    setSelectedCampaignId(next.id);
    setQuantities({ ...next.defaultBundleQty });
  };

  const handleAdjustQty = (skuId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [skuId]: Math.max(0, (prev[skuId] ?? 0) + delta),
    }));
  };

  return (
    <div className="min-h-screen bg-[#0B090A] text-stone-100 flex flex-col relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-40 h-96 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_65%)]"
      />

      <AtelierHeader
        campaigns={MERCH_CAMPAIGNS}
        selectedCampaignId={selectedCampaignId}
        onSelectCampaign={handleSelectCampaign}
      />

      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="glass-atelier rounded-2xl border border-white/[0.08] px-5 py-3.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
            Active Merchandising Campaign
          </span>
          <h2 className="text-sm sm:text-base font-semibold text-white">
            {activeCampaign.title}
          </h2>
        </div>

        <MerchKpiStrip
          economics={economics}
          freeGiftThresholdInr={activeCampaign.freeGiftThresholdInr}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <BundleBuilderPanel
              skus={campaignSkus}
              quantities={quantities}
              onAdjustQty={handleAdjustQty}
              discountPct={discountPct}
              onDiscountChange={setDiscountPct}
            />
          </div>
          <div className="lg:col-span-5">
            <InventoryHealthPanel items={inventoryHealth} />
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-4 text-center text-xs text-stone-500">
        Nestasia Atelier · Omnichannel Merchandising &amp; Bundle Optimizer built for{' '}
        <a
          href="https://nestasia.in"
          target="_blank"
          rel="noreferrer"
          className="text-amber-400 hover:underline"
        >
          Nestasia
        </a>
      </footer>
    </div>
  );
}

export default App;
