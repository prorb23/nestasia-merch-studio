import type {
  BundleEconomics,
  CatalogSku,
  InventoryHealthItem,
} from './types';

const FLAT_SHIPPING_INR = 140;

/**
 * Computes unit economics & contribution margin for a curated D2C bundle,
 * including fragile-ceramic honeycomb packaging & shipping cost.
 */
export function evaluateBundleEconomics(
  skus: CatalogSku[],
  quantities: Record<string, number>,
  discountPct: number,
  freeGiftThresholdInr: number
): BundleEconomics {
  let totalUnits = 0;
  let grossMrpInr = 0;
  let totalCogsAndPackInr = 0;

  for (const sku of skus) {
    const qty = Math.max(0, Math.floor(quantities[sku.id] ?? 0));
    if (qty === 0) continue;
    totalUnits += qty;
    grossMrpInr += sku.mrpInr * qty;
    totalCogsAndPackInr += (sku.cogsInr + sku.fragilePackCostInr) * qty;
  }

  const safeDiscount = Math.max(0, Math.min(35, discountPct));
  const discountAmountInr = Math.round((grossMrpInr * safeDiscount) / 100);
  const netSellingPriceInr = Math.max(0, grossMrpInr - discountAmountInr);
  const shippingCostInr = totalUnits > 0 ? FLAT_SHIPPING_INR : 0;

  const contributionMarginInr =
    netSellingPriceInr - totalCogsAndPackInr - shippingCostInr;
  const contributionMarginPct =
    netSellingPriceInr > 0
      ? Math.round((contributionMarginInr / netSellingPriceInr) * 100)
      : 0;

  const unlockedFreeGiftBox = netSellingPriceInr >= freeGiftThresholdInr;
  const amountToGiftBoxInr = Math.max(
    0,
    freeGiftThresholdInr - netSellingPriceInr
  );

  return {
    totalUnits,
    grossMrpInr,
    discountPct: safeDiscount,
    discountAmountInr,
    netSellingPriceInr,
    totalCogsAndPackInr,
    shippingCostInr,
    contributionMarginInr,
    contributionMarginPct,
    unlockedFreeGiftBox,
    amountToGiftBoxInr,
  };
}

/**
 * Computes Days-of-Cover (DoC) and reorder PO quantity targeting 30 days of stock.
 */
export function evaluateInventoryHealth(
  skus: CatalogSku[]
): InventoryHealthItem[] {
  return skus.map((sku) => {
    const daysOfCover =
      sku.dailyVelocityUnits > 0
        ? Math.floor(sku.stockUnits / sku.dailyVelocityUnits)
        : 99;

    const stockoutRisk: InventoryHealthItem['stockoutRisk'] =
      daysOfCover < 10
        ? 'Critical (<10d)'
        : daysOfCover <= 20
        ? 'Watch (10-20d)'
        : 'Healthy';

    const target30d = sku.dailyVelocityUnits * 30;
    const recommendedReorderUnits = Math.max(0, target30d - sku.stockUnits);

    return {
      sku,
      daysOfCover,
      stockoutRisk,
      recommendedReorderUnits,
    };
  });
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
