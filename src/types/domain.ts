export type ViewMode = 'visitor' | 'investor';
export type ListingStatus = 'published' | 'pending' | 'needs_review' | 'archived';

export type BusinessCategory =
  | 'food'
  | 'retail'
  | 'tech'
  | 'wellness'
  | 'manufacturing'
  | 'services';

export type BusinessStage = 'idea' | 'early_revenue' | 'growth' | 'profitable';

export type SortOption = 'featured' | 'rating' | 'growth' | 'funding_desc' | 'newest';

export interface AreaZone {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  landmark: string;
  tint: string;
}

export interface CategoryMeta {
  id: BusinessCategory;
  label: string;
  shortLabel: string;
  color: string;
  bgSoft: string;
  ink: string;
}

export interface TractionPoint {
  month: string;
  value: number; // monthly revenue index in INR Lakhs
}

export interface UseOfFundsItem {
  label: string;
  pct: number;
}

export interface Business {
  id: string;
  name: string;
  tagline: string;
  description: string;
  areaId: string;
  category: BusinessCategory;
  address: string;
  foundedYear: number;
  teamSize: number;
  // Visitor-facing details
  hours: string;
  rating: number;
  reviewCount: number;
  offerings: string[];
  contact: {
    phone: string;
    email: string;
    whatsapp?: string;
    website?: string;
  };
  // Investor-facing details
  stage: BusinessStage;
  seekingInvestment: boolean;
  fundingAsk: number; // INR in raw rupees (e.g., 15000000 = ₹1.5 Cr)
  equityOffered: string;
  monthlyRevenueBand: string;
  yoyGrowthPct: number;
  tractionSeries: TractionPoint[];
  useOfFunds: UseOfFundsItem[];
  hasPitchDeck: boolean;
  ndaRequired: boolean;
  // Maintenance & moderation fields
  status: ListingStatus;
  verified: boolean;
  lastVerifiedAt: string; // ISO date string
  ownerName: string;
  featured?: boolean;
  accentHue: number;
  isPlaceholder?: boolean;
  submittedAt?: string;
  moderationNote?: string;
}

export interface InvestorLead {
  id: string;
  businessId: string;
  businessName: string;
  investorName: string;
  investorEmail: string;
  investorType: 'Angel Investor' | 'VC / Fund' | 'Strategic Partner' | 'Family Office' | 'HNI / Local';
  ticketSize: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted';
}

export interface CallbackRequest {
  id: string;
  contactName: string;
  businessName: string;
  phone: string;
  areaId: string;
  bestTime: string;
  notes: string;
  createdAt: string;
  status: 'open' | 'scheduled';
}

export interface FilterState {
  areaId: string | 'all';
  category: BusinessCategory | 'all';
  search: string;
  verifiedOnly: boolean;
  seekingOnly: boolean;
  sortBy: SortOption;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'warning';
}

export interface NewBusinessSubmission {
  name: string;
  tagline: string;
  description: string;
  areaId: string;
  category: BusinessCategory;
  address: string;
  ownerName: string;
  phone: string;
  email: string;
  whatsapp?: string;
  hours: string;
  offerings: string[];
  seekingInvestment: boolean;
  stage: BusinessStage;
  fundingAsk: number;
  equityOffered: string;
  monthlyRevenueBand: string;
  hasPitchDeck: boolean;
  ndaRequired: boolean;
}
