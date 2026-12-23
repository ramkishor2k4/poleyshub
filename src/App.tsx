import React from 'react';
import { ArrowUpDown, Building2, Plus, RotateCcw } from 'lucide-react';
import { SITE_CONFIG, ZONE_MAP } from './config/site';
import { DirectoryProvider, useDirectory } from './store/useDirectoryStore';
import { Navbar } from './components/Navbar';
import { CompanyIntro } from './components/CompanyIntro';
import { AreaInsights } from './components/AreaInsights';
import { BusinessCard } from './components/BusinessCard';
import { BusinessDrawer } from './components/BusinessDrawer';
import { SubmitBusinessModal } from './components/SubmitBusinessModal';
import { AdminPanel } from './components/AdminPanel';
import { ToastStack } from './components/ToastStack';
import type { SortOption } from './types/domain';

const DirectoryShell: React.FC = () => {
  const {
    mode,
    filteredBusinesses,
    filters,
    setFilters,
    resetFilters,
    setIsSubmitOpen,
  } = useDirectory();

  const isInvestor = mode === 'investor';
  const activeZone = filters.areaId !== 'all' ? ZONE_MAP[filters.areaId] : null;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#18181B]">
      <Navbar />

      <main>
        <CompanyIntro />

        <div id="directory" className="scroll-mt-20">
          <AreaInsights />

          {/* Full-Width Area-Wise Directory Grid (3 per row on desktop) */}
          <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-16 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[#18181B]">
                  {activeZone ? `${activeZone.shortName} Directory` : 'All Hyderabad Listings'}
                </h2>
                <p className="text-xs text-[#71717A] tabular-nums">
                  Showing {filteredBusinesses.length}{' '}
                  {filteredBusinesses.length === 1 ? 'business' : 'businesses'}
                  {isInvestor ? ' · tailored for investors' : ' · tailored for visitors'}
                </p>
              </div>

              <label className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E4DD] bg-white px-3 py-2 text-xs text-[#52525B]">
                <ArrowUpDown className="h-3.5 w-3.5" />
                <select
                  aria-label="Sort businesses"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))
                  }
                  className="bg-transparent text-xs font-semibold text-[#18181B] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="rating">Highest Rated</option>
                  <option value="growth">Fastest Growth</option>
                  <option value="funding_desc">Largest Ask</option>
                  <option value="newest">Newest</option>
                </select>
              </label>
            </div>

            {filteredBusinesses.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D6D3CB] bg-white p-12 text-center">
                <Building2 className="mx-auto h-8 w-8 text-[#A1A1AA]" />
                <h3 className="mt-2 font-display text-sm font-bold text-[#18181B]">
                  No businesses match those filters
                </h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  Reset your filters or add a new listing in this Hyderabad area.
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E6E4DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] hover:bg-[#F0EFE9] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSubmitOpen(true)}
                    className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    style={{ backgroundColor: 'var(--mode-accent)' }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Business
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBusinesses.map((biz) => (
                  <BusinessCard key={biz.id} business={biz} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-[#E6E4DD] bg-white/80 py-6">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-4 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>
            <strong className="text-[#18181B]">{SITE_CONFIG.brandName}</strong> · {SITE_CONFIG.cityName} Interactive Prototype
          </span>
          <span>
            Currently showing sample Hyderabad listings stored locally in your browser — ready to swap with real business details.
          </span>
        </div>
      </footer>

      <BusinessDrawer />
      <SubmitBusinessModal />
      <AdminPanel />
      <ToastStack />
    </div>
  );
};

export default function App() {
  return (
    <DirectoryProvider>
      <DirectoryShell />
    </DirectoryProvider>
  );
}
