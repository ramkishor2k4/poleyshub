import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  PlusCircle,
  X,
} from 'lucide-react';
import { CATEGORIES, HYD_ZONES, STAGE_LABELS } from '../config/site';
import { useDirectory } from '../store/useDirectoryStore';
import type { BusinessCategory, BusinessStage } from '../types/domain';

type ModalTab = 'wizard' | 'callback';

export const SubmitBusinessModal: React.FC = () => {
  const { isSubmitOpen, setIsSubmitOpen, submitBusiness, submitCallback, setIsAdminOpen } =
    useDirectory();

  const [tab, setTab] = useState<ModalTab>('wizard');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  // Wizard fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('food');
  const [areaId, setAreaId] = useState('hitec');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState('9:30 AM – 9:00 PM');
  const [offeringsText, setOfferingsText] = useState('');
  const [seekingInvestment, setSeekingInvestment] = useState(true);
  const [stage, setStage] = useState<BusinessStage>('early_revenue');
  const [fundingLakhs, setFundingLakhs] = useState('75');
  const [equityOffered, setEquityOffered] = useState('10%–12% Equity');
  const [monthlyRevenueBand, setMonthlyRevenueBand] = useState('₹5L – ₹8L');
  const [hasPitchDeck, setHasPitchDeck] = useState(true);
  const [ndaRequired, setNdaRequired] = useState(true);

  // Callback fields
  const [cbName, setCbName] = useState('');
  const [cbBusiness, setCbBusiness] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbArea, setCbArea] = useState('jubilee');
  const [cbTime, setCbTime] = useState('Afternoon (2 PM – 5 PM)');
  const [cbNotes, setCbNotes] = useState('');

  if (!isSubmitOpen) return null;

  const resetAndClose = () => {
    setSubmittedName(null);
    setStep(1);
    setIsSubmitOpen(false);
  };

  const canAdvanceStep1 = name.trim().length > 1 && ownerName.trim().length > 1 && phone.trim().length > 5;
  const canAdvanceStep2 = tagline.trim().length > 3;

  const handleWizardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const askNumber = Math.max(0, Number(fundingLakhs) || 0) * 100000;
    const offerings = offeringsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const created = submitBusiness({
      name,
      category,
      areaId,
      ownerName,
      phone,
      email: email || 'contact@example.com',
      whatsapp: phone.replace(/\D/g, ''),
      address,
      tagline,
      description,
      hours,
      offerings,
      seekingInvestment,
      stage,
      fundingAsk: seekingInvestment ? askNumber : 0,
      equityOffered,
      monthlyRevenueBand,
      hasPitchDeck,
      ndaRequired,
    });
    setSubmittedName(created.name);
    setName('');
    setOwnerName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setTagline('');
    setDescription('');
    setOfferingsText('');
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return;
    submitCallback({
      contactName: cbName.trim(),
      businessName: cbBusiness.trim() || 'Business Inquiry',
      phone: cbPhone.trim(),
      areaId: cbArea,
      bestTime: cbTime,
      notes: cbNotes.trim() || 'Requested assisted onboarding call.',
    });
    setSubmittedName(cbBusiness.trim() || cbName.trim());
    setCbName('');
    setCbBusiness('');
    setCbPhone('');
    setCbNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={resetAndClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="List your business"
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white shadow-2xl animate-modal-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E6E4DD] bg-[#FAF9F5] px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#18181B]">
              Add a Hyderabad Business
            </h2>
            <p className="text-xs text-[#52525B]">
              Submissions go through Admin review before appearing live in the directory.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-full p-1.5 text-[#71717A] hover:bg-[#EAE8E0] hover:text-[#18181B] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Success Confirmation */}
        {submittedName ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E6F4F1] text-[#0F766E]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[#18181B]">
              {tab === 'wizard' ? 'Sent to Review Queue!' : 'Callback Scheduled!'}
            </h3>
            <p className="mt-1.5 text-sm text-[#52525B]">
              {tab === 'wizard' ? (
                <>
                  <strong>{submittedName}</strong> is saved as <code className="rounded bg-[#F0EFE9] px-1">pending</code>. Open the Admin Panel to approve and watch it appear live in the Hyderabad directory.
                </>
              ) : (
                <>
                  Our Hyderabad onboarding team received the request for{' '}
                  <strong>{submittedName}</strong> and logged it in Admin → Leads.
                </>
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  resetAndClose();
                  setIsAdminOpen(true);
                }}
                className="rounded-xl bg-[#18181B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
              >
                Open Admin Panel
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-xl border border-[#E6E4DD] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] hover:bg-[#F0EFE9] cursor-pointer"
              >
                Back to Directory
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Tabs: Self-serve Wizard vs Assisted Callback */}
            <div className="grid grid-cols-2 border-b border-[#E6E4DD] px-5 pt-3">
              <button
                type="button"
                onClick={() => setTab('wizard')}
                className={`flex items-center justify-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition cursor-pointer ${
                  tab === 'wizard'
                    ? 'border-[#0F766E] text-[#0F766E]'
                    : 'border-transparent text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Submit Listing (3 Steps)
              </button>
              <button
                type="button"
                onClick={() => setTab('callback')}
                className={`flex items-center justify-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition cursor-pointer ${
                  tab === 'callback'
                    ? 'border-[#B45309] text-[#B45309]'
                    : 'border-transparent text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Prefer a Callback?
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 slim-scroll">
              {tab === 'wizard' ? (
                <form onSubmit={handleWizardSubmit} className="space-y-4">
                  {/* Progress indicator */}
                  <div className="flex items-center gap-2 text-[11px] font-semibold">
                    {[
                      { num: 1, label: 'Basics & Zone' },
                      { num: 2, label: 'Visitor Info' },
                      { num: 3, label: 'Investor Info' },
                    ].map((s) => (
                      <div key={s.num} className="flex flex-1 flex-col gap-1">
                        <div
                          className={`h-1.5 w-full rounded-full transition ${
                            step >= s.num ? 'bg-[#0F766E]' : 'bg-[#EAE8E0]'
                          }`}
                        />
                        <span className={step === s.num ? 'text-[#0F766E]' : 'text-[#71717A]'}>
                          {s.num}. {s.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {step === 1 && (
                    <div className="space-y-3 pt-1">
                      <Field label="Business Name *">
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Banjara Artisan Bakery"
                          className={inputCls}
                        />
                      </Field>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Field label="Hyderabad Zone *">
                          <select value={areaId} onChange={(e) => setAreaId(e.target.value)} className={inputCls}>
                            {HYD_ZONES.map((z) => (
                              <option key={z.id} value={z.id}>
                                {z.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Sector / Category *">
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                            className={inputCls}
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Field label="Owner / Founder Name *">
                          <input
                            required
                            value={ownerName}
                            onChange={(e) => setOwnerName(e.target.value)}
                            placeholder="Full name"
                            className={inputCls}
                          />
                        </Field>
                        <Field label="Phone / WhatsApp *">
                          <input
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98480 XXXXX"
                            className={inputCls}
                          />
                        </Field>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Field label="Email">
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="owner@business.com"
                            className={inputCls}
                          />
                        </Field>
                        <Field label="Landmark / Street Address">
                          <input
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Road No., area..."
                            className={inputCls}
                          />
                        </Field>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-3 pt-1">
                      <Field label="One-line Tagline *">
                        <input
                          required
                          value={tagline}
                          onChange={(e) => setTagline(e.target.value)}
                          placeholder="What makes this business stand out?"
                          className={inputCls}
                        />
                      </Field>
                      <Field label="Description">
                        <textarea
                          rows={3}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Share a quick story, customer base, or flagship location details..."
                          className={inputCls}
                        />
                      </Field>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Field label="Operating Hours">
                          <input
                            value={hours}
                            onChange={(e) => setHours(e.target.value)}
                            placeholder="9:30 AM – 9:00 PM"
                            className={inputCls}
                          />
                        </Field>
                        <Field label="Key Offerings (comma separated)">
                          <input
                            value={offeringsText}
                            onChange={(e) => setOfferingsText(e.target.value)}
                            placeholder="Sourdough, Catering, Coffee"
                            className={inputCls}
                          />
                        </Field>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-3 pt-1">
                      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] p-3">
                        <div>
                          <div className="text-xs font-bold text-[#18181B]">
                            Open to Investors / Funding?
                          </div>
                          <div className="text-[11px] text-[#71717A]">
                            Shows this venture inside Investor View with funding ask &amp; growth
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={seekingInvestment}
                          onChange={(e) => setSeekingInvestment(e.target.checked)}
                          className="h-4 w-4 accent-[#B45309]"
                        />
                      </label>

                      {seekingInvestment && (
                        <>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <Field label="Stage">
                              <select
                                value={stage}
                                onChange={(e) => setStage(e.target.value as BusinessStage)}
                                className={inputCls}
                              >
                                {(Object.keys(STAGE_LABELS) as BusinessStage[]).map((k) => (
                                  <option key={k} value={k}>
                                    {STAGE_LABELS[k]}
                                  </option>
                                ))}
                              </select>
                            </Field>
                            <Field label="Funding Ask (₹ Lakhs)">
                              <input
                                type="number"
                                min={1}
                                value={fundingLakhs}
                                onChange={(e) => setFundingLakhs(e.target.value)}
                                placeholder="e.g., 75 for ₹75L"
                                className={inputCls}
                              />
                            </Field>
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <Field label="Equity / Terms">
                              <input
                                value={equityOffered}
                                onChange={(e) => setEquityOffered(e.target.value)}
                                placeholder="10%–12% Equity"
                                className={inputCls}
                              />
                            </Field>
                            <Field label="Monthly Revenue Band">
                              <input
                                value={monthlyRevenueBand}
                                onChange={(e) => setMonthlyRevenueBand(e.target.value)}
                                placeholder="₹5L – ₹8L"
                                className={inputCls}
                              />
                            </Field>
                          </div>
                          <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#3F3F46]">
                            <label className="inline-flex cursor-pointer items-center gap-2">
                              <input
                                type="checkbox"
                                checked={hasPitchDeck}
                                onChange={(e) => setHasPitchDeck(e.target.checked)}
                                className="accent-[#1E3A5F]"
                              />
                              Pitch deck ready
                            </label>
                            <label className="inline-flex cursor-pointer items-center gap-2">
                              <input
                                type="checkbox"
                                checked={ndaRequired}
                                onChange={(e) => setNdaRequired(e.target.checked)}
                                className="accent-[#1E3A5F]"
                              />
                              Require NDA gate
                            </label>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between border-t border-[#E6E4DD] pt-4">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#E6E4DD] px-3.5 py-2 text-xs font-semibold text-[#18181B] hover:bg-[#F0EFE9] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#71717A]">Step {step} of 3</span>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        disabled={step === 1 ? !canAdvanceStep1 : !canAdvanceStep2}
                        onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0D615B] disabled:opacity-40 cursor-pointer"
                      >
                        Next Step
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#18181B] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#27272A] cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Submit for Review
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-3 pt-1">
                  <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-[#78350F]">
                    Perfect for busy or traditional business owners. Our team collects photos, verifies the address, and publishes the listing for you.
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Your Name *">
                      <input
                        required
                        value={cbName}
                        onChange={(e) => setCbName(e.target.value)}
                        placeholder="Full name"
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Business Name">
                      <input
                        value={cbBusiness}
                        onChange={(e) => setCbBusiness(e.target.value)}
                        placeholder="Shop / Company name"
                        className={inputCls}
                      />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Phone / WhatsApp *">
                      <input
                        required
                        value={cbPhone}
                        onChange={(e) => setCbPhone(e.target.value)}
                        placeholder="+91 98480 XXXXX"
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Hyderabad Zone">
                      <select value={cbArea} onChange={(e) => setCbArea(e.target.value)} className={inputCls}>
                        {HYD_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.shortName}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Preferred Callback Slot">
                    <select value={cbTime} onChange={(e) => setCbTime(e.target.value)} className={inputCls}>
                      <option>Morning (10 AM – 1 PM)</option>
                      <option>Afternoon (2 PM – 5 PM)</option>
                      <option>Evening (5 PM – 8 PM)</option>
                    </select>
                  </Field>
                  <Field label="Notes (optional)">
                    <textarea
                      rows={2}
                      value={cbNotes}
                      onChange={(e) => setCbNotes(e.target.value)}
                      placeholder="Seeking investors, franchise partners, or visitor discovery..."
                      className={inputCls}
                    />
                  </Field>
                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#92400E] cursor-pointer"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Request Assisted Callback
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const inputCls =
  'w-full rounded-xl border border-[#E6E4DD] bg-[#FAF9F5] px-3 py-2 text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#0F766E] focus:bg-white focus:outline-none';

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block space-y-1">
    <span className="text-[11px] font-semibold text-[#52525B]">{label}</span>
    {children}
  </label>
);
