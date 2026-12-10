import React from 'react';
import { Gift } from 'lucide-react';
import type { CampaignId, MerchCampaign } from '../engine/types';

interface AtelierHeaderProps {
  campaigns: MerchCampaign[];
  selectedCampaignId: CampaignId;
  onSelectCampaign: (id: CampaignId) => void;
}

export const AtelierHeader: React.FC<AtelierHeaderProps> = ({
  campaigns,
  selectedCampaignId,
  onSelectCampaign,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0B090A]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-400 p-[1px] shadow-lg shadow-amber-500/20">
            <div className="h-full w-full rounded-[11px] bg-[#140F11] flex items-center justify-center">
              <Gift className="h-5 w-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                Nestasia Atelier
              </h1>
              <span className="inline-flex items-center rounded-full bg-amber-500/15 border border-amber-400/25 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                Omnichannel Merchandising
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 text-[11px] text-stone-400">
                Built for Nestasia
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Festive Gift-Box Margin Simulator, Fragile Pack Economics &amp; Stockout Radar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.08] p-1 self-start lg:self-auto">
          {campaigns.map((c) => {
            const active = c.id === selectedCampaignId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCampaign(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-semibold shadow-md shadow-amber-500/20'
                    : 'text-stone-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {c.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
