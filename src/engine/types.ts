export type CampaignId = 'diwali-gifting' | 'kitchen-refresh' | 'omnichannel-drop';

export type SkuCategory = 'Dining' | 'Decor' | 'Kitchen' | 'Soft Furnishings';

export interface CatalogSku {
  id: string;
  campaignId: CampaignId;
  skuCode: string;
  name: string;
  category: SkuCategory;
  mrpInr: number;
  cogsInr: number;
  fragilePackCostInr: number;
  stockUnits: number;
  dailyVelocityUnits: number;
}

export interface MerchCampaign {
  id: CampaignId;
  shortLabel: string;
  title: string;
  freeGiftThresholdInr: number;
  defaultBundleQty: Record<string, number>;
}

export interface BundleEconomics {
  totalUnits: number;
  grossMrpInr: number;
  discountPct: number;
  discountAmountInr: number;
  netSellingPriceInr: number;
  totalCogsAndPackInr: number;
  shippingCostInr: number;
  contributionMarginInr: number;
  contributionMarginPct: number;
  unlockedFreeGiftBox: boolean;
  amountToGiftBoxInr: number;
}

export interface InventoryHealthItem {
  sku: CatalogSku;
  daysOfCover: number;
  stockoutRisk: 'Critical (<10d)' | 'Watch (10-20d)' | 'Healthy';
  recommendedReorderUnits: number;
}
