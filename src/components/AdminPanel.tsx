import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  BadgeCheck,
  Bell,
  Check,
  Inbox,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  ZONE_MAP,
  daysSince,
  formatINR,
  formatShortDate,
  isStale,
} from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';

type AdminTab = 'pending' | 'freshness' | 'leads';

export const AdminPanel: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    businesses,
    pendingBusinesses,
    leads,
    callbacks,
    approveBusiness,
    flagBusiness,
    verifyBusiness,
    archiveBusiness,
    restoreBusiness,
    sendFreshnessReminder,
    toggleLeadStatus,
    toggleCallbackStatus,
    resetDemoData,
  } = useDirectory();

  const [tab, setTab] = useState<AdminTab>('pending');

  const freshnessList = useMemo(() => {
    return businesses
      .filter((b) => b.status === 'published' || b.status === 'archived')
      .sort((a, b) => a.lastVerifiedAt.localeCompare(b.lastVerifiedAt));
  }, [businesses]);

  const staleCount = freshnessList.filter((b) => b.status === 'published' && isStale(b.lastVerifiedAt)).length;
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const openCallbacksCount = callbacks.filter((c) => c.status === 'open').length;

  if (!isAdminOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={() => setIsAdminOpen(false)}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Admin moderation and maintenance panel"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#F7F6F2] shadow-2xl animate-drawer-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E6E4DD] bg-white px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18181B] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold text-[#18181B]">
                Directory Maintenance Console
              </h2>
              <p className="text-xs text-[#71717A]">
                Approve listings, keep Hyderabad data fresh (&lt;60d), and manage investor leads.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DD] bg-[#FAF9F5] px-2.5 py-1.5 text-[11px] font-semibold text-[#52525B] hover:bg-[#EAE8E0] cursor-pointer"
              title="Restore default sample data"
            >
              <RefreshCw className="h-3 w-3" />
              Reset Demo
            </button>
            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              className="rounded-full p-1.5 text-[#71717A] hover:bg-[#F0EFE9] cursor-pointer"
              aria-label="Close admin panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 border-b border-[#E6E4DD] bg-white px-5">
          <button
            type="button"
            onClick={() => setTab('pending')}
            className={`flex items-center justify-center gap-1.5 border-b-2 py-3 text-xs font-semibold transition cursor-pointer ${
              tab === 'pending'
                ? 'border-[#0F766E] text-[#0F766E]'
                : 'border-transparent text-[#71717A] hover:text-[#18181B]'
            }`}
          >
            Pending Queue
            {pendingBusinesses.length > 0 && (
              <span className="rounded-full bg-[#B45309] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                {pendingBusinesses.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab('freshness')}
            className={`flex items-center justify-center gap-1.5 border-b-2 py-3 text-xs font-semibold transition cursor-pointer ${
              tab === 'freshness'
                ? 'border-[#0F766E] text-[#0F766E]'
                : 'border-transparent text-[#71717A] hover:text-[#18181B]'
            }`}
          >
            Freshness Health
            {staleCount > 0 && (
              <span className="rounded-full bg-[#FEE2E2] px-1.5 py-0.5 text-[10px] font-bold text-[#991B1B] tabular-nums">
                {staleCount} stale
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab('leads')}
            className={`flex items-center justify-center gap-1.5 border-b-2 py-3 text-xs font-semibold transition cursor-pointer ${
              tab === 'leads'
                ? 'border-[#0F766E] text-[#0F766E]'
                : 'border-transparent text-[#71717A] hover:text-[#18181B]'
            }`}
          >
            Leads &amp; Calls
            {newLeadsCount + openCallbacksCount > 0 && (
              <span className="rounded-full bg-[#1E3A5F] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                {newLeadsCount + openCallbacksCount}
              </span>
            )}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 slim-scroll">
          {tab === 'pending' && (
            <div className="space-y-3">
              {pendingBusinesses.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#D6D3CB] bg-white p-10 text-center">
                  <Check className="mx-auto h-7 w-7 text-[#0F766E]" />
                  <p className="mt-2 font-display text-sm font-bold text-[#18181B]">
                    All caught up!
                  </p>
                  <p className="text-xs text-[#71717A]">
                    No pending submissions right now. Try adding a business via &ldquo;List Business&rdquo;.
                  </p>
                </div>
              ) : (
                pendingBusinesses.map((biz) => {
                  const zone = ZONE_MAP[biz.areaId];
                  const cat = CATEGORY_MAP[biz.category];
                  return (
                    <div
                      key={biz.id}
                      className="rounded-2xl border border-[#E6E4DD] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                            <span
                              className="rounded px-1.5 py-0.5"
                              style={{ backgroundColor: cat.bgSoft, color: cat.ink }}
                            >
                              {cat.shortLabel}
                            </span>
                            <span className="rounded bg-[#F0EFE9] px-1.5 py-0.5 text-[#52525B]">
                              {zone?.shortName}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 uppercase ${
                                biz.status === 'needs_review'
                                  ? 'bg-[#FEE2E2] text-[#991B1B]'
                                  : 'bg-[#FEF3C7] text-[#92400E]'
                              }`}
                            >
                              {biz.status === 'needs_review' ? 'Needs Edits' : 'Pending Review'}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-sm font-bold text-[#18181B]">
                            {biz.name}
                          </h3>
                          <p className="text-xs text-[#52525B]">{biz.tagline}</p>
                        </div>
                        {biz.seekingInvestment && (
                          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#92400E] tabular-nums">
                            Ask: {formatINR(biz.fundingAsk)}
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#71717A]">
                        <span>Owner: {biz.ownerName}</span>
                        <span>Phone: {biz.contact.phone}</span>
                        {biz.submittedAt && <span>Submitted: {formatShortDate(biz.submittedAt)}</span>}
                      </div>

                      {biz.moderationNote && (
                        <p className="mt-2 rounded-lg bg-[#FFF1F2] px-2.5 py-1.5 text-[11px] text-[#9F1239]">
                          Note: {biz.moderationNote}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#F0EFE9] pt-3">
                        <button
                          type="button"
                          onClick={() => approveBusiness(biz.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0D615B] cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve &amp; Publish
                        </button>
                        <button
                          type="button"
                          onClick={() => flagBusiness(biz.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#52525B] hover:bg-[#F0EFE9] cursor-pointer"
                        >
                          Request Edits
                        </button>
                        <button
                          type="button"
                          onClick={() => archiveBusiness(biz.id)}
                          className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#71717A] hover:bg-[#FEE2E2] hover:text-[#991B1B] cursor-pointer"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          Archive
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'freshness' && (
            <div className="space-y-2.5">
              <div className="mb-3 rounded-xl border border-[#E6E4DD] bg-white p-3 text-xs text-[#52525B]">
                Listings older than <strong>60 days</strong> without owner confirmation are flagged automatically so visitors and investors always see trustworthy Hyderabad data.
              </div>
              {freshnessList.map((biz) => {
                const age = daysSince(biz.lastVerifiedAt);
                const stale = biz.status === 'published' && isStale(biz.lastVerifiedAt);
                const archived = biz.status === 'archived';
                return (
                  <div
                    key={biz.id}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                      stale
                        ? 'border-[#FCD34D] bg-[#FFFBEB]'
                        : archived
                        ? 'border-[#E6E4DD] bg-[#F4F3EE] opacity-75'
                        : 'border-[#E6E4DD] bg-white'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display text-xs font-bold text-[#18181B]">
                          {biz.name}
                        </span>
                        {stale && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[10px] font-bold text-[#991B1B] tabular-nums">
                            <AlertTriangle className="h-2.5 w-2.5" />
                            {age}d old
                          </span>
                        )}
                        {archived && (
                          <span className="rounded-full bg-[#E4E4E7] px-2 py-0.5 text-[10px] font-semibold text-[#52525B]">
                            Archived
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#71717A]">
                        {ZONE_MAP[biz.areaId]?.shortName} · Verified {formatShortDate(biz.lastVerifiedAt)}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {archived ? (
                        <button
                          type="button"
                          onClick={() => restoreBusiness(biz.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#D6D3CB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#18181B] hover:bg-[#F0EFE9] cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Restore
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => verifyBusiness(biz.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0D615B] cursor-pointer"
                          >
                            <BadgeCheck className="h-3 w-3" />
                            Verify Today
                          </button>
                          <button
                            type="button"
                            onClick={() => sendFreshnessReminder(biz.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DD] bg-white px-2 py-1 text-[11px] font-semibold text-[#52525B] hover:bg-[#F0EFE9] cursor-pointer"
                            title="Send 90-day check-in reminder"
                          >
                            <Bell className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => archiveBusiness(biz.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DD] bg-white px-2 py-1 text-[11px] font-semibold text-[#71717A] hover:bg-[#FEE2E2] hover:text-[#991B1B] cursor-pointer"
                            title="Archive listing"
                          >
                            <Archive className="h-3 w-3" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'leads' && (
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#52525B]">
                  <Inbox className="h-3.5 w-3.5" />
                  Investor Connection Requests ({leads.length})
                </div>
                <div className="space-y-2.5">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-xl border border-[#E6E4DD] bg-white p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-xs font-bold text-[#18181B]">
                            {lead.investorName}{' '}
                            <span className="font-normal text-[#71717A]">· {lead.investorType}</span>
                          </div>
                          <div className="text-[11px] font-semibold text-[#B45309]">
                            For: {lead.businessName} · Ticket: {lead.ticketSize}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleLeadStatus(lead.id)}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                            lead.status === 'new'
                              ? 'bg-[#1E3A5F] text-white'
                              : 'bg-[#E6F4F1] text-[#0F766E]'
                          }`}
                        >
                          {lead.status === 'new' ? 'New' : 'Contacted'}
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-[#52525B]">{lead.message}</p>
                      <div className="mt-1.5 text-[10px] text-[#71717A]">
                        {lead.investorEmail} · {formatShortDate(lead.createdAt)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#52525B]">
                  <PhoneCall className="h-3.5 w-3.5" />
                  Assisted Onboarding Callbacks ({callbacks.length})
                </div>
                <div className="space-y-2.5">
                  {callbacks.map((cb) => (
                    <div
                      key={cb.id}
                      className="rounded-xl border border-[#E6E4DD] bg-white p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-xs font-bold text-[#18181B]">
                            {cb.businessName}
                          </div>
                          <div className="text-[11px] text-[#52525B]">
                            {cb.contactName} · {cb.phone} · {ZONE_MAP[cb.areaId]?.shortName}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCallbackStatus(cb.id)}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                            cb.status === 'open'
                              ? 'bg-[#FEF3C7] text-[#92400E]'
                              : 'bg-[#E6F4F1] text-[#0F766E]'
                          }`}
                        >
                          {cb.status === 'open' ? 'Open' : 'Scheduled'}
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#52525B]">{cb.notes}</p>
                      <div className="mt-1 text-[10px] text-[#71717A]">Slot: {cb.bestTime}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
