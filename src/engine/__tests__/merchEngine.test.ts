import { describe, expect, it } from 'vitest';
import { CATALOG_SKUS, MERCH_CAMPAIGNS } from '../../data/catalogSkus';
import {
  evaluateBundleEconomics,
  evaluateInventoryHealth,
  formatInr,
} from '../merchEngine';

describe('merchEngine', () => {
  const diwaliCampaign = MERCH_CAMPAIGNS[0];
  const diwaliSkus = CATALOG_SKUS.filter((s) => s.campaignId === 'diwali-gifting');

  it('computes positive contribution margin and gift-box unlock for default Diwali bundle', () => {
    const econ = evaluateBundleEconomics(
      diwaliSkus,
      diwaliCampaign.defaultBundleQty,
      10,
      diwaliCampaign.freeGiftThresholdInr
    );
    expect(econ.totalUnits).toBe(3);
    expect(econ.netSellingPriceInr).toBeGreaterThan(0);
    expect(econ.contributionMarginInr).toBeGreaterThan(0);
    expect(econ.unlockedFreeGiftBox).toBe(true);
  });

  it('identifies critical stockout risks (<10d cover) and reorder quantities', () => {
    const health = evaluateInventoryHealth(diwaliSkus);
    const critical = health.filter((h) => h.stockoutRisk === 'Critical (<10d)');
    expect(critical.length).toBeGreaterThanOrEqual(2);
    expect(critical[0].recommendedReorderUnits).toBeGreaterThan(0);
  });

  it('formats INR cleanly', () => {
    expect(formatInr(2499)).toBe('₹2,499');
  });
});
