import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BadgeCheck,
  Building,
  FileText,
  Filter,
  IndianRupee,
  MapPin,
  RotateCcw,
  Star,
  TrendingUp,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP, HYD_ZONES, formatINR } from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';

export const AreaInsights: React.FC = () => {
  const {
    mode,
    publishedBusinesses,
    filteredBusinesses,
    filters,
    setFilters,
    resetFilters,
  } = useDirectory();

  const isInvestor = mode === 'investor';

  // Counts per zone (based on all published businesses for pill badges)
  const zoneCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const z of HYD_ZONES) map[z.id] = 0;
    for (const b of publishedBusinesses) {
      map[b.areaId] = (map[b.areaId] ?? 0) + 1;
    }
    return map;
  }, [publishedBusinesses]);

  // KPI metrics driven by filtered dataset
  const stats = useMemo(() => {
    const total = filteredBusinesses.length;
    const verifiedCount = filteredBusinesses.filter((b) => b.verified).length;
    const avgRating = total
      ? (filteredBusinesses.reduce((acc, b) => acc + b.rating, 0) / total).toFixed(1)
      : '—';
    const areasCovered = new Set(filteredBusinesses.map((b) => b.areaId)).size;

    const raisingList = filteredBusinesses.filter((b) => b.seekingInvestment);
    const totalCapital = raisingList.reduce((acc, b) => acc + b.fundingAsk, 0);
    const avgGrowth = total
      ? Math.round(filteredBusinesses.reduce((acc, b) => acc + b.yoyGrowthPct, 0) / total)
      : 0;
    const decksReady = raisingList.filter((b) => b.hasPitchDeck).length;

    return {
      total,
      verifiedCount,
      avgRating,
      areasCovered,
      raisingCount: raisingList.length,
      totalCapital,
      avgGrowth,
      decksReady,
    };
  }, [filteredBusinesses]);

  // Category Mix chart (Donut)
  const categoryData = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      id: cat.id,
      name: cat.shortLabel,
      fullName: cat.label,
      color: cat.color,
      value: filteredBusinesses.filter((b) => b.category === cat.id).length,
    })).filter((d) => d.value > 0);
  }, [filteredBusinesses]);

  // Zone Comparison chart (Bar)
  const zoneChartData = useMemo(() => {
    return HYD_ZONES.map((z) => {
      const inZone = publishedBusinesses.filter((b) => {
        if (b.areaId !== z.id) return false;
        if (filters.category !== 'all' && b.category !== filters.category) return false;
        if (filters.verifiedOnly && !b.verified) return false;
        if (filters.seekingOnly && !b.seekingInvestment) return false;
        return true;
      });
      const capitalCr = Number(
        (inZone.filter((b) => b.seekingInvestment).reduce((s, b) => s + b.fundingAsk, 0) / 10000000).toFixed(2)
      );
      return {
        id: z.id,
        name: z.shortName,
        listings: inZone.length,
        capitalCr,
        deals: inZone.filter((b) => b.seekingInvestment).length,
      };
    });
  }, [publishedBusinesses, filters.category, filters.verifiedOnly, filters.seekingOnly]);

  const hasActiveFilters =
    filters.areaId !== 'all' ||
    filters.category !== 'all' ||
    filters.search.trim() !== '' ||
    filters.verifiedOnly ||
    filters.seekingOnly;

  const activeZone = filters.areaId !== 'all' ? HYD_ZONES.find((z) => z.id === filters.areaId) : null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-4 sm:px-6 lg:px-8">
      {/* Mode-aware Header Row */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-3 py-1 text-xs font-semibold text-[#52525B]">
            <span
              className="h-2 w-2 rounded-full mode-transition"
              style={{ backgroundColor: 'var(--mode-accent)' }}
            />
            {isInvestor ? 'Investor Intelligence View' : 'Local Discovery View'}
            <span className="text-[#D6D3CB]">•</span>
            <span className="text-[#71717A]">Hyderabad Sample Directory (Editable)</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
            {activeZone
              ? activeZone.name
              : isInvestor
              ? 'Investment-ready ventures across Hyderabad'
              : 'Explore standout businesses across Hyderabad'}
          </h1>
          <p className="mt-1 text-sm text-[#52525B]">
            {activeZone
              ? activeZone.subtitle
              : isInvestor
              ? 'Compare traction, capital sought, and pitch readiness by neighborhood before connecting directly with founders.'
              : 'Browse verified cafés, retailers, clinics, startups, and B2B hubs neighborhood by neighborhood.'}
          </p>
        </div>

        {/* Secondary filter switches */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, verifiedOnly: !prev.verifiedOnly }))}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              filters.verifiedOnly
                ? 'border-[#0F766E] bg-[#E6F4F1] text-[#0B524C]'
                : 'border-[#E6E4DD] bg-white text-[#52525B] hover:bg-[#F0EFE9]'
            }`}
          >
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified only
          </button>

          {isInvestor && (
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, seekingOnly: !prev.seekingOnly }))}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filters.seekingOnly
                  ? 'border-[#B45309] bg-[#FEF3C7] text-[#78350F]'
                  : 'border-[#E6E4DD] bg-white text-[#52525B] hover:bg-[#F0EFE9]'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Actively raising
            </button>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#71717A] transition hover:bg-[#E6E4DD]/60 hover:text-[#18181B] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Area Zone Filter Pills */}
      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 slim-scroll">
        <button
          type="button"
          onClick={() => setFilters((prev) => ({ ...prev, areaId: 'all' }))}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer mode-transition ${
            filters.areaId === 'all'
              ? 'border-transparent text-white shadow-sm'
              : 'border-[#E6E4DD] bg-white text-[#52525B] hover:border-[#C7C4BA] hover:text-[#18181B]'
          }`}
          style={filters.areaId === 'all' ? { backgroundColor: 'var(--mode-accent)' } : undefined}
        >
          All Areas <span className="ml-1 opacity-75 tabular-nums">{publishedBusinesses.length}</span>
        </button>

        {HYD_ZONES.map((zone) => {
          const active = filters.areaId === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() =>
                setFilters((prev) => ({ ...prev, areaId: active ? 'all' : zone.id }))
              }
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer mode-transition ${
                active
                  ? 'border-transparent text-white shadow-sm'
                  : 'border-[#E6E4DD] bg-white text-[#52525B] hover:border-[#C7C4BA] hover:text-[#18181B]'
              }`}
              style={active ? { backgroundColor: 'var(--mode-accent)' } : undefined}
            >
              {zone.shortName}{' '}
              <span className="ml-1 opacity-75 tabular-nums">{zoneCounts[zone.id] ?? 0}</span>
            </button>
          );
        })}
      </div>

      {/* Category Chips */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 slim-scroll">
        <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#71717A]">
          <Filter className="h-3 w-3" />
          Sector
        </span>
        <button
          type="button"
          onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
          className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            filters.category === 'all'
              ? 'bg-[#18181B] text-white'
              : 'bg-[#EFEEE8] text-[#52525B] hover:bg-[#E4E2DA]'
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => {
          const active = filters.category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                setFilters((prev) => ({ ...prev, category: active ? 'all' : cat.id }))
              }
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                active ? 'ring-2 ring-offset-1' : 'hover:opacity-90'
              }`}
              style={{
                backgroundColor: active ? cat.color : cat.bgSoft,
                color: active ? '#FFFFFF' : cat.ink,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: active ? '#FFFFFF' : cat.color }}
              />
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* KPIs + Insights Charts Strip */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {isInvestor ? (
            <>
              <KpiCard
                icon={<TrendingUp className="h-4 w-4 text-[#B45309]" />}
                label="Active Deals"
                value={String(stats.raisingCount)}
                sub={`of ${stats.total} shown`}
                tint="#FEF3C7"
              />
              <KpiCard
                icon={<IndianRupee className="h-4 w-4 text-[#1E3A5F]" />}
                label="Capital Sought"
                value={stats.totalCapital > 0 ? formatINR(stats.totalCapital) : '₹0'}
                sub="combined open ask"
                tint="#E0E7FF"
              />
              <KpiCard
                icon={<Building className="h-4 w-4 text-[#0F766E]" />}
                label="Avg YoY Growth"
                value={`${stats.avgGrowth}%`}
                sub="reported band"
                tint="#E6F4F1"
              />
              <KpiCard
                icon={<FileText className="h-4 w-4 text-[#7C3AED]" />}
                label="Decks Ready"
                value={String(stats.decksReady)}
                sub="NDA-gated docs"
                tint="#F5F3FF"
              />
            </>
          ) : (
            <>
              <KpiCard
                icon={<Building className="h-4 w-4 text-[#0F766E]" />}
                label="Listed Businesses"
                value={String(stats.total)}
                sub="published live"
                tint="#E6F4F1"
              />
              <KpiCard
                icon={<BadgeCheck className="h-4 w-4 text-[#2563EB]" />}
                label="Verified"
                value={String(stats.verifiedCount)}
                sub="owner checked"
                tint="#EFF6FF"
              />
              <KpiCard
                icon={<Star className="h-4 w-4 text-[#D97706]" />}
                label="Avg Rating"
                value={String(stats.avgRating)}
                sub="visitor score"
                tint="#FFFBEB"
              />
              <KpiCard
                icon={<MapPin className="h-4 w-4 text-[#E11D48]" />}
                label="Active Zones"
                value={`${stats.areasCovered}/6`}
                sub="Hyderabad hubs"
                tint="#FFF1F2"
              />
            </>
          )}
        </div>

        {/* Chart 1: Category Mix Donut */}
        <div className="rounded-2xl border border-[#E6E4DD] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] lg:col-span-3">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-display text-xs font-bold uppercase tracking-wide text-[#52525B]">
              Sector Mix
            </h2>
            <span className="text-[11px] text-[#71717A]">Click to filter</span>
          </div>
          {categoryData.length === 0 ? (
            <div className="flex h-[132px] items-center justify-center text-xs text-[#71717A]">
              No matching sectors
            </div>
          ) : (
            <div className="flex h-[132px] items-center gap-2">
              <div className="h-full w-28 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="fullName"
                      innerRadius={30}
                      outerRadius={48}
                      paddingAngle={2.5}
                      stroke="none"
                      onClick={(entry) => {
                        const clickedId = entry.id as keyof typeof CATEGORY_MAP;
                        setFilters((prev) => ({
                          ...prev,
                          category: prev.category === clickedId ? 'all' : clickedId,
                        }));
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {categoryData.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181B',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: '#fff',
                        padding: '6px 10px',
                      }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1 text-[11px]">
                {categoryData.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        category: prev.category === entry.id ? 'all' : entry.id,
                      }))
                    }
                    className="flex items-center justify-between rounded px-1.5 py-0.5 text-left transition hover:bg-[#F0EFE9] cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 truncate text-[#3F3F46]">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="truncate">{entry.name}</span>
                    </span>
                    <span className="ml-2 font-semibold text-[#18181B] tabular-nums">
                      {entry.value}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chart 2: Zone Comparison Bar */}
        <div className="rounded-2xl border border-[#E6E4DD] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] lg:col-span-4">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-display text-xs font-bold uppercase tracking-wide text-[#52525B]">
              {isInvestor ? 'Capital Sought by Zone (₹ Cr)' : 'Listings by Zone'}
            </h2>
            <span className="text-[11px] text-[#71717A]">Click bar to filter</span>
          </div>
          <div className="h-[132px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={zoneChartData}
                layout="vertical"
                margin={{ top: 2, right: 16, left: 0, bottom: 0 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={84}
                  tick={{ fontSize: 11, fill: '#52525B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0,0,0,0.03)' }}
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#fff',
                    padding: '6px 10px',
                  }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) =>
                    isInvestor ? [`₹${value} Cr`, 'Funding Ask'] : [`${value}`, 'Businesses']
                  }
                />
                <Bar
                  dataKey={isInvestor ? 'capitalCr' : 'listings'}
                  radius={[0, 6, 6, 0]}
                  barSize={13}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    const zoneId = entry.id as string;
                    setFilters((prev) => ({
                      ...prev,
                      areaId: prev.areaId === zoneId ? 'all' : zoneId,
                    }));
                  }}
                >
                  {zoneChartData.map((entry) => {
                    const selected = filters.areaId === 'all' || filters.areaId === entry.id;
                    const baseColor = isInvestor ? '#B45309' : '#0F766E';
                    const mutedColor = isInvestor ? '#FDE68A' : '#B8DDD7';
                    return (
                      <Cell key={entry.id} fill={selected ? baseColor : mutedColor} />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

interface KpiCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tint: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ icon, label, value, sub, tint }) => (
  <div className="flex flex-col justify-between rounded-2xl border border-[#E6E4DD] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#71717A]">
        {label}
      </span>
      <span
        className="flex h-7 w-7 items-center justify-center rounded-lg"
        style={{ backgroundColor: tint }}
      >
        {icon}
      </span>
    </div>
    <div className="mt-2">
      <div className="font-display text-2xl font-extrabold tracking-tight text-[#18181B] tabular-nums">
        {value}
      </div>
      <div className="text-[11px] text-[#71717A]">{sub}</div>
    </div>
  </div>
);
