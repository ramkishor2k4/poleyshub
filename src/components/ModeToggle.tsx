import React from 'react';
import { Briefcase, Compass } from 'lucide-react';
import type { ViewMode } from '../types/domain';

interface ModeToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
  compact?: boolean;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onChange, compact = false }) => {
  const isInvestor = mode === 'investor';

  return (
    <div
      role="tablist"
      aria-label="Audience view mode"
      className={`relative inline-grid grid-cols-2 items-center rounded-full border border-[#E6E4DD] bg-[#F0EFE9] p-1 select-none ${
        compact ? 'text-xs' : 'text-[13px]'
      }`}
    >
      {/* Sliding active pill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full shadow-sm transition-all duration-250 ease-out ${
          isInvestor
            ? 'translate-x-full bg-[#1E3A5F]'
            : 'translate-x-0 bg-[#0F766E]'
        }`}
      />
      <button
        type="button"
        role="tab"
        aria-selected={!isInvestor}
        onClick={() => onChange('visitor')}
        className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors cursor-pointer ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-1.5'
        } ${!isInvestor ? 'text-white' : 'text-[#52525B] hover:text-[#18181B]'}`}
      >
        <Compass className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        <span>Visitor</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={isInvestor}
        onClick={() => onChange('investor')}
        className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors cursor-pointer ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-1.5'
        } ${isInvestor ? 'text-white' : 'text-[#52525B] hover:text-[#18181B]'}`}
      >
        <Briefcase className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        <span>Investor</span>
      </button>
    </div>
  );
};
