"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { INSURANCE_PLANS } from "@/data/catalog";
import { CoverageSimulator } from "@/components/CoverageSimulator";
import { FundPerformanceSection } from "@/components/FundPerformanceSection";
import { LetsConnectSection } from "@/components/LetsConnectSection";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";

function IndividualsContent() {
  const { locale, setSelectedPlan } = useAppContext();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const [cat, setCat] = useState<string>(initialCat);

  const individualPlans = useMemo(() => {
    const base = INSURANCE_PLANS.filter((p) => p.audience === "individuals");
    if (cat === "all") return base;
    return base.filter((p) => p.category === cat);
  }, [cat]);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="absolute inset-0 opacity-30">
          <ResilientImage
            src={METLIFE_ASSETS.hero.individuals}
            alt="MetLife Egypt Individuals"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-green/20 px-3 py-1 text-xs font-bold text-metlife-green">
            <ShieldCheck className="h-4 w-4" />
            {locale === "ar" ? "برامج الأفراد" : "INDIVIDUAL SOLUTIONS"}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">
            {locale === "ar"
              ? "حلول مصممة لكل قصة حياة"
              : "Solutions Adapted to Each Life Story"}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">
            {locale === "ar"
              ? "تأمين حياة، ادخار واستثمار بالجنيه والدولار، وحماية شاملة من الحوادث والأمراض الحرجة لك ولعائلتك."
              : "Explore life insurance, unit-linked wealth builders in EGP & USD, children's education, and critical illness protection."}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {[
              { id: "all", en: "All Individual Plans (11)", ar: "كل برامج الأفراد (11)" },
              { id: "life", en: "Life Insurance", ar: "تأمين الحياة" },
              { id: "savings", en: "Savings & Investment", ar: "الادخار والاستثمار" },
              { id: "accident-health", en: "Accident & Health", ar: "الحوادث والرعاية الصحية" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCat(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  cat === item.id
                    ? "bg-white text-ink"
                    : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {locale === "ar" ? item.ar : item.en}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {individualPlans.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-metlife-blue hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-metlife-deep">
                    {plan.currency.join(" / ")} · {plan.minTermYears}–{plan.maxTermYears}{" "}
                    {locale === "ar" ? "سنة" : "yrs"}
                  </span>
                  {plan.badge && (
                    <span className="rounded-full bg-metlife-green/20 px-2.5 py-0.5 text-[11px] font-bold text-ink">
                      {plan.badge[locale]}
                    </span>
                  )}
                </div>
                <h2 className="mt-4 text-xl font-bold text-ink">
                  {plan.title[locale]}
                </h2>
                <p className="mt-1 text-sm font-medium text-metlife-blue">
                  {plan.subtitle[locale]}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink/70">
                  {plan.description[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className="mt-6 w-full rounded-xl bg-surface py-2.5 text-xs font-bold text-metlife-deep transition-colors hover:bg-metlife-blue hover:text-white"
              >
                {locale === "ar" ? "عرض التفاصيل وطلب السعر" : "View Details & Request Quote"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <CoverageSimulator />
      <FundPerformanceSection />
      <LetsConnectSection />
    </>
  );
}

export default function IndividualsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <IndividualsContent />
    </Suspense>
  );
}
