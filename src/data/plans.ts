import { BRANDS, type BrandRecord } from './brands';

export interface StructuredPlanRow {
  brandOrder: number;
  brandSlug: string;
  brandName: string;
  featured: boolean;
  planName: string;
  price: string;
  billingCycle: '月付' | '年付' | '一次性';
  trafficAmount: string;
  trafficCycle: string;
  multiplier: string;
  planLimit: string;
  verifyStatus: '已核验' | '部分待核验';
}

export function getStructuredPlanRows(
  brands: BrandRecord[] = BRANDS,
  showAllPlans = false
): StructuredPlanRow[] {
  const rows: StructuredPlanRow[] = [];

  for (const b of brands) {
    const plansToUse = showAllPlans ? b.plans : b.plans.slice(0, 1);
    const shortMult = b.multiplier.includes('1x') ? '1x 统一' : '见官网标注';

    for (const p of plansToUse) {
      const hasExactTraffic = !p.traffic.includes('以官网');

      if (p.monthly && p.monthly !== '—' && p.monthly !== '暂未公开') {
        rows.push({
          brandOrder: b.order,
          brandSlug: b.slug,
          brandName: b.name,
          featured: b.featured,
          planName: p.name,
          price: p.monthly,
          billingCycle: '月付',
          trafficAmount: p.traffic,
          trafficCycle: '按月重置',
          multiplier: shortMult,
          planLimit: b.deviceLimit,
          verifyStatus: hasExactTraffic ? '已核验' : '部分待核验',
        });
      }

      if (showAllPlans && p.annual && p.annual !== '—' && !p.annual.includes('以官网') && !p.annual.includes('暂未')) {
        rows.push({
          brandOrder: b.order,
          brandSlug: b.slug,
          brandName: b.name,
          featured: b.featured,
          planName: `${p.name}（年付）`,
          price: p.annual,
          billingCycle: '年付',
          trafficAmount: p.traffic,
          trafficCycle: '按月重置（年付周期）',
          multiplier: shortMult,
          planLimit: b.deviceLimit,
          verifyStatus: hasExactTraffic ? '已核验' : '部分待核验',
        });
      }

      if (showAllPlans && p.oneTime && p.oneTime !== '—' && !p.oneTime.includes('以官网') && !p.oneTime.includes('暂未')) {
        rows.push({
          brandOrder: b.order,
          brandSlug: b.slug,
          brandName: b.name,
          featured: b.featured,
          planName: p.name,
          price: p.oneTime,
          billingCycle: '一次性',
          trafficAmount: p.traffic,
          trafficCycle: '不限时（不按月清零）',
          multiplier: shortMult,
          planLimit: b.deviceLimit,
          verifyStatus: hasExactTraffic ? '已核验' : '部分待核验',
        });
      }
    }
  }

  return rows;
}
