import React from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Bookmark,
  Clock,
  FileText,
  Lock,
  MapPin,
  Star,
  TrendingUp,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  STAGE_LABELS,
  ZONE_MAP,
  formatINR,
  formatShortDate,
  isStale,
} from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';
import type { Business } from '../types/domain';
import { CoverArtwork } from './CoverArtwork';

interface BusinessCardProps {
  business: Business;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  const {
    mode,
    setSelectedBusinessId,
    bookmarks,
    toggleBookmark,
  } = useDirectory();

  const isInvestor = mode === 'investor';
  const cat = CATEGORY_MAP[business.category];
  const zone = ZONE_MAP[business.areaId];
  const isSaved = bookmarks.includes(business.id);
  const stale = isStale(business.lastVerifiedAt);

  return (
    <article
      onClick={() => setSelectedBusinessId(business.id)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--mode-accent)] hover:shadow-[0_8px_24px_rgba(24,24,27,0.08)]"
    >
      {/* Top Visual Banner */}
      <div className="relative">
        <CoverArtwork
          category={business.category}
          name={business.name}
          hue={business.accentHue}
          heightClass="h-28"
        />
        {/* Badges overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          {business.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#0F766E] shadow-sm backdrop-blur-sm">
              <BadgeCheck className="h-3 w-3" />
              Verified
            </span>
          )}
          {isInvestor && business.seekingInvestment && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7]/95 px-2 py-0.5 text-[10px] font-bold text-[#92400E] shadow-sm">
              <TrendingUp className="h-3 w-3" />
              Raising
            </span>
          )}
          {!isInvestor && business.featured && (
            <span className="rounded-full bg-[#18181B]/85 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark business'}
          onClick={(e) => {
            e.stopPropagation();
            toggleBookmark(business.id);
          }}
          className="absolute top-2.5 right-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#52525B] shadow-sm backdrop-blur-sm transition hover:bg-white cursor-pointer"
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${
              isSaved ? 'fill-[#B45309] text-[#B45309]' : ''
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-semibold"
            style={{ backgroundColor: cat.bgSoft, color: cat.ink }}
          >
            {cat.shortLabel}
          </span>
          <span className="inline-flex items-center gap-1 truncate text-[#71717A]">
            <MapPin className="h-3 w-3 shrink-0" />
            {zone?.shortName}
          </span>
        </div>

        <h3 className="mt-2 font-display text-[15px] font-bold leading-snug text-[#18181B] group-hover:text-[var(--mode-accent)] transition-colors">
          {business.name}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#52525B]">
          {business.tagline}
        </p>

        {/* Adaptive Mode Metrics */}
        {isInvestor ? (
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[#EFECE3] bg-[#FAF9F5] p-2.5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[#71717A]">
                {business.seekingInvestment ? 'Funding Ask' : 'Status'}
              </div>
              <div className="font-display text-sm font-extrabold text-[#18181B] tabular-nums">
                {business.seekingInvestment ? formatINR(business.fundingAsk) : 'Showcase'}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[#71717A]">
                YoY Growth
              </div>
              <div className="inline-flex items-center gap-1 font-display text-sm font-extrabold text-[#0F766E] tabular-nums">
                <TrendingUp className="h-3.5 w-3.5" />+{business.yoyGrowthPct}%
              </div>
            </div>
            <div className="col-span-2 flex items-center justify-between border-t border-[#E6E4DD] pt-1.5 text-[11px] text-[#52525B]">
              <span className="font-medium">{STAGE_LABELS[business.stage]}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold">
                {business.hasPitchDeck ? (
                  <>
                    <FileText className="h-3 w-3 text-[#B45309]" />
                    {business.ndaRequired ? (
                      <span className="inline-flex items-center gap-0.5 text-[#78350F]">
                        Deck <Lock className="h-2.5 w-2.5" />
                      </span>
                    ) : (
                      <span className="text-[#0F766E]">Deck Ready</span>
                    )}
                  </>
                ) : (
                  <span className="text-[#71717A]">On Request</span>
                )}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <div className="flex flex-wrap gap-1">
              {business.offerings.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-[#F4F3EE] px-2 py-0.5 text-[11px] font-medium text-[#3F3F46]"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-[#52525B]">
              <span className="inline-flex items-center gap-1 truncate">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#71717A]" />
                <span className="truncate">{business.hours}</span>
              </span>
              <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-bold text-[#18181B] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                {business.rating}
                <span className="font-normal text-[#71717A]">({business.reviewCount})</span>
              </span>
            </div>
          </div>
        )}

        {/* Freshness Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-[#F0EFE9] pt-2.5 text-[10px] text-[#71717A]">
          {stale ? (
            <span className="inline-flex items-center gap-1 font-semibold text-[#B45309]">
              <AlertTriangle className="h-3 w-3" />
              Re-verify ({formatShortDate(business.lastVerifiedAt)})
            </span>
          ) : (
            <span>Verified {formatShortDate(business.lastVerifiedAt)}</span>
          )}
          <span className="font-semibold text-[var(--mode-accent)] group-hover:underline">
            Details →
          </span>
        </div>
      </div>
    </article>
  );
};
