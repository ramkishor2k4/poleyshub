import React, { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  BadgeCheck,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  STAGE_LABELS,
  ZONE_MAP,
  daysSince,
  formatINR,
  formatShortDate,
  isStale,
} from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';
import type { InvestorLead, ViewMode } from '../types/domain';
import { CoverArtwork } from './CoverArtwork';

const FUND_COLORS = ['#1E3A5F', '#B45309', '#0F766E', '#7C3AED'];

export const BusinessDrawer: React.FC = () => {
  const {
    selectedBusiness,
    setSelectedBusinessId,
    mode,
    bookmarks,
    toggleBookmark,
    submitInvestorLead,
  } = useDirectory();

  const [activeTab, setActiveTab] = useState<ViewMode>(mode);
  const [investorName, setInvestorName] = useState('');
  const [investorEmail, setInvestorEmail] = useState('');
  const [investorType, setInvestorType] = useState<InvestorLead['investorType']>('Angel Investor');
  const [ticketSize, setTicketSize] = useState('₹25L – ₹50L');
  const [message, setMessage] = useState('');
  const [leadSent, setLeadSent] = useState(false);

  useEffect(() => {
    setActiveTab(mode);
    setLeadSent(false);
  }, [selectedBusiness?.id, mode]);

  useEffect(() => {
    if (!selectedBusiness) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBusinessId(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBusiness, setSelectedBusinessId]);

  if (!selectedBusiness) return null;

  const biz = selectedBusiness;
  const cat = CATEGORY_MAP[biz.category];
  const zone = ZONE_MAP[biz.areaId];
  const isSaved = bookmarks.includes(biz.id);
  const stale = isStale(biz.lastVerifiedAt);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!investorName.trim() || !investorEmail.trim()) return;
    submitInvestorLead({
      businessId: biz.id,
      businessName: biz.name,
      investorName: investorName.trim(),
      investorEmail: investorEmail.trim(),
      investorType,
      ticketSize,
      message: message.trim() || 'Interested in learning more and reviewing the pitch deck.',
    });
    setLeadSent(true);
    setInvestorName('');
    setInvestorEmail('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-3 pt-3 pb-0 sm:px-6 sm:pt-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#18181B]/55 backdrop-blur-[2px] animate-fade-in"
        onClick={() => setSelectedBusinessId(null)}
      />

      {/* Near-full-viewport centered bottom-rising sheet modal */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={biz.name}
        className="relative z-10 flex h-[96vh] w-full max-w-[1400px] flex-col overflow-hidden rounded-t-3xl border border-b-0 border-[#E6E4DD] bg-[#F7F6F2] shadow-[0_-16px_60px_rgba(24,24,27,0.28)] animate-bottom-up"
      >
        {/* Top Close / Bookmark floating controls */}
        <div className="relative shrink-0">
          {/* Subtle centered drag-handle indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/65 shadow-sm"
          />
          <CoverArtwork
            category={biz.category}
            name={biz.name}
            hue={biz.accentHue}
            heightClass="h-32 sm:h-36"
          />
          <div className="absolute top-4 right-5 z-30 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleBookmark(biz.id);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#18181B] shadow-md transition hover:bg-white cursor-pointer"
              aria-label="Toggle bookmark"
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#B45309] text-[#B45309]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedBusinessId(null);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#18181B] shadow-md transition hover:bg-white cursor-pointer"
              aria-label="Close details"
              title="Close (Esc)"
            >
              <X className="h-5 w-5 stroke-[2.5]" />
            </button>
          </div>
          <div className="pointer-events-none absolute bottom-3.5 left-16 z-20 flex flex-wrap items-center gap-1.5 sm:left-20">
            {biz.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E] shadow-sm">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified Listing
              </span>
            )}
            {biz.seekingInvestment && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E] shadow-sm">
                <TrendingUp className="h-3.5 w-3.5" />
                Raising {formatINR(biz.fundingAsk)}
              </span>
            )}
            {stale && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-[11px] font-bold text-[#991B1B] shadow-sm">
                <AlertTriangle className="h-3.5 w-3.5" />
                {daysSince(biz.lastVerifiedAt)}d since check
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 slim-scroll sm:px-8 sm:py-6 lg:px-10">
          {/* Header + Metric Strip side-by-side on large screens */}
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className="rounded-md px-2 py-0.5 font-semibold"
                  style={{ backgroundColor: cat.bgSoft, color: cat.ink }}
                >
                  {cat.label}
                </span>
                <span className="inline-flex items-center gap-1 text-[#52525B]">
                  <MapPin className="h-3.5 w-3.5 text-[#71717A]" />
                  {zone?.name}
                </span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                {biz.name}
              </h2>
              <p className="mt-1 text-sm text-[#52525B] sm:text-base">{biz.tagline}</p>
            </div>

            {/* Compact Metric Strip */}
            <div className="grid grid-cols-4 gap-2 rounded-2xl border border-[#E6E4DD] bg-white p-3.5 text-center lg:col-span-6">
              <div>
                <div className="flex justify-center text-[#71717A]">
                  <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#18181B] tabular-nums">
                  {biz.rating}
                </div>
                <div className="text-[11px] text-[#71717A]">{biz.reviewCount} reviews</div>
              </div>
              <div className="border-l border-[#F0EFE9]">
                <div className="flex justify-center text-[#71717A]">
                  <Calendar className="h-4 w-4" />
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#18181B] tabular-nums">
                  {biz.foundedYear}
                </div>
                <div className="text-[11px] text-[#71717A]">Founded</div>
              </div>
              <div className="border-l border-[#F0EFE9]">
                <div className="flex justify-center text-[#71717A]">
                  <Users className="h-4 w-4" />
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#18181B] tabular-nums">
                  {biz.teamSize}
                </div>
                <div className="text-[11px] text-[#71717A]">Team size</div>
              </div>
              <div className="border-l border-[#F0EFE9]">
                <div className="flex justify-center text-[#71717A]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="mt-1 truncate px-1 font-display text-sm font-bold text-[#18181B]">
                  {biz.ownerName.split(' ')[0]}
                </div>
                <div className="text-[11px] text-[#71717A]">Founder</div>
              </div>
            </div>
          </div>

          {/* Drawer Tabs */}
          <div className="mt-5 grid max-w-md grid-cols-2 gap-1 rounded-xl border border-[#E6E4DD] bg-[#EFEEE8] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('visitor')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'visitor'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              Visitor Details
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('investor')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'investor'
                  ? 'bg-white text-[#1E3A5F] shadow-sm'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Investor Snapshot
            </button>
          </div>

          {activeTab === 'visitor' ? (
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#E6E4DD] bg-white p-5 lg:col-span-7">
                <h3 className="font-display text-xs font-bold uppercase tracking-wide text-[#52525B]">
                  About
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{biz.description}</p>
                <div className="mt-4 border-t border-[#F0EFE9] pt-3">
                  <h4 className="font-display text-[11px] font-bold uppercase tracking-wide text-[#71717A]">
                    Offerings &amp; Highlights
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {biz.offerings.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#E6E4DD] bg-[#FAF9F5] px-2.5 py-1 text-xs font-medium text-[#18181B]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E6E4DD] bg-white p-5 space-y-4 text-sm lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <div>
                      <div className="text-xs font-semibold text-[#71717A]">Address</div>
                      <div className="text-[#18181B]">{biz.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <div>
                      <div className="text-xs font-semibold text-[#71717A]">Hours</div>
                      <div className="text-[#18181B]">{biz.hours}</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={`tel:${biz.contact.phone}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D615B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                  {biz.contact.whatsapp && (
                    <a
                      href={`https://wa.me/${biz.contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#0F766E] bg-[#E6F4F1] px-3 py-2.5 text-xs font-semibold text-[#0B524C] transition hover:bg-[#D5ECE7]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  )}
                  <a
                    href={`mailto:${biz.contact.email}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6E4DD] bg-white px-3 py-2.5 text-xs font-semibold text-[#18181B] transition hover:bg-[#F0EFE9]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  {biz.contact.website && (
                    <a
                      href={biz.contact.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6E4DD] bg-white px-3 py-2.5 text-xs font-semibold text-[#18181B] transition hover:bg-[#F0EFE9]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {/* Funding Snapshot Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#E6E4DD] bg-white p-3.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#71717A]">
                    Funding Ask
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-[#1E3A5F] tabular-nums">
                    {biz.seekingInvestment ? formatINR(biz.fundingAsk) : 'Not Raising'}
                  </div>
                  <div className="text-[11px] text-[#52525B]">{biz.equityOffered}</div>
                </div>
                <div className="rounded-2xl border border-[#E6E4DD] bg-white p-3.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#71717A]">
                    Monthly Revenue
                  </div>
                  <div className="mt-1 font-display text-base font-extrabold text-[#18181B] tabular-nums">
                    {biz.monthlyRevenueBand}
                  </div>
                  <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] tabular-nums">
                    <TrendingUp className="h-3 w-3" />+{biz.yoyGrowthPct}% YoY · {STAGE_LABELS[biz.stage]}
                  </div>
                </div>
              </div>

              {/* Traction & Use of Funds side-by-side on desktop */}
              <div className={`grid grid-cols-1 gap-3 ${biz.useOfFunds.length > 0 ? 'md:grid-cols-2' : ''}`}>
                <div className="rounded-2xl border border-[#E6E4DD] bg-white p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wide text-[#52525B]">
                      6-Month Traction (₹L/mo)
                    </h3>
                    <span className="text-[10px] font-medium text-[#71717A]">Sample</span>
                  </div>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={biz.tractionSeries} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="tractionFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#B45309" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#B45309" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#EFECE3" vertical={false} />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#18181B',
                            border: 'none',
                            borderRadius: '10px',
                            color: '#fff',
                            fontSize: '12px',
                          }}
                          formatter={(val: number) => [`₹${val}L`, 'Monthly Rev']}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="#B45309"
                          strokeWidth={2.5}
                          fill="url(#tractionFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {biz.useOfFunds.length > 0 && (
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6E4DD] bg-white p-4">
                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wide text-[#52525B]">
                        Planned Use of Funds
                      </h3>
                      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-[#F0EFE9]">
                        {biz.useOfFunds.map((item, idx) => (
                          <div
                            key={item.label}
                            style={{
                              width: `${item.pct}%`,
                              backgroundColor: FUND_COLORS[idx % FUND_COLORS.length],
                            }}
                            title={`${item.label}: ${item.pct}%`}
                          />
                        ))}
                      </div>
                      <div className="mt-3 space-y-2">
                        {biz.useOfFunds.map((item, idx) => (
                          <div key={item.label} className="flex items-center justify-between gap-2 text-xs">
                            <span className="flex items-center gap-2 text-[#3F3F46]">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-sm"
                                style={{ backgroundColor: FUND_COLORS[idx % FUND_COLORS.length] }}
                              />
                              <span>{item.label}</span>
                            </span>
                            <span className="font-bold text-[#18181B] tabular-nums">{item.pct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Gated Investor Lead Form */}
              <div className="rounded-2xl border border-[#E6E4DD] bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#18181B]">
                    Request Pitch Deck / Connect
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#92400E]">
                    {biz.hasPitchDeck ? (
                      <>
                        <FileText className="h-3 w-3" />
                        {biz.ndaRequired ? (
                          <>
                            NDA Gate <Lock className="h-2.5 w-2.5" />
                          </>
                        ) : (
                          'Deck Ready'
                        )}
                      </>
                    ) : (
                      'Direct Intro'
                    )}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#71717A]">
                  Founder phone &amp; detailed financials remain private until you request an intro.
                </p>

                {leadSent ? (
                  <div className="mt-3 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3.5 text-xs text-[#0F766E]">
                    <p className="font-bold">Introduction request sent!</p>
                    <p className="mt-0.5">
                      Open the <strong>Admin → Leads</strong> tab to view this request in the queue.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="mt-3 space-y-2.5">
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        value={investorName}
                        onChange={(e) => setInvestorName(e.target.value)}
                        className="rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] focus:border-[#B45309] focus:bg-white focus:outline-none"
                      />
                      <input
                        required
                        type="email"
                        placeholder="Work email"
                        value={investorEmail}
                        onChange={(e) => setInvestorEmail(e.target.value)}
                        className="rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] focus:border-[#B45309] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <select
                        value={investorType}
                        onChange={(e) => setInvestorType(e.target.value as InvestorLead['investorType'])}
                        className="rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] focus:border-[#B45309] focus:bg-white focus:outline-none"
                      >
                        <option value="Angel Investor">Angel Investor</option>
                        <option value="VC / Fund">VC / Fund</option>
                        <option value="HNI / Local">HNI / Local Investor</option>
                        <option value="Strategic Partner">Strategic Partner</option>
                        <option value="Family Office">Family Office</option>
                      </select>
                      <select
                        value={ticketSize}
                        onChange={(e) => setTicketSize(e.target.value)}
                        className="rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] focus:border-[#B45309] focus:bg-white focus:outline-none"
                      >
                        <option>₹10L – ₹25L</option>
                        <option>₹25L – ₹50L</option>
                        <option>₹50L – ₹1 Cr</option>
                        <option>₹1 Cr – ₹2.5 Cr</option>
                        <option>₹2.5 Cr+</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Short note on your interest or questions for the founder..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] focus:border-[#B45309] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#172E4C] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Connection Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Metadata Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-[#E6E4DD] pt-3 text-[11px] text-[#71717A]">
            <span>Last verified: {formatShortDate(biz.lastVerifiedAt)}</span>
            {biz.isPlaceholder && (
              <span className="rounded bg-[#EFEEE8] px-2 py-0.5 text-[10px] font-medium">
                Sample data — replace anytime
              </span>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
