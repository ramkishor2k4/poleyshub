import React, { useMemo } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Compass,
  MapPin,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import { HYD_ZONES, SITE_CONFIG, formatINR } from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';

export const CompanyIntro: React.FC = () => {
  const { mode, setMode, publishedBusinesses, setFilters, setIsSubmitOpen } = useDirectory();
  const isInvestor = mode === 'investor';

  const summary = useMemo(() => {
    const total = publishedBusinesses.length;
    const verified = publishedBusinesses.filter((b) => b.verified).length;
    const raising = publishedBusinesses.filter((b) => b.seekingInvestment);
    const capitalAsk = raising.reduce((sum, b) => sum + b.fundingAsk, 0);
    const countsByZone: Record<string, number> = {};
    for (const z of HYD_ZONES) countsByZone[z.id] = 0;
    for (const b of publishedBusinesses) {
      countsByZone[b.areaId] = (countsByZone[b.areaId] ?? 0) + 1;
    }
    return { total, verified, raisingCount: raising.length, capitalAsk, countsByZone };
  }, [publishedBusinesses]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToZone = (zoneId: string) => {
    setFilters((prev) => ({ ...prev, areaId: zoneId }));
    scrollToSection('directory');
  };

  return (
    <div className="relative overflow-hidden">
      {/* Page 1: Hero Section with Real Hyderabad Skyline Backdrop */}
      <section className="relative overflow-hidden bg-[#0B1422] text-white">
        {/* 1. Background Skyline Photo (anchored so Charminar breathes cleanly in center) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-[1.03] bg-cover bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hyderabad-skyline.png')",
            backgroundPosition: '62% 38%',
          }}
        />

        {/* 2. Left-weighted dark navy gradient scrim (sharp headline, bright Charminar & HITEC City) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,20,34,0.96) 0%, rgba(11,20,34,0.88) 28%, rgba(11,20,34,0.52) 44%, rgba(11,20,34,0.16) 62%, rgba(11,20,34,0.28) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,20,34,0.48) 0%, rgba(11,20,34,0.06) 40%, rgba(11,20,34,0.18) 78%, rgba(11,20,34,0.68) 100%)',
          }}
        />

        {/* 3. Main Hero Grid */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F172A]/60 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  Introducing {SITE_CONFIG.brandName} · {SITE_CONFIG.cityName}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-[3.35rem]">
                Bringing Hyderabad&apos;s{' '}
                <span className="text-amber-400">
                  businesses, visitors &amp; investors
                </span>{' '}
                under one roof.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-[17px]">
                {SITE_CONFIG.brandName} is a curated, area-wise business showcase designed so local
                explorers can discover standout brands across Hyderabad — and serious investors can
                evaluate verified growth metrics and connect directly with founders.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('directory')}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 cursor-pointer"
                >
                  <span>Explore Hyderabad Directory</span>
                  <ArrowDown className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>List Your Business</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-200 transition hover:text-amber-300 cursor-pointer"
                >
                  <span>How it works</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Spacer so Charminar breathes cleanly on desktop */}
            <div className="hidden lg:col-span-1 lg:block" />

            {/* Right Column: Frosted Dark Glassmorphic Explorer Card */}
            <div className="lg:col-span-5 lg:translate-y-4">
              <div className="rounded-2xl border border-white/15 bg-slate-900/58 p-5 shadow-[0_25px_55px_-12px_rgba(0,0,0,0.58)] backdrop-blur-xl sm:p-6">
                {/* Card Header */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                    Choose how you explore
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified Data
                  </span>
                </div>

                {/* Option Cards */}
                <div className="space-y-3">
                  {/* Visitor Option */}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('visitor');
                      scrollToSection('directory');
                    }}
                    className={`group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition cursor-pointer ${
                      !isInvestor
                        ? 'border-teal-400/45 bg-white/10'
                        : 'border-white/12 bg-white/5 hover:border-teal-400/40 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/35">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">
                          Browse as a Visitor
                        </span>
                        <ArrowRight className="h-4 w-4 text-teal-300 transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200/85">
                        Discover top cafés, retailers, clinics &amp; B2B services with hours, offerings, ratings, and direct WhatsApp contact.
                      </p>
                    </div>
                  </button>

                  {/* Investor Option */}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('investor');
                      scrollToSection('directory');
                    }}
                    className={`group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition cursor-pointer ${
                      isInvestor
                        ? 'border-amber-400/45 bg-white/10'
                        : 'border-white/12 bg-white/5 hover:border-amber-400/40 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/35">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-white group-hover:text-amber-300 transition-colors">
                          Browse as an Investor
                        </span>
                        <ArrowRight className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200/85">
                        Unlock funding asks, stage, YoY growth curves, use-of-funds breakdowns, and NDA-gated pitch introductions.
                      </p>
                    </div>
                  </button>
                </div>

                {/* Card Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3.5 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-teal-300" />
                    <span>
                      <strong className="text-white">60-day</strong> verification cycle
                    </span>
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {summary.verified}/{summary.total} verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Warm-Ivory Proof Stats Strip immediately beneath Hero */}
      <section className="border-b border-[#E6E4DD] bg-[#FAF8F5]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-2xl font-extrabold text-[#18181B] tabular-nums sm:text-3xl">
              {summary.total}+
            </div>
            <div className="mt-0.5 text-xs font-medium text-[#71717A]">Live HYD Listings</div>
          </div>
          <div className="border-l border-[#E6E4DD] pl-5 sm:pl-6">
            <div className="font-display text-2xl font-extrabold text-[#18181B] tabular-nums sm:text-3xl">
              6
            </div>
            <div className="mt-0.5 text-xs font-medium text-[#71717A]">City Zones</div>
          </div>
          <div className="sm:border-l sm:border-[#E6E4DD] sm:pl-6">
            <div className="font-display text-2xl font-extrabold text-[#18181B] tabular-nums sm:text-3xl">
              {summary.raisingCount}
            </div>
            <div className="mt-0.5 text-xs font-medium text-[#71717A]">Raising Capital</div>
          </div>
          <div className="border-l border-[#E6E4DD] pl-5 sm:pl-6">
            <div className="font-display text-2xl font-extrabold text-[#18181B] tabular-nums sm:text-3xl">
              {formatINR(summary.capitalAsk)}
            </div>
            <div className="mt-0.5 text-xs font-medium text-[#71717A]">Open Ask Tracked</div>
          </div>
        </div>
      </section>

      {/* Page 2: About Our Company, Three Audiences & Area Quick-Jump */}
      <section id="about" className="scroll-mt-20 border-b border-[#E6E4DD] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--mode-accent)]">
              <Building2 className="h-3.5 w-3.5" />
              About {SITE_CONFIG.brandName}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Why we built one platform for the whole city
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Great local businesses stay hidden across scattered listings, while investors struggle to find credible neighborhood opportunities. {SITE_CONFIG.brandName} organizes Hyderabad district-by-district and keeps every profile reviewed, structured, and fresh.
            </p>
          </div>

          {/* 3 Audience Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E6E4DD] bg-[#FAF9F5] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0F766E]">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">For Visitors</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Explore trusted businesses by area without guesswork. View operating hours, key offerings, ratings, and contact directly via call or WhatsApp.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E4DD] bg-[#FAF9F5] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                <Store className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">
                For Business Owners
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Fill out a guided 3-step form — or simply request a callback so our team sets it up for you. Attract both local customers and aligned investors.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E4DD] bg-[#FAF9F5] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E0E7FF] text-[#1E3A5F]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">For Investors</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Compare opportunities sector-by-sector with structured traction trends, planned use of funds, and private NDA-gated pitch introductions.
              </p>
            </div>
          </div>

          {/* 3-Step Maintainability Process */}
          <div className="mt-10 rounded-3xl border border-[#E6E4DD] bg-[#F7F6F2] p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Built to Stay Well Maintained
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#18181B]">
                  How every listing joins and stays accurate
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSubmitOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#D6D3CB] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition hover:bg-[#EFEEE8] cursor-pointer sm:self-auto"
              >
                <Plus className="h-3.5 w-3.5" />
                Submit a Business
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Submit or Request Callback',
                  desc: 'Founders share basic details, offerings, and optional funding goals through our form or assisted call.',
                },
                {
                  num: '02',
                  title: 'Admin Review & Verification',
                  desc: 'Nothing goes live automatically. Our team checks details, tags the right Hyderabad zone, and marks it Verified.',
                },
                {
                  num: '03',
                  title: '60-Day Freshness Check-Ins',
                  desc: 'Older listings are automatically flagged in the Maintenance Console so visitors and investors never hit stale data.',
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-3.5">
                  <span className="font-display text-2xl font-extrabold text-[#C9C6BC] tabular-nums">
                    {item.num}
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#18181B]">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hyderabad Zones Quick-Jump */}
          <div className="mt-12">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#18181B]">
                  Jump straight into a Hyderabad zone
                </h3>
                <p className="text-xs text-[#71717A]">
                  Pick a neighborhood below to filter the live directory
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('directory')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--mode-accent)] hover:underline cursor-pointer"
              >
                View all zones
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {HYD_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => jumpToZone(zone.id)}
                  className="group flex items-start justify-between gap-3 rounded-2xl border border-[#E6E4DD] bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--mode-accent)] hover:shadow-[0_6px_20px_rgba(24,24,27,0.06)] cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--mode-accent)' }}
                      />
                      <span className="truncate font-display text-sm font-bold text-[#18181B]">
                        {zone.shortName}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52525B]">{zone.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F0EFE9] px-2.5 py-0.5 text-[11px] font-bold text-[#18181B] tabular-nums group-hover:bg-[var(--mode-accent-soft)] group-hover:text-[var(--mode-accent-ink)]">
                    {summary.countsByZone[zone.id] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
