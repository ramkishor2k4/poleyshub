import type { AreaZone, BusinessCategory, BusinessStage, CategoryMeta } from '../types/domain';

export const SITE_CONFIG = {
  brandName: 'Poleys Hub',
  cityName: 'Hyderabad',
  cityShort: 'HYD',
  tagline: 'One roof for Hyderabad businesses, visitors & investors',
  staleDaysThreshold: 60,
  storageKey: 'poleys_hub_hyd_v1',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tech',
    label: 'Tech & Startups',
    shortLabel: 'Tech',
    color: '#2563EB',
    bgSoft: '#EFF6FF',
    ink: '#1D4ED8',
  },
  {
    id: 'food',
    label: 'Food & Hospitality',
    shortLabel: 'Food',
    color: '#D97706',
    bgSoft: '#FFFBEB',
    ink: '#B45309',
  },
  {
    id: 'retail',
    label: 'Retail & Consumer',
    shortLabel: 'Retail',
    color: '#0D9488',
    bgSoft: '#F0FDFA',
    ink: '#0F766E',
  },
  {
    id: 'wellness',
    label: 'Health & Wellness',
    shortLabel: 'Wellness',
    color: '#E11D48',
    bgSoft: '#FFF1F2',
    ink: '#BE123C',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing & B2B',
    shortLabel: 'B2B / Mfg',
    color: '#475569',
    bgSoft: '#F1F5F9',
    ink: '#334155',
  },
  {
    id: 'services',
    label: 'Creative & Services',
    shortLabel: 'Services',
    color: '#7C3AED',
    bgSoft: '#F5F3FF',
    ink: '#6D28D9',
  },
];

export const CATEGORY_MAP: Record<BusinessCategory, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<BusinessCategory, CategoryMeta>;

export const STAGE_LABELS: Record<BusinessStage, string> = {
  idea: 'Pre-Seed / Idea',
  early_revenue: 'Early Revenue',
  growth: 'Growth Stage',
  profitable: 'Profitable',
};

// 6 Hyderabad zones for area-wise discovery & insights.
export const HYD_ZONES: AreaZone[] = [
  {
    id: 'gachibowli',
    name: 'Gachibowli & Financial Dist',
    shortName: 'Gachibowli',
    subtitle: 'Enterprise campuses, deep-tech & modern retail',
    landmark: 'Financial District',
    tint: '#DCECE8',
  },
  {
    id: 'hitec',
    name: 'HITEC City & Madhapur',
    shortName: 'HITEC City',
    subtitle: 'Startup corridor, SaaS, cafes & co-working hubs',
    landmark: 'Cyber Towers',
    tint: '#DAE6F2',
  },
  {
    id: 'jubilee',
    name: 'Banjara & Jubilee Hills',
    shortName: 'Jubilee Hills',
    subtitle: 'Flagship dining, boutiques, studios & wellness',
    landmark: 'KBR Park',
    tint: '#F0E6D6',
  },
  {
    id: 'secunderabad',
    name: 'Begumpet & Secunderabad',
    shortName: 'Secunderabad',
    subtitle: 'Commercial trade, heritage markets & logistics',
    landmark: 'Tank Bund / Paradise',
    tint: '#E7E2F0',
  },
  {
    id: 'charminar',
    name: 'Old City & Charminar',
    shortName: 'Old City',
    subtitle: 'Iconic culinary heritage, textiles & wholesale bazaars',
    landmark: 'Charminar',
    tint: '#F2DFDE',
  },
  {
    id: 'uppal',
    name: 'Uppal & Nacharam',
    shortName: 'Uppal / East',
    subtitle: 'Pharma, manufacturing, warehousing & B2B industrial',
    landmark: 'IDA Nacharam',
    tint: '#E0E8E2',
  },
];

export const ZONE_MAP: Record<string, AreaZone> = Object.fromEntries(
  HYD_ZONES.map((z) => [z.id, z])
);

export function formatINR(amount: number): string {
  if (!amount || amount <= 0) return '—';
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }
  if (amount >= 100000) {
    const lk = amount / 100000;
    return `₹${Number.isInteger(lk) ? lk : lk.toFixed(1).replace(/\.0$/, '')}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function daysSince(isoDate: string): number {
  const then = new Date(isoDate).getTime();
  const now = new Date('2026-12-23T00:00:00Z').getTime();
  return Math.max(0, Math.floor((now - then) / (1000 * 60 * 60 * 24)));
}

export function formatShortDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function isStale(isoDate: string): boolean {
  return daysSince(isoDate) > SITE_CONFIG.staleDaysThreshold;
}
