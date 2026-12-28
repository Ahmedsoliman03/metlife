"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { INSURANCE_PLANS } from "@/data/catalog";
import { ResilientImage } from "@/components/ResilientImage";

type FilterKey = "all" | "life" | "savings" | "accident-health" | "corporate";

const FILTERS: { id: FilterKey; en: string; ar: string }[] = [
  { id: "all", en: "All Solutions", ar: "جميع البرامج" },
  { id: "savings", en: "Savings & Wealth", ar: "الادخار والاستثمار" },
  { id: "life", en: "Life Protection", ar: "تأمين الحياة" },
  { id: "accident-health", en: "Accident & Health", ar: "الحوادث والرعاية الصحية" },
  { id: "corporate", en: "Businesses & Credit", ar: "الشركات والائتمان" },
];

export function ProductShowcase() {
  const { locale, setSelectedPlan } = useAppContext();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [compareIds, setCompareIds] = useState<string[]>(["iwb", "indexa"]);
  const [showCompare, setShowCompare] = useState(false);

  const visiblePlans = useMemo(() => {
    if (filter === "all") return INSURANCE_PLANS;
    if (filter === "corporate") {
      return INSURANCE_PLANS.filter((p) => p.audience === "businesses");
    }
    return INSURANCE_PLANS.filter((p) => p.category === filter);
  }, [filter]);

  const comparePlans = useMemo(
    () => INSURANCE_PLANS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="metlife-gradient-bar h-1 w-16 rounded-full" />
            <p className="mt-3 text-xs font-extrabold tracking-widest text-metlife-blue uppercase">
              {locale === "ar"
                ? "منتجات مصممة لتناسب احتياجاتك"
                : "PRODUCTS CATERED TO YOUR NEEDS"}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
              {locale === "ar"
                ? "استكشف وقارن برامج ميت لايف مصر"
                : "Explore & Compare MetLife Egypt Plans"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowCompare((s) => !s)}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-metlife-blue/30 bg-metlife-blue/5 px-4 py-2.5 text-xs font-bold text-metlife-deep transition-all hover:bg-metlife-blue hover:text-white"
          >
            <Scale className="h-4 w-4" />
            <span>
              {locale === "ar"
                ? `مقارنة البرامج (${comparePlans.length}/3)`
                : `Compare Plans (${comparePlans.length}/3)`}
            </span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-border bg-surface text-ink/75 hover:border-metlife-blue/40 hover:text-ink"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="showcase-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{f[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Comparison Drawer */}
        <AnimatePresence>
          {showCompare && comparePlans.length > 0 && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 overflow-hidden rounded-3xl border border-metlife-blue/30 bg-surface"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Scale className="h-4 w-4 text-metlife-blue" />
                  <span>
                    {locale === "ar"
                      ? "مقارنة سريعة جنباً إلى جنب"
                      : "Side-by-Side Plan Comparison"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompare(false)}
                  className="rounded-lg p-1 text-ink/50 hover:bg-white hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-3">
                {comparePlans.map((p) => (
                  <div
                    key={p.id}
                    className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-ink">
                          {p.title[locale]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="text-xs text-ink/40 hover:text-red-500"
                          aria-label="Remove from comparison"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-metlife-blue">
                        {p.currency.join(" / ")} · {p.minTermYears}–{p.maxTermYears}{" "}
                        {locale === "ar" ? "سنة" : "yrs"}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-border pt-3">
                        {p.highlights[locale].map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-ink/80"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-metlife-green" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPlan(p)}
                      className="mt-4 w-full rounded-xl bg-surface py-2 text-xs font-bold text-metlife-deep transition-colors hover:bg-metlife-blue hover:text-white"
                    >
                      {locale === "ar" ? "تفاصيل الخطة" : "Open Full Details"}
                    </button>
                  </div>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Bento Product Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePlans.map((plan, idx) => {
            const isCompared = compareIds.includes(plan.id);
            const hasImage = Boolean(plan.imageUrl);
            return (
              <m.article
                key={plan.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.2) }}
                className={`group flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-metlife-blue/50 hover:shadow-xl ${
                  hasImage && idx === 0 && filter === "all" ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  {hasImage ? (
                    <div className="relative h-48 w-full overflow-hidden">
                      <ResilientImage
                        src={plan.imageUrl!}
                        alt={plan.title[locale]}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        {plan.badge ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-metlife-deep shadow-xs">
                            <Sparkles className="h-3 w-3 text-metlife-green" />
                            {plan.badge[locale]}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="rounded-full bg-ink/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                          {plan.currency.join(" / ")}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="metlife-gradient-bar h-1.5 w-full" />
                  )}

                  <div className="p-6">
                    {!hasImage && (
                      <div className="mb-3 flex items-center justify-between">
                        <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-metlife-deep">
                          {plan.currency.join(" / ")} · {plan.minTermYears}–
                          {plan.maxTermYears}{" "}
                          {locale === "ar" ? "سنة" : "yrs"}
                        </span>
                        {plan.badge && (
                          <span className="rounded-full bg-metlife-green/20 px-2.5 py-0.5 text-[11px] font-bold text-ink">
                            {plan.badge[locale]}
                          </span>
                        )}
                      </div>
                    )}

                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink transition-colors group-hover:text-metlife-blue">
                      {plan.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-metlife-blue">
                      {plan.subtitle[locale]}
                    </p>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">
                      {plan.description[locale]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border/70 bg-surface/50 px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className="text-xs font-bold text-metlife-deep hover:text-metlife-blue"
                  >
                    {locale === "ar" ? "تفاصيل الخطة ←" : "Plan Details →"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleCompare(plan.id);
                      if (!isCompared) setShowCompare(true);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      isCompared
                        ? "bg-metlife-blue text-white"
                        : "bg-white text-ink/70 hover:bg-metlife-blue/10 hover:text-metlife-blue"
                    }`}
                  >
                    {isCompared ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
                    <span>
                      {isCompared
                        ? locale === "ar"
                          ? "بالمقارنة"
                          : "Added"
                        : locale === "ar"
                          ? "قارن"
                          : "Compare"}
                    </span>
                  </button>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
