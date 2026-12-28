export type Locale = "en" | "ar";

export type LocalizedText = {
  en: string;
  ar: string;
};

export type AudienceSegment = "individuals" | "businesses" | "partners";

export type PlanCategory =
  | "life"
  | "savings"
  | "accident-health"
  | "employee-benefits"
  | "credit-life";

export interface InsurancePlan {
  id: string;
  slug: string;
  audience: AudienceSegment;
  category: PlanCategory;
  badge?: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  currency: ("EGP" | "USD")[];
  minTermYears: number;
  maxTermYears: number;
  highlights: { en: string[]; ar: string[] };
  idealFor: LocalizedText;
  officialPathEn: string;
  officialPathAr: string;
  imageUrl?: string;
  featured?: boolean;
}

export interface FundStrategy {
  id: "aggressive" | "balanced" | "conservative" | "islamic" | "gold";
  name: LocalizedText;
  riskLevel: LocalizedText;
  annualReturnEstimate: number;
  description: LocalizedText;
  allocation: { label: LocalizedText; percent: number; color: string }[];
  series: number[]; // 12-month illustrative index starting at 100
  pdfUrl: string;
}

export interface MedicalProvider {
  id: string;
  name: string;
  designation: string; // street address
  address2: string; // district / city
  governorate: string;
  category: string;
  phoneNumber: string;
}

export interface BranchOffice {
  id: string;
  name: LocalizedText;
  address: LocalizedText;
  hours?: LocalizedText;
  phone: string;
  fax?: string;
  region: "cairo" | "delta" | "alexandria" | "upper-egypt";
}

export interface InsuranceFormItem {
  id: string;
  group: "pos" | "claims";
  title: LocalizedText;
  url: string;
  language: "EN" | "AR" | "EN/AR";
}

export interface PaymentChannel {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  actionUrl?: string;
}

export interface FaqItem {
  id: string;
  category: "about" | "life" | "health" | "employer";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SearchResultItem {
  pageTitle: string;
  path: string;
  excerpt: string;
  category?: string;
  source?: "live" | "local";
}

export interface LeadSubmissionPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest?: string;
  locale: Locale;
}
