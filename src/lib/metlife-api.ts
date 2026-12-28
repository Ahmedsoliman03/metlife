import type {
  LeadSubmissionPayload,
  Locale,
  MedicalProvider,
  SearchResultItem,
} from "@/types/metlife";

export interface SearchApiResponse {
  source: "live" | "local";
  query: string;
  totalMatches: number;
  results: SearchResultItem[];
}

export interface ProvidersApiResponse {
  source: "live" | "cached";
  category: string;
  governorate: string;
  total: number;
  providers: MedicalProvider[];
}

export interface LeadApiResponse {
  ok: boolean;
  referenceId?: string;
  submittedAt?: string;
  errors?: Partial<Record<"firstName" | "lastName" | "email" | "phone", string>>;
}

export async function searchMetLife(
  query: string,
  locale: Locale,
  signal?: AbortSignal
): Promise<SearchApiResponse> {
  const res = await fetch(
    `/api/metlife/search?q=${encodeURIComponent(query)}&locale=${locale}`,
    { signal }
  );
  if (!res.ok) {
    throw new Error(`Search failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchMedicalProviders(
  params: { category: string; governorate?: string; q?: string },
  signal?: AbortSignal
): Promise<ProvidersApiResponse> {
  const qs = new URLSearchParams({
    category: params.category,
    governorate: params.governorate || "",
    q: params.q || "",
  });
  const res = await fetch(`/api/metlife/providers?${qs.toString()}`, { signal });
  if (!res.ok) {
    throw new Error(`Providers lookup failed with status ${res.status}`);
  }
  return res.json();
}

export async function submitLeadRequest(
  payload: LeadSubmissionPayload
): Promise<LeadApiResponse> {
  const res = await fetch("/api/metlife/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}
