import React from 'react';
import {
  Briefcase,
  Coffee,
  Cpu,
  Factory,
  HeartPulse,
  ShoppingBag,
} from 'lucide-react';
import type { BusinessCategory } from '../types/domain';

interface CoverArtworkProps {
  category: BusinessCategory;
  name: string;
  hue: number;
  heightClass?: string;
}

const PALETTES: Record<BusinessCategory, { from: string; via: string; to: string; shape: string }> = {
  tech: { from: '#1E3A5F', via: '#2563EB', to: '#38BDF8', shape: 'rgba(255,255,255,0.16)' },
  food: { from: '#78350F', via: '#D97706', to: '#FBBF24', shape: 'rgba(255,255,255,0.18)' },
  retail: { from: '#115E59', via: '#0D9488', to: '#5EEAD4', shape: 'rgba(255,255,255,0.18)' },
  wellness: { from: '#881337', via: '#E11D48', to: '#FDA4AF', shape: 'rgba(255,255,255,0.18)' },
  manufacturing: { from: '#1E293B', via: '#475569', to: '#94A3B8', shape: 'rgba(255,255,255,0.16)' },
  services: { from: '#4C1D95', via: '#7C3AED', to: '#C4B5FD', shape: 'rgba(255,255,255,0.18)' },
};

const ICONS: Record<BusinessCategory, React.FC<{ className?: string }>> = {
  tech: Cpu,
  food: Coffee,
  retail: ShoppingBag,
  wellness: HeartPulse,
  manufacturing: Factory,
  services: Briefcase,
};

export const CoverArtwork: React.FC<CoverArtworkProps> = ({
  category,
  name,
  hue,
  heightClass = 'h-32',
}) => {
  const palette = PALETTES[category];
  const Icon = ICONS[category];
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
  const rotate = (hue % 24) - 12;

  return (
    <div
      className={`relative isolate w-full overflow-hidden ${heightClass}`}
      style={{
        background: `linear-gradient(135deg, ${palette.from} 0%, ${palette.via} 58%, ${palette.to} 100%)`,
      }}
    >
      {/* Subtle architectural geometric pattern */}
      <svg
        viewBox="0 0 360 160"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${category}-${hue}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="160" fill={`url(#grid-${category}-${hue})`} />
        <circle cx={295 + (hue % 25)} cy="36" r="68" fill={palette.shape} />
        <circle cx={260 - (hue % 20)} cy="142" r="52" fill="rgba(255,255,255,0.1)" />
        <rect
          x="18"
          y="96"
          width="88"
          height="88"
          rx="18"
          transform={`rotate(${rotate} 62 140)`}
          fill="rgba(255,255,255,0.09)"
        />
      </svg>

      {/* Monogram emblem */}
      <div className="relative z-10 flex h-full items-end justify-between p-3.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-sm font-bold tracking-wider text-white backdrop-blur-sm">
          {initials}
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/15 text-white/90 backdrop-blur-sm">
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
};
