import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { SITE_CONFIG, ZONE_MAP } from '../config/site';
import { SEED_BUSINESSES, SEED_CALLBACKS, SEED_LEADS } from '../data/seedBusinesses';
import type {
  Business,
  CallbackRequest,
  FilterState,
  InvestorLead,
  NewBusinessSubmission,
  ToastMessage,
  ViewMode,
} from '../types/domain';

interface PersistedState {
  businesses: Business[];
  leads: InvestorLead[];
  callbacks: CallbackRequest[];
  bookmarks: string[];
}

interface DirectoryContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  businesses: Business[];
  publishedBusinesses: Business[];
  filteredBusinesses: Business[];
  pendingBusinesses: Business[];
  leads: InvestorLead[];
  callbacks: CallbackRequest[];
  bookmarks: string[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  selectedBusinessId: string | null;
  setSelectedBusinessId: (id: string | null) => void;
  selectedBusiness: Business | null;
  // Modals / Drawers
  isSubmitOpen: boolean;
  setIsSubmitOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  // Actions
  submitBusiness: (payload: NewBusinessSubmission) => Business;
  submitCallback: (payload: Omit<CallbackRequest, 'id' | 'createdAt' | 'status'>) => void;
  submitInvestorLead: (payload: Omit<InvestorLead, 'id' | 'createdAt' | 'status'>) => void;
  approveBusiness: (id: string) => void;
  flagBusiness: (id: string, note?: string) => void;
  verifyBusiness: (id: string) => void;
  archiveBusiness: (id: string) => void;
  restoreBusiness: (id: string) => void;
  sendFreshnessReminder: (id: string) => void;
  toggleLeadStatus: (id: string) => void;
  toggleCallbackStatus: (id: string) => void;
  toggleBookmark: (id: string) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

const DEFAULT_FILTERS: FilterState = {
  areaId: 'all',
  category: 'all',
  search: '',
  verifiedOnly: false,
  seekingOnly: false,
  sortBy: 'featured',
};

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.storageKey);
    if (!raw) {
      return {
        businesses: SEED_BUSINESSES,
        leads: SEED_LEADS,
        callbacks: SEED_CALLBACKS,
        bookmarks: ['hyd-01', 'hyd-02'],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      businesses: Array.isArray(parsed.businesses) && parsed.businesses.length > 0 ? parsed.businesses : SEED_BUSINESSES,
      leads: Array.isArray(parsed.leads) ? parsed.leads : SEED_LEADS,
      callbacks: Array.isArray(parsed.callbacks) ? parsed.callbacks : SEED_CALLBACKS,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    };
  } catch {
    return {
      businesses: SEED_BUSINESSES,
      leads: SEED_LEADS,
      callbacks: SEED_CALLBACKS,
      bookmarks: [],
    };
  }
}

const DirectoryContext = createContext<DirectoryContextValue | null>(null);

