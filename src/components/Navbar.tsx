import React from 'react';
import { Building2, MapPin, Plus, Search, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';
import { ModeToggle } from './ModeToggle';

export const Navbar: React.FC = () => {
  const {
    mode,
    setMode,
    filters,
    setFilters,
    pendingBusinesses,
    leads,
    callbacks,
    setIsSubmitOpen,
    setIsAdminOpen,
  } = useDirectory();

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const openCallbacksCount = callbacks.filter((c) => c.status === 'open').length;
  const adminBadge = pendingBusinesses.length + newLeadsCount + openCallbacksCount;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E4DD] bg-[#F7F6F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm mode-transition"
            style={{ backgroundColor: mode === 'investor' ? '#1E3A5F' : '#0F766E' }}
          >
            <Building2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-[#18181B]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E4DD] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#52525B]">
                <MapPin className="h-3 w-3 text-[#B45309]" />
                {SITE_CONFIG.cityShort}
              </span>
            </div>
            <p className="hidden text-xs text-[#71717A] sm:block">{SITE_CONFIG.tagline}</p>
          </div>
        </div>

        {/* Center Mode Switch + Section links (Desktop) */}
        <div className="hidden items-center gap-4 lg:flex">
          <nav className="flex items-center gap-1 text-xs font-semibold text-[#52525B]">
            <a
              href="#about"
              className="rounded-full px-3 py-1.5 transition hover:bg-[#EAE8E0] hover:text-[#18181B]"
            >
              About
            </a>
            <a
              href="#directory"
              className="rounded-full px-3 py-1.5 transition hover:bg-[#EAE8E0] hover:text-[#18181B]"
            >
              Directory
            </a>
          </nav>
          <ModeToggle mode={mode} onChange={setMode} />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              placeholder="Search area, brand, service..."
              className="w-56 rounded-full border border-[#E6E4DD] bg-white py-2 pr-8 pl-9 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[var(--mode-accent-ring)] lg:w-64"
            />
            {filters.search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setFilters((prev) => ({ ...prev, search: '' }))}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#71717A] hover:bg-[#F0EFE9] hover:text-[#18181B] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-white px-3 py-2 text-xs font-semibold text-[#18181B] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:bg-[#F0EFE9] sm:px-3.5 sm:text-sm cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-[#52525B]" />
            <span className="hidden sm:inline">Admin</span>
            {adminBadge > 0 && (
              <span
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold text-white tabular-nums"
                style={{ backgroundColor: '#B45309' }}
              >
                {adminBadge}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsSubmitOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 sm:px-4 sm:text-sm cursor-pointer mode-transition"
            style={{ backgroundColor: 'var(--mode-accent)' }}
          >
            <Plus className="h-4 w-4" />
            <span>List Business</span>
          </button>
        </div>

        {/* Mobile Mode Switch + Search row */}
        <div className="flex w-full items-center gap-2 lg:hidden">
          <ModeToggle mode={mode} onChange={setMode} compact />
          <div className="relative flex-1 md:hidden">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              placeholder="Search HYD businesses..."
              className="w-full rounded-full border border-[#E6E4DD] bg-white py-1.5 pr-3 pl-8 text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[var(--mode-accent-ring)]"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
