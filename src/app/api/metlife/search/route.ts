import { NextRequest, NextResponse } from "next/server";
import {
  EGYPT_BRANCHES,
  FAQS_LIST,
  INSURANCE_FORMS,
  INSURANCE_PLANS,
  VERIFIED_MEDICAL_PROVIDERS,
} from "@/data/catalog";
import { METLIFE_ASSETS } from "@/lib/assets";
import type { Locale, SearchResultItem } from "@/types/metlife";

interface UpstreamSearchResult {
  pageTitle?: string;
  path?: string;
  excerpt?: string;
}

interface UpstreamSearchPayload {
  query?: string;
  totalMatches?: number;
  results?: UpstreamSearchResult[];
}

function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]+>/g, "");
}

function searchLocalCatalog(q: string, locale: Locale): SearchResultItem[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];

  const matches: SearchResultItem[] = [];

  for (const plan of INSURANCE_PLANS) {
    const hay = [
      plan.title.en,
      plan.title.ar,
      plan.subtitle.en,
      plan.subtitle.ar,
      plan.description.en,
      plan.description.ar,
    ]
      .join(" ")
      .toLowerCase();
    if (hay.includes(needle)) {
      matches.push({
        pageTitle: plan.title[locale],
        path:
          plan.audience === "businesses"
            ? `/businesses#${plan.slug}`
            : `/individuals?plan=${plan.id}`,
        excerpt: plan.subtitle[locale],
        category: locale === "ar" ? "برنامج تأمين" : "Insurance Plan",
        source: "local",
      });
    }
  }

  for (const provider of VERIFIED_MEDICAL_PROVIDERS) {
    const hay = [
      provider.name,
      provider.designation,
      provider.address2,
      provider.governorate,
      provider.category,
    ]
      .join(" ")
      .toLowerCase();
    if (hay.includes(needle)) {
      matches.push({
        pageTitle: provider.name,
        path: `/help?tab=providers&category=${encodeURIComponent(provider.category)}`,
        excerpt: `${provider.designation} · ${provider.address2} (${provider.phoneNumber})`,
        category: locale === "ar" ? "مقدم خدمة طبية" : "Medical Provider",
        source: "local",
      });
    }
  }

  for (const form of INSURANCE_FORMS) {
    const hay = `${form.title.en} ${form.title.ar}`.toLowerCase();
    if (hay.includes(needle)) {
      matches.push({
        pageTitle: form.title[locale],
        path: "/help?tab=forms",
        excerpt: form.group === "pos" ? "POS Service Form (PDF)" : "Claims Form (PDF)",
        category: locale === "ar" ? "نموذج PDF" : "PDF Form",
        source: "local",
      });
    }
  }

  for (const branch of EGYPT_BRANCHES) {
    const hay = `${branch.name.en} ${branch.name.ar} ${branch.address.en} ${branch.address.ar}`.toLowerCase();
    if (hay.includes(needle)) {
      matches.push({
        pageTitle: branch.name[locale],
        path: "/who-we-are#offices",
        excerpt: `${branch.address[locale]} · ${branch.phone}`,
        category: locale === "ar" ? "فرع ميت لايف" : "MetLife Branch",
        source: "local",
      });
    }
  }

  for (const faq of FAQS_LIST) {
    const hay = `${faq.question.en} ${faq.question.ar} ${faq.answer.en} ${faq.answer.ar}`.toLowerCase();
    if (hay.includes(needle)) {
      matches.push({
        pageTitle: faq.question[locale],
        path: "/help?tab=faqs",
        excerpt: faq.answer[locale].slice(0, 140) + "…",
        category: locale === "ar" ? "الأسئلة الشائعة" : "FAQ",
        source: "local",
      });
    }
  }

  return matches.slice(0, 12);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const localeParam = searchParams.get("locale");
  const locale: Locale = localeParam === "ar" ? "ar" : "en";

  if (!q) {
    return NextResponse.json({
      source: "local",
      query: "",
      totalMatches: 0,
      results: [],
    });
  }

  const localResults = searchLocalCatalog(q, locale);

  // Attempt upstream MetLife Egypt public Lucene search API
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const upstreamUrl = new URL(METLIFE_ASSETS.endpoints.search);
    upstreamUrl.searchParams.set("q", q);
    upstreamUrl.searchParams.set("num", "8");
    upstreamUrl.searchParams.set("start", "0");
    upstreamUrl.searchParams.set("collection", "gbm_eg_ml_site");
    upstreamUrl.searchParams.set("guessTotal", "false");
    upstreamUrl.searchParams.set("sortByModifiedDate", "");
    upstreamUrl.searchParams.set("faqEntityEnable", "false");
    upstreamUrl.searchParams.set("articleEntityEnable", "false");
    upstreamUrl.searchParams.set("fileEntityEnable", "false");

    const res = await fetch(upstreamUrl.toString(), {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as UpstreamSearchPayload;
      if (Array.isArray(data.results) && data.results.length > 0) {
        const liveResults: SearchResultItem[] = data.results.map((item) => ({
          pageTitle: item.pageTitle || "MetLife Egypt",
          path: item.path ? `https://www.metlife.eg/${locale}${item.path}` : "/individuals",
          excerpt: stripHtmlTags(item.excerpt || ""),
          category: locale === "ar" ? "نتيجة مباشرة من ميت لايف" : "MetLife Live Index",
          source: "live",
        }));
        return NextResponse.json({
          source: "live",
          query: q,
          totalMatches: data.totalMatches ?? liveResults.length,
          results: [...localResults.slice(0, 4), ...liveResults].slice(0, 12),
        });
      }
    }
  } catch {
    // Upstream edge protection or offline environment; serve verified local index
  }

  return NextResponse.json({
    source: "local",
    query: q,
    totalMatches: localResults.length,
    results: localResults,
  });
}