export const DirectoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadState());
  const [mode, setMode] = useState<ViewMode>('visitor');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SITE_CONFIG.storageKey, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [persisted]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const publishedBusinesses = useMemo(
    () => persisted.businesses.filter((b) => b.status === 'published'),
    [persisted.businesses]
  );

  const pendingBusinesses = useMemo(
    () => persisted.businesses.filter((b) => b.status === 'pending' || b.status === 'needs_review'),
    [persisted.businesses]
  );

  const filteredBusinesses = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = publishedBusinesses.filter((b) => {
      if (filters.areaId !== 'all' && b.areaId !== filters.areaId) return false;
      if (filters.category !== 'all' && b.category !== filters.category) return false;
      if (filters.verifiedOnly && !b.verified) return false;
      if (filters.seekingOnly && !b.seekingInvestment) return false;
      if (q) {
        const zoneName = ZONE_MAP[b.areaId]?.name.toLowerCase() ?? '';
        const haystack = [
          b.name,
          b.tagline,
          b.description,
          b.address,
          b.category,
          zoneName,
          ...b.offerings,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'growth':
        sorted.sort((a, b) => b.yoyGrowthPct - a.yoyGrowthPct);
        break;
      case 'funding_desc':
        sorted.sort((a, b) => b.fundingAsk - a.fundingAsk);
        break;
      case 'newest':
        sorted.sort((a, b) => b.foundedYear - a.foundedYear || b.lastVerifiedAt.localeCompare(a.lastVerifiedAt));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => {
          if (mode === 'investor') {
            if (a.seekingInvestment !== b.seekingInvestment) return a.seekingInvestment ? -1 : 1;
          }
          if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
          return b.rating - a.rating;
        });
    }
    return sorted;
  }, [publishedBusinesses, filters, mode]);

  const selectedBusiness = useMemo(
    () => persisted.businesses.find((b) => b.id === selectedBusinessId) ?? null,
    [persisted.businesses, selectedBusinessId]
  );

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const submitBusiness = useCallback(
    (payload: NewBusinessSubmission): Business => {
      const zone = ZONE_MAP[payload.areaId];
      const nowIso = new Date('2026-12-23T12:00:00Z').toISOString();
      const monthlyBase = payload.seekingInvestment ? Math.max(2, Math.round(payload.fundingAsk / 1500000)) : 5;

      const created: Business = {
        id: `hyd-u-${Date.now().toString(36)}`,
        name: payload.name.trim(),
        tagline: payload.tagline.trim(),
        description: payload.description.trim() || payload.tagline.trim(),
        areaId: payload.areaId,
        category: payload.category,
        address: payload.address.trim() || `${zone?.name ?? 'Hyderabad'}`,
        foundedYear: 2025,
        teamSize: 8,
        hours: payload.hours.trim() || '10:00 AM – 8:00 PM',
        rating: 4.7,
        reviewCount: 1,
        offerings: payload.offerings.length ? payload.offerings : ['New Listing'],
        contact: {
          phone: payload.phone.trim(),
          email: payload.email.trim(),
          whatsapp: payload.whatsapp?.trim() || undefined,
        },
        stage: payload.stage,
        seekingInvestment: payload.seekingInvestment,
        fundingAsk: payload.seekingInvestment ? payload.fundingAsk : 0,
        equityOffered: payload.seekingInvestment ? payload.equityOffered || 'Open to discuss' : 'Not raising',
        monthlyRevenueBand: payload.monthlyRevenueBand || 'Shared on request',
        yoyGrowthPct: payload.seekingInvestment ? 65 : 20,
        tractionSeries: [
          { month: 'Jul', value: Number((monthlyBase * 0.6).toFixed(1)) },
          { month: 'Aug', value: Number((monthlyBase * 0.72).toFixed(1)) },
          { month: 'Sep', value: Number((monthlyBase * 0.8).toFixed(1)) },
          { month: 'Oct', value: Number((monthlyBase * 0.88).toFixed(1)) },
          { month: 'Nov', value: Number((monthlyBase * 0.95).toFixed(1)) },
          { month: 'Dec', value: Number(monthlyBase.toFixed(1)) },
        ],
        useOfFunds: payload.seekingInvestment
          ? [
              { label: 'Operations & expansion', pct: 50 },
              { label: 'Growth & customer acquisition', pct: 30 },
              { label: 'Working capital', pct: 20 },
            ]
          : [],
        hasPitchDeck: payload.hasPitchDeck,
        ndaRequired: payload.ndaRequired,
        status: 'pending',
        verified: false,
        lastVerifiedAt: nowIso,
        submittedAt: nowIso,
        ownerName: payload.ownerName.trim(),
        accentHue: Math.floor(Math.random() * 360),
      };

      setPersisted((prev) => ({ ...prev, businesses: [created, ...prev.businesses] }));
      pushToast({
        title: 'Submitted for review',
        description: `${created.name} is now waiting in the Admin Queue.`,
        tone: 'success',
      });
      return created;
    },
    [pushToast]
  );

  const submitCallback = useCallback(
    (payload: Omit<CallbackRequest, 'id' | 'createdAt' | 'status'>) => {
      const entry: CallbackRequest = {
        ...payload,
        id: `cb-${Date.now().toString(36)}`,
        createdAt: new Date('2026-12-23T12:00:00Z').toISOString(),
        status: 'open',
      };
      setPersisted((prev) => ({ ...prev, callbacks: [entry, ...prev.callbacks] }));
      pushToast({
        title: 'Callback requested',
        description: `Our Hyderabad onboarding team will reach out to ${payload.contactName}.`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const submitInvestorLead = useCallback(
    (payload: Omit<InvestorLead, 'id' | 'createdAt' | 'status'>) => {
      const entry: InvestorLead = {
        ...payload,
        id: `lead-${Date.now().toString(36)}`,
        createdAt: new Date('2026-12-23T12:00:00Z').toISOString(),
        status: 'new',
      };
      setPersisted((prev) => ({ ...prev, leads: [entry, ...prev.leads] }));
      pushToast({
        title: 'Connection request sent',
        description: `Logged in Admin Leads for ${payload.businessName}.`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const approveBusiness = useCallback(
    (id: string) => {
      const nowIso = new Date('2026-12-23T12:00:00Z').toISOString();
      let name = 'Business';
      setPersisted((prev) => ({
        ...prev,
        businesses: prev.businesses.map((b) => {
          if (b.id !== id) return b;
          name = b.name;
          return { ...b, status: 'published', verified: true, lastVerifiedAt: nowIso, moderationNote: undefined };
        }),
      }));
      pushToast({
        title: 'Listing published live',
        description: `${name} now appears in the live Hyderabad directory.`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const flagBusiness = useCallback(
    (id: string, note = 'Please verify updated address & contact details.') => {
      setPersisted((prev) => ({
        ...prev,
        businesses: prev.businesses.map((b) =>
          b.id === id ? { ...b, status: 'needs_review', moderationNote: note } : b
        ),
      }));
      pushToast({
        title: 'Flagged for edits',
        description: 'Owner edit request recorded in moderation queue.',
        tone: 'warning',
      });
    },
    [pushToast]
  );

  const verifyBusiness = useCallback(
    (id: string) => {
      const nowIso = new Date('2026-12-23T12:00:00Z').toISOString();
      setPersisted((prev) => ({
        ...prev,
        businesses: prev.businesses.map((b) =>
          b.id === id ? { ...b, verified: true, lastVerifiedAt: nowIso } : b
        ),
      }));
      pushToast({
        title: 'Marked verified today',
        description: 'Freshness badge updated and stale warning cleared.',
        tone: 'success',
      });
    },
    [pushToast]
  );

  const archiveBusiness = useCallback(
    (id: string) => {
      setPersisted((prev) => ({
        ...prev,
        businesses: prev.businesses.map((b) => (b.id === id ? { ...b, status: 'archived' } : b)),
      }));
      if (selectedBusinessId === id) setSelectedBusinessId(null);
      pushToast({
        title: 'Listing archived',
        description: 'Hidden from public directory; kept safely for history.',
        tone: 'info',
      });
    },
    [pushToast, selectedBusinessId]
  );

  const restoreBusiness = useCallback(
    (id: string) => {
      setPersisted((prev) => ({
        ...prev,
        businesses: prev.businesses.map((b) => (b.id === id ? { ...b, status: 'pending' } : b)),
      }));
      pushToast({
        title: 'Moved to Pending Queue',
        description: 'Re-verify details before publishing live.',
        tone: 'info',
      });
    },
    [pushToast]
  );

  const sendFreshnessReminder = useCallback(
    (id: string) => {
      const biz = persisted.businesses.find((b) => b.id === id);
      pushToast({
        title: 'Check-in reminder sent (demo)',
        description: biz
          ? `1-click WhatsApp/Email confirmation dispatched to ${biz.ownerName}.`
          : 'Freshness reminder simulated.',
        tone: 'info',
      });
    },
    [persisted.businesses, pushToast]
  );

  const toggleLeadStatus = useCallback((id: string) => {
    setPersisted((prev) => ({
      ...prev,
      leads: prev.leads.map((l) =>
        l.id === id ? { ...l, status: l.status === 'new' ? 'contacted' : 'new' } : l
      ),
    }));
  }, []);

  const toggleCallbackStatus = useCallback((id: string) => {
    setPersisted((prev) => ({
      ...prev,
      callbacks: prev.callbacks.map((c) =>
        c.id === id ? { ...c, status: c.status === 'open' ? 'scheduled' : 'open' } : c
      ),
    }));
  }, []);

  const toggleBookmark = useCallback(
    (id: string) => {
      setPersisted((prev) => {
        const exists = prev.bookmarks.includes(id);
        return {
          ...prev,
          bookmarks: exists ? prev.bookmarks.filter((item) => item !== id) : [...prev.bookmarks, id],
        };
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    window.localStorage.removeItem(SITE_CONFIG.storageKey);
    setPersisted({
      businesses: SEED_BUSINESSES,
      leads: SEED_LEADS,
      callbacks: SEED_CALLBACKS,
      bookmarks: ['hyd-01', 'hyd-02'],
    });
    setFilters(DEFAULT_FILTERS);
    setSelectedBusinessId(null);
    pushToast({
      title: 'Demo data reset',
      description: 'Restored original Hyderabad sample listings.',
      tone: 'info',
    });
  }, [pushToast]);

  const value: DirectoryContextValue = {
    mode,
    setMode,
    businesses: persisted.businesses,
    publishedBusinesses,
    filteredBusinesses,
    pendingBusinesses,
    leads: persisted.leads,
    callbacks: persisted.callbacks,
    bookmarks: persisted.bookmarks,
    filters,
    setFilters,
    resetFilters,
    selectedBusinessId,
    setSelectedBusinessId,
    selectedBusiness,
    isSubmitOpen,
    setIsSubmitOpen,
    isAdminOpen,
    setIsAdminOpen,
    submitBusiness,
    submitCallback,
    submitInvestorLead,
    approveBusiness,
    flagBusiness,
    verifyBusiness,
    archiveBusiness,
    restoreBusiness,
    sendFreshnessReminder,
    toggleLeadStatus,
    toggleCallbackStatus,
    toggleBookmark,
    resetDemoData,
    toasts,
    dismissToast,
    pushToast,
  };

  return <DirectoryContext.Provider value={value}>{children}</DirectoryContext.Provider>;
};

export function useDirectory(): DirectoryContextValue {
  const ctx = useContext(DirectoryContext);
  if (!ctx) throw new Error('useDirectory must be used inside DirectoryProvider');
  return ctx;
}
